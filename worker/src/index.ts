import {
  invalidQuestionAnswer,
  retrieveBibleGrounding,
  verifyAnswerReferences,
  type BibleGrounding
} from "./bible";
import {
  buildSystemPrompt,
  classifyTeachingIntent,
  deterministicLexicalAnswer,
  deterministicSourceLimitation,
  recommendedMaxTokens,
  type PolicyInput
} from "./policy";
import { buildSafetyFollowUpPrompt, detectRisk, recentRisk, safetyResponse, type SafetyCategory } from "./safety";
import { applyGroundedSupplements, deterministicBiblicalCorrection } from "./supplements";

export interface Env {
  GROQ_API_KEY?: string;
  GEMINI_API_KEY?: string;
  AI_ENABLED?: string;
  CONTEXTUAL_TUTOR_ENABLED?: string;
  PRIMARY_PROVIDER?: "groq" | "gemini";
  GROQ_MODEL?: string;
  GEMINI_MODEL?: string;
  ALLOWED_ORIGINS?: string;
  MAX_REQUESTS_PER_DAY?: string;
  MAX_TOKENS_PER_REQUEST?: string;
  GLOBAL_DAILY_TOKEN_LIMIT?: string;
  REQUEST_TIMEOUT_MS?: string;
  /** Segredo do Cloudflare Turnstile. Sem ele a verificação é desativada (no-op). */
  TURNSTILE_SECRET?: string;
  /** Nome anterior do mesmo segredo, mantido por compatibilidade. */
  TURNSTILE_SECRET_KEY?: string;
  /** Perguntas por dia por rede (IP; IPv6 agrupado por /64), independente do installationId. */
  MAX_REQUESTS_PER_IP_PER_DAY?: string;
  /** Tokens por dia por rede. Padrão: 25% do limite global. */
  MAX_TOKENS_PER_IP_PER_DAY?: string;
  /** Sessões emitidas por dia por rede, independente do installationId. */
  MAX_SESSIONS_PER_IP_PER_DAY?: string;
  /** Teto estimado (entrada + saída) de uma única requisição. */
  MAX_TOTAL_TOKENS_PER_REQUEST?: string;
  USAGE: KVNamespace;
  /** Durable Object opcional para contadores atômicos; sem ele usa-se o KV. */
  USAGE_COUNTER?: DurableObjectNamespaceLike;
}

// Tipos mínimos do Durable Object, para não depender de @cloudflare/workers-types.
export interface DurableObjectNamespaceLike {
  idFromName(name: string): unknown;
  get(id: unknown): { fetch(input: string, init?: RequestInit): Promise<Response> };
}
interface DurableObjectStateLike {
  storage: {
    get<T = unknown>(key: string): Promise<T | undefined>;
    put(key: string, value: unknown): Promise<void>;
    deleteAll(): Promise<void>;
    getAlarm(): Promise<number | null>;
    setAlarm(time: number): Promise<void>;
  };
  blockConcurrencyWhile<T>(callback: () => Promise<T>): Promise<T>;
}

type Provider = "groq" | "gemini";

export interface TutorRequest extends PolicyInput {
  installationId: string;
  sessionId?: string;
  turnstileToken?: string;
}

class ProviderError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly fallbackEligible = true,
    readonly retryable = false
  ) {
    super(message);
    this.name = "ProviderError";
  }
}

const json = (body: unknown, status = 200, headers: HeadersInit = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...headers }
  });

function allowedOrigin(request: Request, env: Env) {
  const origin = request.headers.get("Origin") ?? "";
  const allowed = (env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return allowed.includes(origin) ? origin : "";
}

// ATENÇÃO: cabeçalhos (Origin, x-bibliolingo-client, User-Agent) são declarados
// pelo próprio cliente e qualquer script pode forjá-los. Este teste só decide CORS
// e compatibilidade; nenhum limite depende dele. Atestação real de app nativo
// (Play Integrity / App Attest) exige credenciais que o proprietário precisa criar.
function isNativeMobileClient(request: Request) {
  if (request.headers.get("Origin")) return false;
  if (request.headers.get("x-bibliolingo-client") === "mobile-v1") return true;
  // Compatibilidade com APKs anteriores: o fetch nativo Android usa OkHttp e
  // não participa do modelo CORS dos navegadores.
  return /okhttp|expo|reactnative/i.test(request.headers.get("User-Agent") ?? "");
}

function cors(origin: string): HeadersInit {
  return {
    ...(origin ? { "access-control-allow-origin": origin } : {}),
    "access-control-allow-methods": "POST,OPTIONS",
    "access-control-allow-headers": "content-type,authorization,x-bibliolingo-client",
    "vary": "Origin"
  };
}

function cleanText(value: unknown, max: number) {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max)
    : "";
}

