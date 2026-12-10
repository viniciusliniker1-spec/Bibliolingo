import type { BibleBookMeta } from "../content/bible/catalog";

export interface BibleVerse {
  number: number;
  text: string;
}

export interface BibleChapter {
  chapter: number;
  verses: BibleVerse[];
}

export interface BibleBookData {
  version: string;
  book: string;
  bookId: number;
  englishName: string;
  testament: "OT" | "NT";
  chapters: BibleChapter[];
  /**
   * Subscrição de manuscritos tardios ("escrita de Laodiceia…") que a fonte
   * traz dentro do último versículo de 14 epístolas. É retirada do texto
   * bíblico e exibida à parte, como nota.
   */
  colophon?: string;
}

export const LATE_COLOPHON_NOTE =
  "Nota final presente em manuscritos tardios; não faz parte do texto bíblico.";

const COLOPHON_AT_END = /\s*(?:\[([^[\]]{15,}?)\]|\(([^()]{15,}?)\))\s*\.?\s*$/u;

/**
 * Separa a subscrição tardia do fim de um versículo, como em
 * "…Amém. [A primeira carta a Timóteo foi escrita de Laodiceia…] .".
 * Só reconhece um bloco final entre colchetes/parênteses que fala de onde a
 * carta foi escrita; acréscimos do tradutor como "[seja]" ficam intactos.
 */
export function splitLateColophon(text: string): { text: string; colophon?: string } {
  const match = text.match(COLOPHON_AT_END);
  const content = match?.[1] ?? match?.[2];
  if (!match || !content || !/\bescrita\b/i.test(content)) return { text };
  return {
    text: text.slice(0, match.index).trimEnd(),
    colophon: content.trim()
  };
}

/** Retira a subscrição tardia do último versículo do livro, se houver. */
export function normalizeBibleBook(data: BibleBookData): BibleBookData {
  const lastChapter = data.chapters[data.chapters.length - 1];
  const lastVerse = lastChapter?.verses[lastChapter.verses.length - 1];
  if (!lastChapter || !lastVerse) return data;
  const { text, colophon } = splitLateColophon(lastVerse.text);
  if (!colophon) return data;
  return {
    ...data,
    colophon,
    chapters: [
      ...data.chapters.slice(0, -1),
      { ...lastChapter, verses: [...lastChapter.verses.slice(0, -1), { ...lastVerse, text }] }
    ]
  };
}

export const BIBLE_TRANSLATION = {
  // Id técnico mantido: anotações, marcadores, planos e a validação no
  // Supabase gravam "almeida-1819" como translationId. Não é o nome exibido.
  id: "almeida-1819",
  shortName: "Bíblia Livre",
  name: "Bíblia Livre (2018)",
  language: "pt",
  credit: "Atualização de Diego Santos, Mario Sérgio e Marco Teles",
  license: "CC BY 3.0 BR",
  licenseName: "Creative Commons Atribuição 3.0 Brasil (CC BY 3.0 BR)",
  licenseUrl: "https://creativecommons.org/licenses/by/3.0/br/",
  sourceName: "eBible.org",
  sourceUrl: "https://ebible.org/porbr2018/",
  distributionName: "Midvash Bible Data",
  distributionUrl: "https://github.com/midvash/bible-data",
  sourceRevision: "d9fe1779447717bbfcb578e505b893125cad581c"
} as const;

const memoryCache = new Map<string, BibleBookData>();
const sourceBase =
  "https://raw.githubusercontent.com/midvash/bible-data/" +
  BIBLE_TRANSLATION.sourceRevision +
  "/versions/pt/almeida-livre/books/";

function isBibleBookData(value: unknown): value is BibleBookData {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<BibleBookData>;
  return (
    typeof candidate.book === "string" &&
    Array.isArray(candidate.chapters) &&
    candidate.chapters.every(
      (chapter) =>
        typeof chapter?.chapter === "number" &&
        Array.isArray(chapter.verses) &&
        chapter.verses.every(
          (verse) => typeof verse?.number === "number" && typeof verse.text === "string"
        )
    )
  );
}

export async function loadBibleBook(book: BibleBookMeta, signal?: AbortSignal): Promise<BibleBookData> {
  const cached = memoryCache.get(book.osis);
  if (cached) return cached;

  const response = await fetch(sourceBase + encodeURIComponent(book.osis) + ".json", {
    signal,
    cache: "force-cache"
  });
  if (!response.ok) throw new Error("Não foi possível carregar " + book.name + ".");
  const data: unknown = await response.json();
  if (!isBibleBookData(data) || data.book !== book.osis) {
    throw new Error("O arquivo bíblico recebido é inválido.");
  }
  const normalized = normalizeBibleBook(data);
  memoryCache.set(book.osis, normalized);
  return normalized;
}
