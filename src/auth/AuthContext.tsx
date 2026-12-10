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
import {
  getWebAuthConfiguration,
  SupabaseAuthApi,
  type AuthSession
} from "./supabaseAuth";
import { isDefinitiveAuthRejection } from "../sync/errors";
import { ownerKeyFor } from "../sync/ownership";
import { deleteSyncMetadata } from "../sync/webStorage";
import { deleteState } from "../storage/database";

const SESSION_KEY = "bibliolingo.auth.session.v1";

interface AuthContextValue {
  configured: boolean;
  loading: boolean;
  session?: AuthSession;
  googleEnabled: boolean;
  facebookEnabled: boolean;
  signUp: (email: string, password: string, displayName: string) => Promise<"signed-in" | "confirm-email">;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  /**
   * Renova o token. Com `force`, renova mesmo que ainda não esteja perto de
   * expirar (usado quando o servidor recusou o token). Só descarta a sessão se
   * o servidor recusar o refresh token (devolve undefined); falha de rede
   * mantém a sessão (e, com `force`, é lançada para quem chamou).
   */
  refreshSession: (options?: { force?: boolean }) => Promise<AuthSession | undefined>;
  sendRecovery: (email: string) => Promise<void>;
  updateProfile: (values: { displayName?: string; username?: string; avatarUrl?: string; password?: string }) => Promise<void>;
  deleteAccount: () => Promise<void>;
  beginOAuth: (provider: "google" | "facebook") => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readSession(): AuthSession | undefined {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) as AuthSession : undefined;
  } catch {
    return undefined;
  }
}

function persistSession(session?: AuthSession) {
  if (session) window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else window.localStorage.removeItem(SESSION_KEY);
}

export function AuthProvider({ children }: PropsWithChildren) {
  const config = getWebAuthConfiguration();
  const api = useMemo(() => config ? new SupabaseAuthApi(config) : undefined, [
    config?.url,
    config?.publishableKey
  ]);
  const [session, setSessionState] = useState<AuthSession | undefined>(() => readSession());
  const [loading, setLoading] = useState(Boolean(session));

  const setSession = useCallback((next?: AuthSession) => {
    setSessionState(next);
    persistSession(next);
  }, []);

  const sessionRef = useRef(session);
  useEffect(() => { sessionRef.current = session; }, [session]);
  const refreshInFlight = useRef<Promise<AuthSession | undefined> | undefined>(undefined);

  const refreshSession = useCallback(async (options?: { force?: boolean }) => {
    const current = sessionRef.current;
    if (!api || !current) return current;
    if (!options?.force && current.expires_at * 1000 - Date.now() > 90_000) return current;
    if (refreshInFlight.current) return refreshInFlight.current;
    const operation = (async () => {
      try {
        const next = await api.refresh(current.refresh_token);
        // Outra conta entrou enquanto o refresh acontecia: não sobrescreva.
        if (sessionRef.current?.user.id !== current.user.id) return sessionRef.current;
        sessionRef.current = next;
        setSession(next);
        return next;
      } catch (error) {
        if (isDefinitiveAuthRejection(error) && sessionRef.current?.refresh_token === current.refresh_token) {
          sessionRef.current = undefined;
          setSession(undefined);
          return undefined;
        }
        // Sem internet ou servidor indisponível: mantém a sessão e tenta depois.
        // Na renovação forçada, o erro sobe para ser tratado como falha de rede.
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
  }, [api, setSession]);

  const refreshIfNeeded = useCallback(async () => {
    await refreshSession().catch(() => undefined);
  }, [refreshSession]);

  useEffect(() => {
    const completeAuthentication = async () => {
      const authHash = window.location.hash.startsWith("#access_token=")
        ? new URLSearchParams(window.location.hash.slice(1))
        : undefined;
      const accessToken = authHash?.get("access_token");
      const refreshToken = authHash?.get("refresh_token");
      if (api && accessToken && refreshToken) {
        setSession(await api.sessionFromTokens(
          accessToken,
          refreshToken,
          Number(authHash?.get("expires_in") ?? 3600)
        ));
        window.history.replaceState({}, "", window.location.pathname + "#/account");
        return;
      }
      const code = new URLSearchParams(window.location.search).get("code");
      const verifier = window.sessionStorage.getItem("bibliolingo.auth.pkce");
      if (api && code && verifier) {
        try {
          setSession(await api.exchangeOAuthCode(code, verifier));
          window.sessionStorage.removeItem("bibliolingo.auth.pkce");
          window.history.replaceState({}, "", window.location.pathname + "#/account");
          return;
        } catch {
          window.sessionStorage.removeItem("bibliolingo.auth.pkce");
        }
      }
      await refreshIfNeeded();
    };
    completeAuthentication().finally(() => setLoading(false));
    const timer = window.setInterval(() => void refreshIfNeeded(), 60_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") void refreshIfNeeded();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refreshIfNeeded]);

  const value = useMemo<AuthContextValue>(() => ({
    configured: Boolean(api),
    loading,
    session,
    googleEnabled: Boolean(config?.googleEnabled),
    facebookEnabled: Boolean(config?.facebookEnabled),
    signUp: async (email, password, displayName) => {
      if (!api) throw new Error("A conta online ainda não foi configurada.");
      const created = await api.signUp(email, password, displayName);
      if (created) {
        setSession(created);
        return "signed-in";
      }
      return "confirm-email";
    },
    signIn: async (email, password) => {
      if (!api) throw new Error("A conta online ainda não foi configurada.");
      setSession(await api.signIn(email, password));
    },
    signOut: async () => {
      if (api && session) await api.signOut(session.access_token).catch(() => undefined);
      setSession(undefined);
    },
    refreshSession,
    sendRecovery: async (email) => {
      if (!api) throw new Error("A conta online ainda não foi configurada.");
      await api.sendRecovery(email);
    },
    updateProfile: async (values) => {
      if (!api || !session) throw new Error("Entre na conta para editar o perfil.");
      setSession(await api.updateUser(session, values));
    },
    deleteAccount: async () => {
      if (!api || !session) throw new Error("Entre na conta para excluí-la.");
      await api.deleteAccount(session.access_token);
      // Apaga o progresso e a fila locais desta conta neste aparelho.
      const ownerKey = ownerKeyFor(session.user.id);
      await Promise.all([
        deleteState(ownerKey).catch(() => undefined),
        deleteSyncMetadata(ownerKey).catch(() => undefined)
      ]);
      setSession(undefined);
    },
    beginOAuth: async (provider) => {
      if (!api) throw new Error("A conta online ainda não foi configurada.");
      window.location.assign(await api.oauthUrl(provider));
    }
  }), [api, config?.facebookEnabled, config?.googleEnabled, loading, refreshSession, session, setSession]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth precisa estar dentro de AuthProvider");
  return context;
}