function cleanStringList(value: unknown, maxItems: number, maxLength: number) {
  return Array.isArray(value)
    ? value.slice(0, maxItems).map((item) => cleanText(item, maxLength)).filter(Boolean)
    : undefined;
}

function cleanLexicalData(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return;
  const entries = Object.entries(value)
    .slice(0, 20)
    .flatMap(([rawKey, rawValue]) => {
      const key = cleanText(rawKey, 80);
      if (!key) return [];
      if (Array.isArray(rawValue)) {
        const items = rawValue.slice(0, 12).map((item) => cleanText(item, 500)).filter(Boolean);
        return items.length ? [[key, items] as const] : [];
      }
      const item = cleanText(rawValue, 1000);
      return item ? [[key, item] as const] : [];
    });
  return entries.length ? Object.fromEntries(entries) : undefined;
}

export function validate(body: unknown): TutorRequest | undefined {
  if (!body || typeof body !== "object") return;
  const input = body as Partial<TutorRequest>;
  const modes = ["explain", "simple", "deepen", "example", "error", "practice", "ask", "pastoral-interview"];
  const levels = ["beginner", "intermediate", "advanced"];
  const areas = ["bible", "greek", "lexicon", "formation", "deepen"];
  if (
    !modes.includes(input.mode ?? "") ||
    !levels.includes(input.level ?? "") ||
    !input.context ||
    !areas.includes(input.context.area ?? "")
  ) return;

  const question = cleanText(input.question, 1200);
  const installationId = cleanText(input.installationId, 100);
  const title = cleanText(input.context.title, 200);
  if (!question || !installationId || !title) return;

  const history = Array.isArray(input.history)
    ? input.history
        .slice(-8)
        .map((message) => ({
          role: message?.role === "assistant" ? ("assistant" as const) : ("user" as const),
          content: cleanText(message?.content, 1500)
        }))
        .filter((message) => message.content)
    : [];

  const statuses = ["unanswered", "correct", "incorrect"];
  const difficulties = ["easy", "medium", "hard"];
  const editorialStatuses = ["reviewed", "pending"];
  return {
    question,
    mode: input.mode!,
    level: input.level!,
    installationId,
    sessionId: cleanText(input.sessionId, 100) || undefined,
    turnstileToken: cleanText(input.turnstileToken, 2048) || undefined,
    history,
    context: {
      area: input.context.area,
      title,
      objective: cleanText(input.context.objective, 600) || undefined,
      reference: cleanText(input.context.reference, 200) || undefined,
      content: cleanText(input.context.content, 6000) || undefined,
      currentQuestion: cleanText(input.context.currentQuestion, 1000) || undefined,
      selectedAnswer: cleanText(input.context.selectedAnswer, 500) || undefined,
      correctAnswer: cleanText(input.context.correctAnswer, 500) || undefined,
      options: cleanStringList(input.context.options, 12, 500),
      answerStatus: statuses.includes(input.context.answerStatus ?? "")
        ? input.context.answerStatus
        : undefined,
      difficulty: difficulties.includes(input.context.difficulty ?? "")
        ? input.context.difficulty
        : undefined,
      conceptId: cleanText(input.context.conceptId, 160) || undefined,
      lessonId: cleanText(input.context.lessonId, 160) || undefined,
      questionId: cleanText(input.context.questionId, 160) || undefined,
      learningProfile: cleanText(input.context.learningProfile, 1200) || undefined,
      sources: cleanStringList(input.context.sources, 8, 500),
      editorialStatus: editorialStatuses.includes(input.context.editorialStatus ?? "")
        ? input.context.editorialStatus
        : undefined,
      lexicalData: cleanLexicalData(input.context.lexicalData)
    }
  };
}

function turnstileSecret(env: Env) {
  return env.TURNSTILE_SECRET || env.TURNSTILE_SECRET_KEY || "";
}

/**
 * Verifica o token do Cloudflare Turnstile quando TURNSTILE_SECRET está
 * configurado; sem o segredo é um no-op. Tokens do Turnstile são de uso único,
 * por isso a verificação acontece na emissão da sessão (válida por 2 h) e não
 * em cada pergunta.
 */
export async function verifyTurnstile(request: Request, env: Env, token?: string) {
  const secret = turnstileSecret(env);
  if (!secret) return true;
  if (!token) return false;
  const form = new FormData();
  form.set("secret", secret);
  form.set("response", token);
  form.set("remoteip", request.headers.get("CF-Connecting-IP") ?? "");
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(5000)
    });
    const result = await response.json<{ success?: boolean }>();
    return result.success === true;
  } catch {
    // Falha de rede/timeout na verificação: nega (fail-closed) em vez de lançar 500.
    return false;
  }
}

