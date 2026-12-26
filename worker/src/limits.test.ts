import { afterEach, describe, expect, it, vi } from "vitest";
import worker, {
  NoahUsageCounter,
  estimateTokens,
  fitRequestBudget,
  ipBucket,
  reserveUsage,
  validate,
  verifyTurnstile,
  type DurableObjectNamespaceLike,
  type Env,
  type TutorRequest
} from "./index";

function kv() {
  const values = new Map<string, string>();
  return {
    values,
    get: (key: string) => Promise.resolve(values.get(key) ?? null),
    put: (key: string, value: string) => {
      values.set(key, value);
      return Promise.resolve();
    }
  };
}

const fromIp = (ip: string) => new Request("https://noah.test/v1/tutor", { headers: { "CF-Connecting-IP": ip } });

function input(installationId: string, extra: Partial<TutorRequest> = {}) {
  return {
    ...validate({
      question: "Explique",
      mode: "ask",
      level: "beginner",
      installationId,
      context: { area: "bible", title: "Lição" }
    })!,
    ...extra
  } as TutorRequest;
}

/** Durable Object em memória com a mesma semântica de exclusão mútua. */
function fakeDurableNamespace() {
  const instances = new Map<string, NoahUsageCounter>();
  let calls = 0;
  const create = () => {
    const data = new Map<string, unknown>();
    let alarm: number | null = null;
    let chain = Promise.resolve();
    return new NoahUsageCounter({
      storage: {
        get: async <T>(key: string) => data.get(key) as T | undefined,
        put: async (key: string, value: unknown) => {
          data.set(key, value);
        },
        deleteAll: async () => data.clear(),
        getAlarm: async () => alarm,
        setAlarm: async (time: number) => {
          alarm = time;
        }
      },
      blockConcurrencyWhile<T>(callback: () => Promise<T>) {
        const run = chain.then(callback);
        chain = run.then(
          () => undefined,
          () => undefined
        );
        return run;
      }
    });
  };
  const namespace: DurableObjectNamespaceLike = {
    idFromName: (name) => name,
    get: (id) => ({
      fetch: async (url: string, init?: RequestInit) => {
        calls += 1;
        const key = String(id);
        if (!instances.has(key)) instances.set(key, create());
        return instances.get(key)!.fetch(new Request(url, init));
      }
    })
  };
  return { namespace, calls: () => calls };
}

afterEach(() => vi.unstubAllGlobals());

describe("limites independentes do installationId", () => {
  it("limita a rede mesmo quando o cliente troca de installationId", async () => {
    const env = { MAX_REQUESTS_PER_DAY: "30", MAX_REQUESTS_PER_IP_PER_DAY: "2", USAGE: kv() } as unknown as Env;
    expect((await reserveUsage(fromIp("198.51.100.7"), env, input("a"))).ok).toBe(true);
    expect((await reserveUsage(fromIp("198.51.100.7"), env, input("b"))).ok).toBe(true);
    const third = await reserveUsage(fromIp("198.51.100.7"), env, input("c"));
    expect(third.ok).toBe(false);
    if (!third.ok) expect(third.message).toContain("rede");
    expect((await reserveUsage(fromIp("198.51.100.8"), env, input("c"))).ok).toBe(true);
  });

  it("agrupa IPv6 por /64", () => {
    expect(ipBucket("2001:db8:abcd:12:1::5")).toBe("2001:db8:abcd:12::/64");
    expect(ipBucket("2001:0db8:abcd:0012:ffff:1:2:3")).toBe("2001:db8:abcd:12::/64");
    expect(ipBucket("2001:db8::1")).toBe("2001:db8:0:0::/64");
    expect(ipBucket("203.0.113.9")).toBe("203.0.113.9");
  });

  it("limita emissão de sessões por rede", async () => {
    const env = { ALLOWED_ORIGINS: "https://app.test", USAGE: kv(), MAX_SESSIONS_PER_IP_PER_DAY: "2" } as unknown as Env;
    const issue = (installationId: string) =>
      worker.fetch(
        new Request("https://noah.test/v1/session", {
          method: "POST",
          headers: { Origin: "https://app.test", "Content-Type": "application/json", "CF-Connecting-IP": "198.51.100.9" },
          body: JSON.stringify({ installationId })
        }),
        env
      );
    expect((await issue("x1")).status).toBe(200);
    expect((await issue("x2")).status).toBe(200);
    expect((await issue("x3")).status).toBe(429);
  });
});

