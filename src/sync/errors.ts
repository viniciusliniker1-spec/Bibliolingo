/**
 * Erro HTTP com status preservado, para que a fila de sincronização e a
 * renovação de sessão saibam distinguir falha de rede, token expirado e
 * rejeição definitiva do servidor.
 */
export class HttpStatusError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "HttpStatusError";
    this.status = status;
    this.code = code;
  }
}

export function isHttpStatusError(error: unknown): error is HttpStatusError {
  return error instanceof HttpStatusError
    || (typeof error === "object" && error !== null
      && (error as { name?: unknown }).name === "HttpStatusError"
      && typeof (error as { status?: unknown }).status === "number");
}

/**
 * - "auth": o token de acesso foi recusado (expirado ou inválido); renove a
 *   sessão e tente de novo.
 * - "rejected": o servidor recusou este evento de forma definitiva (validação);
 *   tentar de novo nunca vai funcionar, então ele sai da fila.
 * - "retry": rede, servidor indisponível ou limite de taxa; tente mais tarde.
 */
export type SyncFailureKind = "auth" | "rejected" | "retry";

export function classifySyncFailure(error: unknown): SyncFailureKind {
  if (!isHttpStatusError(error)) return "retry";
  const { status, code, message } = error;
  if (status === 401) return "auth";
  if (status === 403) {
    // PostgREST: 28000 (authentication-required) e erros de JWT chegam como 403.
    if (code === "28000" || code?.startsWith("PGRST30") || /jwt|authentication/i.test(message)) return "auth";
    return "rejected";
  }
  if (status === 404 || status === 408 || status === 425 || status === 429 || status >= 500) return "retry";
  if (status >= 400) return "rejected";
  return "retry";
}

/**
 * Só uma recusa explícita do servidor de autenticação justifica descartar a
 * sessão salva. Falha de rede, timeout ou 5xx mantêm a sessão para tentar de
 * novo quando a internet voltar.
 */
export function isDefinitiveAuthRejection(error: unknown): boolean {
  if (!isHttpStatusError(error)) return false;
  if (error.status === 400 || error.status === 401) return true;
  return error.status < 500 && /refresh[ _]?token/i.test(`${error.code ?? ""} ${error.message}`);
}