const dayKey = () => new Date().toISOString().slice(0, 10);

async function digest(value: string) {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** IPv4 inteiro; IPv6 agrupado no prefixo /64 (um cliente costuma controlar o /64 inteiro). */
export function ipBucket(ip: string) {
  const value = ip.trim().toLowerCase();
  if (!value.includes(":")) return value || "unknown";
  const [head, tail = ""] = value.split("::");
  const left = head ? head.split(":") : [];
  const right = value.includes("::") && tail ? tail.split(":") : [];
  const missing = Math.max(0, 8 - left.length - right.length);
  const groups = value.includes("::") ? [...left, ...Array(missing).fill("0"), ...right] : left;
  return groups.slice(0, 4).map((group) => group.replace(/^0+(?=.)/, "")).join(":") + "::/64";
}

const clientIp = (request: Request) => request.headers.get("CF-Connecting-IP") ?? "unknown";

const positive = (value: string | undefined, fallback: number, minimum = 1) => {
  const parsed = Number(value);
  return Math.max(minimum, Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback);
};

export interface CounterCheck {
  key: string;
  amount: number;
  limit: number;
}
type ReserveResult = { ok: true } | { ok: false; key: string };

interface CounterStore {
  reserve(day: string, checks: CounterCheck[]): Promise<ReserveResult>;
  add(day: string, key: string, delta: number): Promise<void>;
}

const COUNTER_TTL = 172800;
const exceeds = (current: number, check: CounterCheck) =>
  current >= check.limit || current + check.amount > check.limit;

// KV: consistência eventual e leitura-modificação-escrita não atômica. Reduz
// abuso casual, mas requisições simultâneas podem ultrapassar o limite.
function kvCounterStore(kv: KVNamespace): CounterStore {
  return {
    async reserve(_day, checks) {
      const values = await Promise.all(checks.map((check) => kv.get(check.key)));
      const current = values.map((value) => Number(value ?? 0) || 0);
      const failed = checks.findIndex((check, index) => exceeds(current[index], check));
      if (failed >= 0) return { ok: false, key: checks[failed].key };
      await Promise.all(
        checks.map((check, index) =>
          check.amount
            ? kv.put(check.key, String(current[index] + check.amount), { expirationTtl: COUNTER_TTL })
            : Promise.resolve()
        )
      );
      return { ok: true };
    },
    async add(_day, key, delta) {
      if (!delta) return;
      const current = Number((await kv.get(key)) ?? 0) || 0;
      await kv.put(key, String(Math.max(0, current + delta)), { expirationTtl: COUNTER_TTL });
    }
  };
}

// Durable Object: um objeto por dia; todas as verificações de uma reserva são
// feitas e gravadas de forma atômica dentro dele.
function durableCounterStore(namespace: DurableObjectNamespaceLike, fallback: CounterStore): CounterStore {
  const call = async (day: string, path: string, body: unknown) => {
    const stub = namespace.get(namespace.idFromName("noah-usage:" + day));
    const response = await stub.fetch("https://noah-usage" + path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error("usage-counter-" + response.status);
    return response.json() as Promise<ReserveResult>;
  };
  return {
    async reserve(day, checks) {
      try {
        return await call(day, "/reserve", { checks });
      } catch {
        return fallback.reserve(day, checks);
      }
    },
    async add(day, key, delta) {
      if (!delta) return;
      try {
        await call(day, "/add", { key, delta });
      } catch {
        await fallback.add(day, key, delta);
      }
    }
  };
}

export function counterStore(env: Env): CounterStore {
  const kv = kvCounterStore(env.USAGE);
  return env.USAGE_COUNTER ? durableCounterStore(env.USAGE_COUNTER, kv) : kv;
}

/**
 * Contador atômico opcional. Exportado para o Wrangler; só é usado quando o
 * binding USAGE_COUNTER existe (ver bloco comentado em wrangler.toml).
 */
export class NoahUsageCounter {
  constructor(private readonly state: DurableObjectStateLike) {}

  async fetch(request: Request): Promise<Response> {
    const pathname = new URL(request.url).pathname;
    const body = (await request.json().catch(() => ({}))) as {
      checks?: CounterCheck[];
      key?: string;
      delta?: number;
    };
    return this.state.blockConcurrencyWhile(async () => {
      if ((await this.state.storage.getAlarm()) === null) {
        await this.state.storage.setAlarm(Date.now() + 3 * 24 * 3600 * 1000);
      }
      if (pathname === "/reserve" && Array.isArray(body.checks)) {
        const checks = body.checks.filter(
          (check) => typeof check?.key === "string" && Number.isFinite(check.amount) && Number.isFinite(check.limit)
        );
        const current: number[] = [];
        for (const check of checks) current.push(Number((await this.state.storage.get<number>(check.key)) ?? 0));
        const failed = checks.findIndex((check, index) => exceeds(current[index], check));
        if (failed >= 0) return Response.json({ ok: false, key: checks[failed].key });
        for (let index = 0; index < checks.length; index++) {
          if (checks[index].amount) await this.state.storage.put(checks[index].key, current[index] + checks[index].amount);
        }
        return Response.json({ ok: true });
      }
      if (pathname === "/add" && typeof body.key === "string" && Number.isFinite(body.delta)) {
        const current = Number((await this.state.storage.get<number>(body.key)) ?? 0);
        await this.state.storage.put(body.key, Math.max(0, current + Number(body.delta)));
        return Response.json({ ok: true });
      }
      return Response.json({ error: "invalid" }, { status: 400 });
    });
  }

  async alarm() {
    await this.state.storage.deleteAll();
  }
}

async function issueSession(request: Request, env: Env, installationId: string) {
  const day = dayKey();
  const ipHash = await digest(ipBucket(clientIp(request)));
  const identity = await digest(clientIp(request) + ":" + installationId);
  const reserved = await counterStore(env).reserve(day, [
    { key: "session-issue:" + day + ":" + identity, amount: 1, limit: 12 },
    {
      key: "session-issue-ip:" + day + ":" + ipHash,
      amount: 1,
      limit: positive(env.MAX_SESSIONS_PER_IP_PER_DAY, 60)
    }
  ]);
  if (!reserved.ok) {
    return {
      ok: false as const,
      status: 429,
      message: reserved.key.startsWith("session-issue-ip:")
        ? "Muitas sessões do Noah iniciadas hoje nesta rede."
        : "Muitas sessões iniciadas hoje nesta instalação."
    };
  }
  const token = crypto.randomUUID() + crypto.randomUUID();
  const tokenHash = await digest(token);
  const installationHash = await digest(installationId);
  await env.USAGE.put("session:" + tokenHash, installationHash, { expirationTtl: 7200 });
  return { ok: true as const, token, expiresAt: Date.now() + 7200 * 1000 };
}

async function authorized(request: Request, env: Env, installationId: string) {
  const header = request.headers.get("Authorization") ?? "";
  if (!header.startsWith("Bearer ")) return false;
  const token = cleanText(header.slice(7), 200);
  if (!token) return false;
  const [stored, installationHash] = await Promise.all([
    digest(token).then((hash) => env.USAGE.get("session:" + hash)),
    digest(installationId)
  ]);
  return stored === installationHash;
}

export function globalTokenLimit(env: Env) {
  return positive(env.GLOBAL_DAILY_TOKEN_LIMIT, 200000, 1000);
}

/**
 * Reserva uso ANTES de chamar o provedor: uma pergunta por instalação+IP, uma
 * por rede (independente do installationId escolhido pelo cliente) e os tokens
 * estimados na cota da rede e na cota global. Depois da resposta, `settle`
 * troca a estimativa pelo consumo real (ou devolve tudo em caso de falha).
 */
export async function reserveUsage(request: Request, env: Env, input: TutorRequest, estimatedTokens = 0) {
  const day = dayKey();
  const store = counterStore(env);
  const ipHash = await digest(ipBucket(clientIp(request)));
  const identity = await digest(clientIp(request) + ":" + input.installationId);
  const globalLimit = globalTokenLimit(env);
  const tokens = Math.max(0, Math.ceil(estimatedTokens));
  const keys = {
    user: "user:" + day + ":" + identity,
    ip: "ip:" + day + ":" + ipHash,
    ipTokens: "ip-tokens:" + day + ":" + ipHash,
    global: "global:" + day
  };
  const reserved = await store.reserve(day, [
    { key: keys.user, amount: 1, limit: positive(env.MAX_REQUESTS_PER_DAY, 30) },
    { key: keys.ip, amount: 1, limit: positive(env.MAX_REQUESTS_PER_IP_PER_DAY, 120) },
    {
      key: keys.ipTokens,
      amount: tokens,
      limit: positive(env.MAX_TOKENS_PER_IP_PER_DAY, Math.floor(globalLimit * 0.25), 1000)
    },
    { key: keys.global, amount: tokens, limit: globalLimit }
  ]);
  if (!reserved.ok) {
    if (reserved.key === keys.global) {
      return { ok: false as const, status: 503, message: "O limite global diário do Noah foi atingido." };
    }
    return {
      ok: false as const,
      status: 429,
      message:
        reserved.key === keys.user
          ? "Limite diário do Noah atingido nesta instalação."
          : "Limite diário do Noah atingido nesta rede."
    };
  }
  let settled = false;
  return {
    ok: true as const,
    globalKey: keys.global,
    reservedTokens: tokens,
    /** Ajusta a reserva para o consumo real; 0 devolve a reserva inteira. */
    async settle(actualTokens: number) {
      if (settled) return;
      settled = true;
      const delta = Math.max(0, Math.ceil(actualTokens)) - tokens;
      await Promise.allSettled([store.add(day, keys.global, delta), store.add(day, keys.ipTokens, delta)]);
    }
  };
}

/** Estimativa conservadora: ~3 caracteres por token em português + saída máxima. */
export function estimateTokens(system: string, input: Pick<TutorRequest, "question" | "history">, maxOutput: number) {
  const chars =
    system.length + input.question.length + (input.history ?? []).reduce((sum, item) => sum + item.content.length, 0);
  return Math.ceil(chars / 3) + maxOutput;
}

/**
 * Mantém cada requisição dentro de MAX_TOTAL_TOKENS_PER_REQUEST: remove o
 * histórico mais antigo, depois encurta o texto bíblico recuperado e o
 * conteúdo da lição. Assim poucas requisições não esgotam a cota global.
 */
export function fitRequestBudget(
  input: TutorRequest,
  grounding: BibleGrounding,
  maxOutput: number,
  budget: number,
  buildPrompt: (input: TutorRequest, grounding: BibleGrounding) => string = systemPrompt
) {
  let current = input;
  let currentGrounding = grounding;
  const measure = () => estimateTokens(buildPrompt(current, currentGrounding), current, maxOutput);
  let estimate = measure();
  while (estimate > budget && current.history?.length) {
    current = { ...current, history: current.history.slice(2) };
    estimate = measure();
  }
  if (estimate > budget && currentGrounding.text.length > 2000) {
    const excess = (estimate - budget) * 3 + 60;
    currentGrounding = {
      ...currentGrounding,
      text: currentGrounding.text.slice(0, Math.max(2000, currentGrounding.text.length - excess)) + "\n[…trecho encurtado]"
    };
    estimate = measure();
  }
  const content = current.context.content ?? "";
  if (estimate > budget && content.length > 1000) {
    const excess = (estimate - budget) * 3 + 60;
    current = {
      ...current,
      context: { ...current.context, content: content.slice(0, Math.max(1000, content.length - excess)) }
    };
    estimate = measure();
  }
  return { input: current, grounding: currentGrounding, estimate };
}

export function systemPrompt(
  input: TutorRequest,
  grounding: BibleGrounding = { text: "", references: [], invalid: [], sourceAvailable: false }
) {
  return buildSystemPrompt(input, grounding);
}

async function withTimeout(url: string, init: RequestInit, timeoutMs: number) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (error) {
    throw new ProviderError(
      error instanceof DOMException && error.name === "AbortError" ? "provider-timeout" : "provider-network",
      error instanceof DOMException && error.name === "AbortError" ? 408 : undefined,
      true,
      true
    );
  } finally {
    clearTimeout(timeout);
  }
}

type ProviderResult = { answer: string; tokens: number; incomplete: boolean };

export function isFallbackEligibleStatus(status: number) {
  return status === 408 || status === 429 || status >= 500;
}

function responseError(provider: Provider, status: number) {
  return new ProviderError(
    provider + "-" + status,
    status,
    isFallbackEligibleStatus(status),
    isFallbackEligibleStatus(status)
  );
}

async function callGroq(
  env: Env,
  input: TutorRequest,
  system: string,
  maxTokens: number
): Promise<ProviderResult> {
  if (!env.GROQ_API_KEY) throw new ProviderError("provider-not-configured", undefined, true, false);
  const messages = [
    { role: "system", content: system },
    ...(input.history ?? []),
    { role: "user", content: input.question }
  ];
  const response = await withTimeout(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        authorization: "Bearer " + env.GROQ_API_KEY,
        "content-type": "application/json"
      },
      body: JSON.stringify({
        model: env.GROQ_MODEL ?? "llama-3.3-70b-versatile",
        messages,
        temperature: 0.15,
        max_tokens: maxTokens
      })
    },
    Number(env.REQUEST_TIMEOUT_MS ?? 18000)
  );
  if (!response.ok) throw responseError("groq", response.status);
  const data = await response.json<{
    choices?: { message?: { content?: string }; finish_reason?: string }[];
    usage?: { total_tokens?: number };
  }>();
  const answer = cleanText(data.choices?.[0]?.message?.content, 16000);
  if (!answer) throw new ProviderError("empty-provider-response", 502, true, false);
  return {
    answer,
    tokens: data.usage?.total_tokens ?? maxTokens,
    incomplete: data.choices?.[0]?.finish_reason === "length"
  };
}

