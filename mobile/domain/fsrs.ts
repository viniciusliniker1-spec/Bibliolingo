/**
 * FSRS 4.5 (Free Spaced Repetition Scheduler) para a memorização de versículos.
 *
 * Diferente das revisões das lições (que só sabem "acertou/errou" e usam uma curva de esquecimento
 * simples), o treino do Memorizar termina com um número de erros, então dá para dar uma nota de
 * 4 níveis e usar o FSRS de verdade. Cada versículo guarda duas coisas:
 *  - estabilidade: em quantos dias a chance de lembrar cai a 90%;
 *  - dificuldade: de 1 (fácil) a 10 (difícil) para esta pessoa.
 * O próximo intervalo sai da estabilidade e do quanto o versículo já foi esquecido (retrievability).
 * Parâmetros: os padrões publicados do FSRS 4.5 (17 pesos).
 */
export type Grade = 1 | 2 | 3 | 4; // 1 = errou, 2 = difícil, 3 = bom, 4 = fácil

export interface FsrsMemory {
  stability: number;
  difficulty: number;
}

const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const DECAY = -0.5;
const FACTOR = 19 / 81;
export const DESIRED_RETENTION = 0.9;
const MIN_STABILITY = 0.1;
const MAX_INTERVAL_DAYS = 3650;
const DAY_MS = 86_400_000;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Chance de lembrar depois de `elapsedDays` dias, dada a estabilidade. */
export function retrievability(elapsedDays: number, stability: number) {
  return Math.pow(1 + (FACTOR * Math.max(0, elapsedDays)) / Math.max(MIN_STABILITY, stability), DECAY);
}

/** Dias até a chance de lembrar cair para `retention` (90% por padrão). */
export function intervalDays(stability: number, retention = DESIRED_RETENTION) {
  return (stability / FACTOR) * (Math.pow(retention, 1 / DECAY) - 1);
}

const initialStability = (grade: Grade) => Math.max(MIN_STABILITY, W[grade - 1]);
const initialDifficulty = (grade: Grade) => clamp(W[4] - W[5] * (grade - 3), 1, 10);

function nextDifficulty(difficulty: number, grade: Grade) {
  const stepped = difficulty - W[6] * (grade - 3);
  // Volta aos poucos para a dificuldade média, para uma nota ruim não fixar o versículo como "difícil" para sempre.
  return clamp(W[7] * initialDifficulty(3) + (1 - W[7]) * stepped, 1, 10);
}

function stabilityAfterRecall(memory: FsrsMemory, recall: number, grade: Grade) {
  const hardPenalty = grade === 2 ? W[15] : 1;
  const easyBonus = grade === 4 ? W[16] : 1;
  const gain = Math.exp(W[8]) * (11 - memory.difficulty) * Math.pow(memory.stability, -W[9]) * (Math.exp((1 - recall) * W[10]) - 1);
  return memory.stability * (1 + gain * hardPenalty * easyBonus);
}

function stabilityAfterLapse(memory: FsrsMemory, recall: number) {
  const next = W[11] * Math.pow(memory.difficulty, -W[12]) * (Math.pow(memory.stability + 1, W[13]) - 1) * Math.exp((1 - recall) * W[14]);
  // Esquecer nunca deixa a memória mais estável do que era.
  return Math.min(next, memory.stability);
}

export interface FsrsResult {
  memory: FsrsMemory;
  /** Dias até a próxima revisão. Zero = repetir hoje (errou). */
  days: number;
}

/**
 * Aplica uma revisão. `memory` é `undefined` na primeira vez que o versículo é treinado;
 * `elapsedDays` é o tempo desde a última revisão (ignorado na primeira).
 */
export function scheduleReview(memory: FsrsMemory | undefined, grade: Grade, elapsedDays: number): FsrsResult {
  let next: FsrsMemory;
  if (!memory) {
    next = { stability: initialStability(grade), difficulty: initialDifficulty(grade) };
  } else {
    const recall = retrievability(elapsedDays, memory.stability);
    const stability = grade === 1 ? stabilityAfterLapse(memory, recall) : stabilityAfterRecall(memory, recall, grade);
    next = { stability: clamp(stability, MIN_STABILITY, MAX_INTERVAL_DAYS), difficulty: nextDifficulty(memory.difficulty, grade) };
  }
  if (grade === 1) return { memory: next, days: 0 };
  const days = clamp(Math.round(intervalDays(next.stability)), 1, MAX_INTERVAL_DAYS);
  return { memory: next, days };
}

/** Dias inteiros e frações entre duas datas ISO (nunca negativo). */
export function daysBetween(fromIso: string | undefined, to: Date) {
  const from = fromIso ? new Date(fromIso).getTime() : NaN;
  return Number.isFinite(from) ? Math.max(0, (to.getTime() - from) / DAY_MS) : 0;
}

/** Intervalos fixos antigos (0, 1, 3, 7, 14, 30 dias por nível), usados só para converter cartões já salvos. */
const LEGACY_INTERVALS = [0, 1, 3, 7, 14, 30];

export interface FsrsCardFields {
  box: number;
  lastReviewedAt?: string;
  correctReviews: number;
  stability?: number;
  difficulty?: number;
}

/**
 * Memória FSRS de um cartão: a guardada, ou — para cartões salvos antes do FSRS — uma estimativa a partir do nível
 * (o intervalo que o nível já prometia vira a estabilidade). Cartão nunca revisado volta `undefined`.
 */
export function memoryOfCard(card: FsrsCardFields): FsrsMemory | undefined {
  if (typeof card.stability === "number" && typeof card.difficulty === "number" && card.stability > 0) {
    return { stability: card.stability, difficulty: clamp(card.difficulty, 1, 10) };
  }
  if (!card.lastReviewedAt && card.correctReviews <= 0) return undefined;
  return { stability: Math.max(1, LEGACY_INTERVALS[clamp(Math.round(card.box), 0, 5)]), difficulty: clamp(W[4], 1, 10) };
}

/** Nota do treino: sem erros = bom; poucos erros (até 10% das palavras) = difícil; muitos erros = errou. */
export function gradeForTraining(mistakes: number, wordCount: number): Grade {
  if (mistakes <= 0) return 3;
  const tolerance = Math.max(1, Math.round(wordCount * 0.1));
  return mistakes <= tolerance ? 2 : 1;
}