describe("reserva de tokens antes do provedor", () => {
  it("reserva a estimativa e recusa quando ultrapassaria o teto global", async () => {
    const store = kv();
    const env = { GLOBAL_DAILY_TOKEN_LIMIT: "10000", MAX_TOKENS_PER_IP_PER_DAY: "100000", USAGE: store } as unknown as Env;
    const first = await reserveUsage(fromIp("198.51.100.20"), env, input("a"), 6000);
    expect(first.ok).toBe(true);
    const second = await reserveUsage(fromIp("198.51.100.21"), env, input("b"), 6000);
    expect(second.ok).toBe(false);
    if (!second.ok) expect(second.status).toBe(503);
    // Consumo real menor devolve a diferença à cota.
    if (first.ok) await first.settle(1500);
    const third = await reserveUsage(fromIp("198.51.100.21"), env, input("b"), 6000);
    expect(third.ok).toBe(true);
    const globalKey = [...store.values.keys()].find((key) => key.startsWith("global:"))!;
    expect(store.values.get(globalKey)).toBe("7500");
  });

  it("devolve a reserva quando o provedor falha", async () => {
    const store = kv();
    const env = { GLOBAL_DAILY_TOKEN_LIMIT: "10000", USAGE: store } as unknown as Env;
    const reserved = await reserveUsage(fromIp("198.51.100.22"), env, input("a"), 2000);
    if (!reserved.ok) throw new Error("reserva deveria passar");
    await reserved.settle(0);
    const globalKey = [...store.values.keys()].find((key) => key.startsWith("global:"))!;
    expect(store.values.get(globalKey)).toBe("0");
  });

  it("impede que uma só rede consuma a cota global inteira", async () => {
    const env = { GLOBAL_DAILY_TOKEN_LIMIT: "100000", USAGE: kv() } as unknown as Env;
    let accepted = 0;
    for (let index = 0; index < 20; index++) {
      const result = await reserveUsage(fromIp("198.51.100.30"), env, input("i" + index), 6000);
      if (result.ok) accepted += 1;
    }
    // Padrão: 25% do teto global por rede.
    expect(accepted).toBe(4);
  });

  it("corta histórico e texto recuperado para caber no teto por requisição", () => {
    const longHistory = Array.from({ length: 8 }, (_, index) => ({
      role: (index % 2 ? "assistant" : "user") as "user" | "assistant",
      content: "x".repeat(1500)
    }));
    const big = input("a", { history: longHistory });
    const grounding = { text: "y".repeat(12000), references: [], invalid: [], sourceAvailable: true };
    const before = estimateTokens("s".repeat(6000) + grounding.text, big, 2400);
    const fitted = fitRequestBudget(big, grounding, 2400, 6000);
    expect(before).toBeGreaterThan(6000);
    expect(fitted.estimate).toBeLessThanOrEqual(6000);
    expect(fitted.input.history?.length ?? 0).toBeLessThan(8);
    expect(fitted.grounding.text.length).toBeLessThan(12000);
  });
});

describe("contador atômico opcional (Durable Object)", () => {
  it("não ultrapassa o limite sob requisições simultâneas", async () => {
    const durable = fakeDurableNamespace();
    const env = {
      MAX_REQUESTS_PER_DAY: "3",
      USAGE: kv(),
      USAGE_COUNTER: durable.namespace
    } as unknown as Env;
    const results = await Promise.all(
      Array.from({ length: 8 }, () => reserveUsage(fromIp("198.51.100.40"), env, input("same")))
    );
    expect(results.filter((item) => item.ok)).toHaveLength(3);
    expect(durable.calls()).toBeGreaterThanOrEqual(8);
  });

  it("volta ao KV se o Durable Object falhar", async () => {
    const env = {
      MAX_REQUESTS_PER_DAY: "1",
      USAGE: kv(),
      USAGE_COUNTER: {
        idFromName: () => "x",
        get: () => ({ fetch: async () => new Response("boom", { status: 500 }) })
      }
    } as unknown as Env;
    expect((await reserveUsage(fromIp("198.51.100.41"), env, input("z"))).ok).toBe(true);
    expect((await reserveUsage(fromIp("198.51.100.41"), env, input("z"))).ok).toBe(false);
  });
});

describe("Turnstile opcional", () => {
  const sessionRequest = (body: Record<string, unknown>) =>
    new Request("https://noah.test/v1/session", {
      method: "POST",
      headers: { Origin: "https://app.test", "Content-Type": "application/json", "CF-Connecting-IP": "198.51.100.50" },
      body: JSON.stringify(body)
    });

  it("é no-op sem TURNSTILE_SECRET", async () => {
    expect(await verifyTurnstile(sessionRequest({}), { USAGE: kv() } as unknown as Env)).toBe(true);
  });

  it("exige token válido na emissão da sessão quando configurado", async () => {
    const fetchMock = vi.fn(async (_url: string | URL | Request, init?: RequestInit) => {
      const form = init?.body as FormData;
      return Response.json({ success: form.get("response") === "token-bom" && form.get("secret") === "segredo" });
    });
    vi.stubGlobal("fetch", fetchMock);
    const env = { ALLOWED_ORIGINS: "https://app.test", USAGE: kv(), TURNSTILE_SECRET: "segredo" } as unknown as Env;
    expect((await worker.fetch(sessionRequest({ installationId: "t" }), env)).status).toBe(403);
    expect((await worker.fetch(sessionRequest({ installationId: "t", turnstileToken: "token-ruim" }), env)).status).toBe(403);
    expect((await worker.fetch(sessionRequest({ installationId: "t", turnstileToken: "token-bom" }), env)).status).toBe(200);
    expect(String(fetchMock.mock.calls[0]?.[0])).toContain("challenges.cloudflare.com/turnstile");
  });
});