async function callGemini(
  env: Env,
  input: TutorRequest,
  system: string,
  maxTokens: number
): Promise<ProviderResult> {
  if (!env.GEMINI_API_KEY) throw new ProviderError("provider-not-configured", undefined, true, false);
  const model = env.GEMINI_MODEL ?? "gemini-3.8-flash";
  const contents = [
    ...(input.history ?? []),
    { role: "user" as const, content: input.question }
  ].map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }]
  }));
  const response = await withTimeout(
    "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) +
      ":generateContent",
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": env.GEMINI_API_KEY
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents,
        generationConfig: {
          maxOutputTokens: maxTokens,
          thinkingConfig: { thinkingLevel: "low" }
        }
      })
    },
    Number(env.REQUEST_TIMEOUT_MS ?? 18000)
  );
  if (!response.ok) throw responseError("gemini", response.status);
  const data = await response.json<{
    candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[];
    usageMetadata?: { totalTokenCount?: number };
  }>();
  const answer = cleanText(
    data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("\n"),
    16000
  );
  if (!answer) throw new ProviderError("empty-provider-response", 502, true, false);
  return {
    answer,
    tokens: data.usageMetadata?.totalTokenCount ?? maxTokens,
    incomplete: data.candidates?.[0]?.finishReason === "MAX_TOKENS"
  };
}

