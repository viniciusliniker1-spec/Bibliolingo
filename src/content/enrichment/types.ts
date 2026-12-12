import type { ContentLayer, Difficulty } from "../../types/content";

/** Pergunta nova de uma lição enriquecida. A primeira alternativa é a correta (o app embaralha a posição). */
export interface EnrichedQuestion {
  /** Sufixo único dentro da lição (ex.: "e1"); o id final é `<lição>-<sufixo>`. */
  id: string;
  /** "choice": múltipla escolha. "fill": lacuna (use `before` e `after`). */
  kind: "choice" | "fill";
  prompt: string;
  before?: string;
  after?: string;
  /** Quatro textos; o primeiro é a resposta correta. */
  options: [string, string, string, string];
  explanation: string;
  concept: string;
  difficulty?: Difficulty;
}

export interface EnrichedLearn {
  title: string;
  body: string;
  points?: string[];
  layer?: ContentLayer;
}

/**
 * Enriquecimento de uma lição: mantém o texto de abertura e a primeira pergunta originais e troca o
 * restante (a síntese repetida e o texto de enchimento) por contexto novo e perguntas distintas.
 */
export interface LessonEnrichment {
  /** Textos novos de estudo, intercalados com as perguntas. */
  learn: EnrichedLearn[];
  /** Perguntas novas (sem repetir a pergunta original). */
  questions: EnrichedQuestion[];
  /** Mantém os exercícios de montar a frase da lição original (a última pergunta nova dá lugar a eles). */
  keepWordBlocks?: boolean;
}

/** Checkpoint da unidade com perguntas próprias, em vez de repetir as das lições. */
export interface UnitEnrichment {
  checkpoint: EnrichedQuestion[];
}
