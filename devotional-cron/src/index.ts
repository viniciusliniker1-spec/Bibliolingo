/**
 * Disparo externo do devocional diário.
 *
 * O agendamento do GitHub Actions costuma atrasar por horas. Este Worker usa o cron da Cloudflare, que
 * dispara no minuto certo, e pede ao GitHub para executar o workflow "Devocional diário" (workflow_dispatch).
 * Se o devocional de hoje já estiver publicado, não faz nada, então as execuções de reserva são inofensivas.
 */
export interface Env {
  GITHUB_TOKEN: string;
  GITHUB_REPO: string;
  WORKFLOW_FILE: string;
  WORKFLOW_REF: string;
  CONTENT_BRANCH: string;
}

/** Data de hoje em Brasília (AAAA-MM-DD). */
export function brasiliaDate(now: Date): string {
  const shifted = new Date(now.getTime() - 3 * 60 * 60 * 1000);
  return shifted.toISOString().slice(0, 10);
}

async function alreadyPublished(env: Env, date: string): Promise<boolean> {
  const url = `https://raw.githubusercontent.com/${env.GITHUB_REPO}/${env.CONTENT_BRANCH}/mobile/public/devotionals/${date}.json?t=${Date.now()}`;
  const response = await fetch(url, { cf: { cacheTtl: 0 } } as RequestInit);
  return response.ok;
}

export async function dispatchDevotional(env: Env, now = new Date()): Promise<string> {
  const date = brasiliaDate(now);
  if (await alreadyPublished(env, date)) return `Devocional de ${date} já publicado; nada a fazer.`;

  const response = await fetch(
    `https://api.github.com/repos/${env.GITHUB_REPO}/actions/workflows/${env.WORKFLOW_FILE}/dispatches`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "bibliolingo-devotional-cron",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ ref: env.WORKFLOW_REF })
    }
  );
  if (response.status !== 204) {
    throw new Error(`GitHub recusou o disparo (${response.status}): ${(await response.text()).slice(0, 300)}`);
  }
  return `Workflow disparado para ${date}.`;
}

export default {
  async scheduled(_event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(dispatchDevotional(env).then((message) => console.log(message)));
  },
  // Teste manual: abra a URL do Worker com ?run=1 (mesmo efeito do agendamento).
  async fetch(request: Request, env: Env) {
    if (new URL(request.url).searchParams.get("run") !== "1") return new Response("ok");
    try {
      return new Response(await dispatchDevotional(env));
    } catch (error) {
      return new Response(String(error), { status: 502 });
    }
  }
};