function configuredProvider(env: Env, provider: Provider) {
  return provider === "gemini" ? Boolean(env.GEMINI_API_KEY) : Boolean(env.GROQ_API_KEY);
}

async function affinityKey(input: TutorRequest) {
  return input.sessionId
    ? "provider-session:" + (await digest(input.installationId + ":" + input.sessionId))
    : undefined;
}

/** Teto de saída da requisição: intenção pedagógica limitada por MAX_TOKENS_PER_REQUEST (≤ 2400). */
export function outputTokenCap(env: Env, input: TutorRequest) {
  const configured = Math.min(2400, Math.max(100, Number(env.MAX_TOKENS_PER_REQUEST ?? 2400) || 2400));
  return recommendedMaxTokens(classifyTeachingIntent(input), configured);
}

export async function answerWithFallback(
  env: Env,
  input: TutorRequest,
  grounding: BibleGrounding,
  options: { system?: string; maxTokens?: number } = {}
) {
  const primary: Provider = env.PRIMARY_PROVIDER === "groq" ? "groq" : "gemini";
  const key = await affinityKey(input);
  const affinity = key ? ((await env.USAGE.get(key)) as Provider | null) : null;
  // A contingência resolve a requisição atual, mas não deve impedir a recuperação
  // automática do provedor principal nas mensagens seguintes.
  const first = affinity === primary && configuredProvider(env, affinity) ? affinity : primary;
  const providers: Provider[] = first === "gemini" ? ["gemini", "groq"] : ["groq", "gemini"];
  const maxTokens = options.maxTokens ?? outputTokenCap(env, input);
  const system = options.system ?? systemPrompt(input, grounding);
  let lastError: ProviderError = new ProviderError("provider-unavailable", 503);

  for (let providerIndex = 0; providerIndex < providers.length; providerIndex++) {
    const provider = providers[providerIndex];
    if (!configuredProvider(env, provider)) continue;
    const maxAttempts = 1;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        const result =
          provider === "groq"
            ? await callGroq(env, input, system, maxTokens)
            : await callGemini(env, input, system, maxTokens);
        if (key && provider === primary) {
          await env.USAGE.put(key, provider, { expirationTtl: 7200 });
        }
        return {
          ...result,
          provider,
          fallbackReason: provider === primary ? undefined : lastError.message
        };
      } catch (error) {
        lastError =
          error instanceof ProviderError
            ? error
            : new ProviderError("provider-error", 503, true, true);
        if (!lastError.fallbackEligible) throw lastError;
        if (!lastError.retryable || attempt === maxAttempts - 1) break;
        await new Promise((resolve) => setTimeout(resolve, 250));
      }
    }
  }
  throw lastError;
}

