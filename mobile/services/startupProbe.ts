import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * Diagnóstico da abertura do app: registra quando cada etapa terminou, quanto mediam os
 * dados e cada trecho em que o app ficou travado (sem responder a toques).
 * Só lê e mede; não muda progresso, sincronização nem dados salvos.
 */
const KEY = "@bibliolingo/startup-probe/v1";
const STALL_MS = 300;
const WATCH_MS = 180_000;

type Stall = { at: number; ms: number; after: string; until: string };
type Report = { version: string; startedAt: string; marks: Record<string, number>; info: Record<string, string | number>; stalls: Stall[]; counters: Record<string, number> };

const origin = Date.now();
let lastMark = "início";
const report: Report = { version: "", startedAt: new Date(origin).toISOString(), marks: {}, info: {}, stalls: [], counters: {} };
let saved = false;

function now() { return Date.now() - origin; }

export function probeMark(name: string) {
  if (!(name in report.marks)) report.marks[name] = now();
  lastMark = name;
}

export function probeInfo(name: string, value: string | number) {
  report.info[name] = value;
}

/** Conta quantas vezes algo rodou e quanto tempo de bloqueio somou (em ms). */
export function probeTime<T>(name: string, run: () => T): T {
  const started = Date.now();
  try {
    return run();
  } finally {
    const spent = Date.now() - started;
    report.counters[`${name} vezes`] = (report.counters[`${name} vezes`] ?? 0) + 1;
    report.counters[`${name} ms`] = (report.counters[`${name} ms`] ?? 0) + spent;
    if (spent > (report.counters[`${name} maior ms`] ?? 0)) report.counters[`${name} maior ms`] = spent;
  }
}

export function probeSetVersion(version: string) {
  report.version = version;
}

async function save() {
  try { await AsyncStorage.setItem(KEY, JSON.stringify(report)); } catch { /* sem armazenamento, sem relatório */ }
}

let expected = Date.now() + 100;
let markAtTick = lastMark;
const watcher = setInterval(() => {
  const current = Date.now();
  const late = current - expected;
  if (late > STALL_MS && report.stalls.length < 60) report.stalls.push({ at: expected - origin, ms: late, after: markAtTick, until: lastMark });
  expected = current + 100;
  markAtTick = lastMark;
  if (current - origin > WATCH_MS) {
    clearInterval(watcher);
    void save();
  }
}, 100);

/** Chamado quando a trilha aparece: salva o relatório alguns segundos depois. */
export function probeTrailReady() {
  probeMark("trilha na tela");
  if (saved) return;
  saved = true;
  setTimeout(() => void save(), 8_000);
}

export async function loadStartupReport(): Promise<string | undefined> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return undefined;
    const data = JSON.parse(raw) as Report;
    const secs = (ms: number) => `${(ms / 1000).toFixed(1)}s`;
    const lines = [
      `Versão ${data.version} · ${data.startedAt}`,
      "Etapas: " + Object.entries(data.marks).sort((a, b) => a[1] - b[1]).map(([name, at]) => `${name} ${secs(at)}`).join(" · "),
      "Dados: " + Object.entries(data.info).map(([name, value]) => `${name} ${value}`).join(" · "),
      "Tempo gasto: " + Object.entries(data.counters).map(([name, value]) => `${name} ${value}`).join(" · "),
      `Travadas (${data.stalls.length}): ` + data.stalls.slice().sort((a, b) => b.ms - a.ms).slice(0, 15).map((stall) => `${secs(stall.ms)} em ${secs(stall.at)} entre "${stall.after}" e "${stall.until}"`).join(" · ")
    ];
    return lines.join("\n");
  } catch {
    return undefined;
  }
}
