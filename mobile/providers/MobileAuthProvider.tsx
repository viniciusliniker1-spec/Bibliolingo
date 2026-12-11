import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren
} from "react";
import { AppState } from "react-native";
import * as SecureStore from "expo-secure-store";
import {
  deleteMobileAccount,
  getMobileAuthConfig,
  loadSecureSession,
  refreshMobileSession,
  saveSecureSession,
  sendMobileRecovery,
  signInWithPassword,
  signOutMobile,
  signUpWithPassword,
  updateMobileProfile,
  type MobileAuthSession
} from "../services/auth";
import { deleteOwnerProgress } from "../services/progressStorage";
import { deleteMobileSyncMetadata } from "../services/syncStorage";
import { isDefinitiveAuthRejection } from "../../src/sync/errors";
import { ownerKeyFor } from "../../src/sync/ownership";

const GUEST_MODE_KEY = "bibliolingo.auth.guest.v1";

interface MobileAuthValue {
  configured: boolean;
  loading: boolean;
  guestMode: boolean;
  session?: MobileAuthSession;
  continueAsGuest: () => Promise<void>;
  requireAuthentication: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<"signed-in" | "confirm-email">;
  recover: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  /**
   * Renova o token de acesso. Com `force`, renova mesmo antes do prazo (o
   * servidor recusou o token). Devolve a sessão nova; devolve undefined (e sai
   * da conta) só se o servidor recusar o refresh token; falha de rede é lançada.
   */
  refreshSession: (options?: { force?: boolean }) => Promise<MobileAuthSession | undefined>;
  updateProfile: (values: { displayName?: string; username?: string; avatarUrl?: string; password?: string }) => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const MobileAuthContext = createContext<MobileAuthValue | null>(null);

export function MobileAuthProvider({ children }: PropsWithChildren) {
  const [session, setSessionState] = useState<MobileAuthSession>();
  const [guestMode, setGuestModeState] = useState(false);
  const [loading, setLoading] = useState(true);

  const setSession = useCallback(async (next?: MobileAuthSession) => {
    setSessionState(next);
    await saveSecureSession(next);
  }, []);

  const setGuestMode = useCallback(async (enabled: boolean) => {
    setGuestModeState(enabled);
    if (enabled) {
      await SecureStore.setItemAsync(GUEST_MODE_KEY, "true");
    } else {
      await SecureStore.deleteItemAsync(GUEST_MODE_KEY);
    }
  }, []);

  const sessionRef = useRef<MobileAuthSession | undefined>(undefined);
  useEffect(() => { sessionRef.current = session; }, [session]);
  const refreshInFlight = useRef<Promise<MobileAuthSession | undefined> | undefined>(undefined);

  /**
   * Renova a sessão se estiver perto de expirar (ou sempre, com `force`).
   * Sem internet (ou com o servidor fora do ar) a sessão salva é mantida, para
   * que abrir o app offline não desconecte a conta; só uma recusa definitiva
   * do refresh token (400/401) apaga a sessão.
   */
  const refreshIfNeeded = useCallback(async (
    current?: MobileAuthSession,
    options?: { force?: boolean }
  ): Promise<MobileAuthSession | undefined> => {
    if (!current) return current;
    if (!options?.force && current.expires_at * 1000 - Date.now() > 90_000) return current;
    if (refreshInFlight.current) return refreshInFlight.current;
    const operation = (async () => {
      try {
        const next = await refreshMobileSession(current.refresh_token);
        if (sessionRef.current && sessionRef.current.user.id !== current.user.id) return sessionRef.current;
        sessionRef.current = next;
        await setSession(next);
        return next;
      } catch (error) {
        if (isDefinitiveAuthRejection(error)) {
          if (!sessionRef.current || sessionRef.current.refresh_token === current.refresh_token) {
            sessionRef.current = undefined;
            await setSession(undefined);
          }
          return undefined;
        }
        // Falha temporária (rede, 5xx): mantém a sessão. Quem pediu a
        // renovação forçada recebe o erro para tratá-lo como "sem internet".
        if (options?.force) throw error;
        return current;
      }
    })();
    refreshInFlight.current = operation;
    try {
      return await operation;
    } finally {
      refreshInFlight.current = undefined;
    }
  }, [setSession]);

  useEffect(() => {
    let active = true;
    Promise.all([loadSecureSession(), SecureStore.getItemAsync(GUEST_MODE_KEY)])
      .then(async ([stored, storedGuest]) => {
        sessionRef.current = stored;
        const next = await refreshIfNeeded(stored);
        if (active) {
          sessionRef.current = next;
          setSessionState(next);
          setGuestModeState(!next && storedGuest === "true");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [refreshIfNeeded]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") void refreshIfNeeded(session);
    });
    return () => subscription.remove();
  }, [refreshIfNeeded, session]);

  const value = useMemo<MobileAuthValue>(() => ({
    configured: Boolean(getMobileAuthConfig()),
    loading,
    guestMode,
    session,
    continueAsGuest: () => setGuestMode(true),
    requireAuthentication: () => setGuestMode(false),
    signIn: async (email, password) => {
      await setSession(await signInWithPassword(email, password));
      await setGuestMode(false);
    },
    signUp: async (email, password, name) => {
      const next = await signUpWithPassword(email, password, name);
      if (!next) return "confirm-email";
      await setSession(next);
      await setGuestMode(false);
      return "signed-in";
    },
    recover: sendMobileRecovery,
    signOut: async () => {
      if (session) await signOutMobile(session);
      sessionRef.current = undefined;
      await setSession(undefined);
      await setGuestMode(false);
    },
    refreshSession: (options) => refreshIfNeeded(sessionRef.current, options),
    updateProfile: async (values) => {
      if (!session) throw new Error("Entre na conta para editar o perfil.");
      await setSession(await updateMobileProfile(session, values));
    },
    deleteAccount: async () => {
      if (!session) throw new Error("Entre na conta para excluir a conta.");
      await deleteMobileAccount(session);
      // Apaga o progresso e a fila locais desta conta neste aparelho.
      const ownerKey = ownerKeyFor(session.user.id);
      await Promise.all([
        deleteOwnerProgress(ownerKey).catch(() => undefined),
        deleteMobileSyncMetadata(ownerKey).catch(() => undefined)
      ]);
      sessionRef.current = undefined;
      await setSession(undefined);
      await setGuestMode(false);
    }
  }), [guestMode, loading, refreshIfNeeded, session, setGuestMode, setSession]);

  return <MobileAuthContext.Provider value={value}>{children}</MobileAuthContext.Provider>;
}

export function useMobileAuth() {
  const context = useContext(MobileAuthContext);
  if (!context) throw new Error("useMobileAuth deve estar dentro de MobileAuthProvider");
  return context;
}