async function appendVerification(
  answer: string,
  incomplete: boolean,
  input: TutorRequest,
  grounding: BibleGrounding
) {
  const invalid = await verifyAnswerReferences(answer);
  let verified = applyGroundedSupplements(answer, input, grounding);
  if (invalid.length) {
    verified +=
      "\n\n> **Nota de verificação:** estas referências não passaram na validação canônica e não devem ser usadas como base: " +
      invalid.map((item) => item.label).join(", ") +
      ".";
  }
  if (incomplete) {
    verified +=
      "\n\n> **Resposta interrompida pelo limite de tamanho.** Peça ao Noah para continuar a partir deste ponto.";
  }
  return verified;
}

async function recordProviderUsage(env: Env, provider: Provider, tokens: number) {
  const key = "provider:" + provider + ":" + dayKey();
  const current = Number((await env.USAGE.get(key)) ?? 0);
  await env.USAGE.put(key, String(current + tokens), { expirationTtl: 172800 });
}

async function parseSmallJson(request: Request, maxBytes = 16000) {
  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > maxBytes) {
    throw new ProviderError("payload-too-large", 413, false, false);
  }
  try {
    return JSON.parse(rawText) as unknown;
  } catch {
    throw new ProviderError("invalid-json", 400, false, false);
  }
}

export function safetyPayload(category: SafetyCategory) {
  return {
    answer: safetyResponse(category),
    provider: "safety",
    kind: "safety",
    safety: { category },
    tokens: 0,
    incomplete: false,
    grounding: { references: [], sourceAvailable: false }
  };
}

async function safetyFollowUp(request: Request, env: Env, input: TutorRequest, category: SafetyCategory) {
  const fixed = safetyPayload(category);
  const maxTokens = 500;
  const system = buildSafetyFollowUpPrompt(category);
  const usage = await reserveUsage(request, env, input, estimateTokens(system, input, maxTokens));
  if (!usage.ok) return fixed;
  try {
    const result = await answerWithFallback(env, input, { text: "", references: [], invalid: [], sourceAvailable: false }, {
      system,
      maxTokens
    });
    await Promise.allSettled([usage.settle(result.tokens), recordProviderUsage(env, result.provider, result.tokens)]);
    const closing =
      "\n\n> Se você estiver em perigo agora: **CVV 188** (24 horas, também em cvv.org.br) · **SAMU 192** · **Polícia 190**.";
    return {
      answer: result.answer + closing,
      provider: result.provider,
      kind: "safety-ai",
      safety: { category },
      tokens: result.tokens,
      incomplete: result.incomplete,
      grounding: { references: [], sourceAvailable: false }
    };
  } catch {
    await usage.settle(0).catch(() => undefined);
    return fixed;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = allowedOrigin(request, env);
    const clientAllowed = Boolean(origin) || isNativeMobileClient(request);
    const pathname = new URL(request.url).pathname;
    if (request.method === "OPTIONS") {
      return origin
        ? new Response(null, { status: 204, headers: cors(origin) })
        : new Response(null, { status: 403 });
    }
    if (pathname === "/health") {
      return json({
        ok: true,
        aiEnabled: env.AI_ENABLED !== "false",
        contextualTutorEnabled: env.CONTEXTUAL_TUTOR_ENABLED !== "false",
        primaryProvider: env.PRIMARY_PROVIDER === "groq" ? "groq" : "gemini",
        geminiConfigured: Boolean(env.GEMINI_API_KEY),
        groqConfigured: Boolean(env.GROQ_API_KEY),
        turnstileEnabled: Boolean(turnstileSecret(env)),
        atomicUsageCounter: Boolean(env.USAGE_COUNTER),
        safetyRoute: true,
        grounding: "almeida-1819"
      });
    }
    if (request.method !== "POST") return json({ error: "not-found" }, 404);
    if (!clientAllowed) return json({ error: "client-not-allowed", message: "Cliente do Noah não autorizado." }, 403, cors(origin));

    if (pathname === "/v1/session") {
      let raw: unknown;
      try {
        raw = await parseSmallJson(request, 4000);
      } catch (error) {
        const status = error instanceof ProviderError ? error.status ?? 400 : 400;
        return json({ error: status === 413 ? "payload-too-large" : "invalid-json" }, status, cors(origin));
      }
      const installationId =
        raw && typeof raw === "object"
          ? cleanText((raw as { installationId?: unknown }).installationId, 100)
          : "";
      if (!installationId) return json({ error: "invalid-request" }, 400, cors(origin));
      const turnstileToken = cleanText((raw as { turnstileToken?: unknown }).turnstileToken, 2048) || undefined;
      if (!(await verifyTurnstile(request, env, turnstileToken))) {
        return json(
          { error: "challenge-failed", message: "Não foi possível confirmar a verificação de segurança." },
          403,
          cors(origin)
        );
      }
      const session = await issueSession(request, env, installationId);
      return session.ok
        ? json({ token: session.token, expiresAt: session.expiresAt }, 200, cors(origin))
        : json({ error: "session-limit", message: session.message }, session.status, cors(origin));
    }

    if (pathname !== "/v1/tutor") return json({ error: "not-found" }, 404);

    let raw: unknown;
    try {
      raw = await parseSmallJson(request);
    } catch (error) {
      const status = error instanceof ProviderError ? error.status ?? 400 : 400;
      return json(
        { error: status === 413 ? "payload-too-large" : "invalid-json" },
        status,
        cors(origin)
      );
    }
    const input = validate(raw);
    if (!input) {
      return json(
        { error: "invalid-request", message: "A pergunta ou o contexto não são válidos." },
        400,
        cors(origin)
      );
    }

    // ROTA DE SEGURANÇA: antes de sessão, limites, IA, Bíblia da lição e
    // contingência local. O texto é fixo e não custa tokens.
    const risk = detectRisk(input.question);
    if (risk) return json(safetyPayload(risk.category), 200, cors(origin));

    if (env.AI_ENABLED === "false") {
      return json(
        { error: "disabled", message: "O Noah está temporariamente desativado." },
        503,
        cors(origin)
      );
    }
    if (!(await authorized(request, env, input.installationId))) {
      return json({ error: "unauthorized-session", message: "A sessão do Noah expirou." }, 401, cors(origin));
    }

    // Continuação de uma conversa em que o usuário relatou risco: nada de lição
    // nem passagem bíblica; se a IA não estiver disponível, repete o texto fixo.
    const earlierRisk = recentRisk(input.history);
    if (earlierRisk) {
      return json(await safetyFollowUp(request, env, input, earlierRisk.category), 200, cors(origin));
    }

    const intent = classifyTeachingIntent(input);
    // Conselho de vida não usa a passagem da lição como fundamento automático.
    const grounding = await retrieveBibleGrounding(
      input.question,
      intent === "life-guidance" ? undefined : input.context.reference
    );
    const groundingResponse = {
      references: grounding.references.map((item) => item.label),
      sourceAvailable: grounding.sourceAvailable
    };
    const local = (answer: string, groundingInfo = groundingResponse) =>
      json(
        { answer, provider: "verified-local", kind: "local", tokens: 0, grounding: groundingInfo },
        200,
        cors(origin)
      );
    const deterministic = invalidQuestionAnswer(grounding);
    if (deterministic) return local(deterministic);
    const biblicalCorrection = deterministicBiblicalCorrection(input, grounding);
    if (biblicalCorrection) return local(biblicalCorrection);
    const sourceLimitation = deterministicSourceLimitation(input);
    if (sourceLimitation) return local(sourceLimitation, { references: [], sourceAvailable: false });
    const lexicalAnswer = deterministicLexicalAnswer(input);
    if (lexicalAnswer) return local(lexicalAnswer, { references: [], sourceAvailable: false });

    const maxTokens = outputTokenCap(env, input);
    const fitted = fitRequestBudget(
      input,
      grounding,
      maxTokens,
      positive(env.MAX_TOTAL_TOKENS_PER_REQUEST, 8000, 1000)
    );
    const usage = await reserveUsage(request, env, fitted.input, fitted.estimate);
    if (!usage.ok) {
      return json({ error: "limit", message: usage.message }, usage.status, cors(origin));
    }
    try {
      const result = await answerWithFallback(env, fitted.input, fitted.grounding, { maxTokens });
      const answer = await appendVerification(result.answer, result.incomplete, input, grounding);
      // Contabilização best-effort: uma falha/limite de escrita do KV não pode
      // descartar uma resposta que já foi gerada.
      await Promise.allSettled([usage.settle(result.tokens), recordProviderUsage(env, result.provider, result.tokens)]);
      return json(
        {
          answer,
          provider: result.provider,
          kind: "ai",
          tokens: result.tokens,
          incomplete: result.incomplete,
          grounding: groundingResponse,
          fallbackReason: result.fallbackReason
        },
        200,
        cors(origin)
      );
    } catch {
      await usage.settle(0).catch(() => undefined);
      const focus = cleanText(input.context.content, 1800) || cleanText(input.context.objective, 700);
      const reference = cleanText(input.context.reference, 160);
      const question = cleanText(input.context.currentQuestion, 500);
      const correction = input.context.answerStatus === "incorrect"
        ? cleanText(input.context.correctAnswer, 500)
        : "";
      const parts = [
        "Os modelos de IA estão temporariamente indisponíveis, então esta resposta não foi gerada por IA: mostro somente o conteúdo verificado desta aula, que pode não responder exatamente à sua pergunta.",
        focus ? "**Ideia central:** " + focus : "**Caminho de estudo:** releia o trecho, identifique o argumento principal e compare-o com o contexto da unidade.",
        reference ? "**Texto para conferir:** " + reference + "." : "",
        question ? "**Questão em foco:** " + question : "",
        correction ? "**Correção já liberada pela atividade:** " + correction : "",
        "Quando a conexão for restabelecida, você poderá pedir exemplos ou aprofundar esta explicação."
      ].filter(Boolean);
      return json(
        {
          answer: parts.join("\n\n"),
          provider: "verified-local",
          kind: "fallback",
          tokens: 0,
          incomplete: false,
          grounding: groundingResponse,
          fallbackReason: "providers-unavailable"
        },
        200,
        cors(origin)
      );
    }
  }
};
