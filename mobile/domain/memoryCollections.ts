import { bibleBookByOsis } from "../../src/content/bible/catalog";
import { bibleAnnotationId } from "../../src/domain/bibleReference";
import { BIBLE_TRANSLATION } from "../../src/services/bible";
import type { IconName } from "../components/navigation/Icons";

/**
 * Coleções temáticas de versículos para memorizar. Guardam só as referências: o texto vem da
 * Bíblia instalada no app (Almeida ou NBV), então nenhuma tradução fica copiada aqui.
 */
export interface VerseRef { osis: string; chapter: number; verse: number }

export interface MemoryCollection {
  id: string;
  title: string;
  note: string;
  icon: IconName;
  verses: readonly VerseRef[];
}

const v = (osis: string, chapter: number, verse: number): VerseRef => ({ osis, chapter, verse });
const range = (osis: string, chapter: number, from: number, to: number): VerseRef[] =>
  Array.from({ length: to - from + 1 }, (_, index) => v(osis, chapter, from + index));

export const MEMORY_COLLECTIONS: readonly MemoryCollection[] = [
  {
    id: "salvacao", title: "Salvação", icon: "star",
    note: "Os versículos fundamentais sobre a salvação em Cristo",
    verses: [v("John", 3, 16), v("Rom", 3, 23), v("Rom", 5, 8), v("Rom", 6, 23), v("Rom", 10, 9), v("Rom", 10, 13), v("Eph", 2, 8), v("Eph", 2, 9), v("John", 14, 6), v("Acts", 4, 12), v("1John", 1, 9), v("Titus", 3, 5), v("2Cor", 5, 17)]
  },
  {
    id: "romanos-8", title: "Romanos 8", icon: "bible",
    note: "O capítulo inteiro: nenhuma condenação há para os que estão em Cristo",
    verses: range("Rom", 8, 1, 39)
  },
  {
    id: "fruto-do-espirito", title: "Fruto do Espírito", icon: "flame",
    note: "O caráter de Cristo formado em nós pelo Espírito",
    verses: [v("Gal", 5, 16), ...range("Gal", 5, 22, 25)]
  },
  {
    id: "armadura-de-deus", title: "Armadura de Deus", icon: "shield",
    note: "A proteção que Deus nos dá para resistir",
    verses: range("Eph", 6, 10, 18)
  },
  {
    id: "salmos", title: "Salmos selecionados", icon: "volume",
    note: "Salmos de conforto, confiança e louvor",
    verses: [...range("Ps", 23, 1, 6), v("Ps", 27, 1), v("Ps", 34, 8), v("Ps", 46, 1), v("Ps", 46, 10), v("Ps", 91, 1), v("Ps", 91, 2), v("Ps", 103, 1), v("Ps", 119, 11), v("Ps", 119, 105), v("Ps", 121, 1), v("Ps", 121, 2)]
  },
  {
    id: "promessas", title: "Promessas de Deus", icon: "bulb",
    note: "Grandes e preciosas promessas para nos sustentar",
    verses: [v("Josh", 1, 9), v("Isa", 41, 10), v("Jer", 29, 11), v("Phil", 4, 19), v("Matt", 28, 20), v("Isa", 40, 31), v("Rom", 8, 28), v("2Cor", 12, 9), v("Deut", 31, 6), v("Heb", 13, 5), v("Lam", 3, 22), v("Lam", 3, 23)]
  },
  {
    id: "amor", title: "Amor", icon: "heart",
    note: "O amor de Deus derramado em nossos corações",
    verses: [...range("1Cor", 13, 4, 8), v("1John", 4, 8), v("1John", 4, 19), v("John", 13, 34), v("John", 15, 13), v("Rom", 5, 5)]
  },
  {
    id: "fe", title: "Fé", icon: "check",
    note: "Andamos por fé, não por vista",
    verses: [v("Heb", 11, 1), v("Heb", 11, 6), v("Rom", 10, 17), v("2Cor", 5, 7), v("Mark", 11, 24), v("Matt", 17, 20), v("Gal", 2, 20), v("Jas", 2, 17)]
  },
  {
    id: "sermao-do-monte", title: "Sermão do Monte", icon: "book",
    note: "Bem-aventuranças, Pai Nosso e os ensinos de Jesus sobre o Reino",
    verses: [...range("Matt", 5, 3, 12), v("Matt", 5, 14), v("Matt", 5, 16), ...range("Matt", 6, 9, 13), v("Matt", 6, 33), v("Matt", 7, 7), v("Matt", 7, 12)]
  },
  {
    id: "esperanca", title: "Esperança", icon: "pin",
    note: "Âncora da alma: a esperança viva que não envergonha",
    verses: [v("Rom", 15, 13), v("Rom", 12, 12), v("Heb", 6, 19), v("1Pet", 1, 3), v("Ps", 42, 11), v("Rom", 5, 3), v("Rom", 5, 4), v("Heb", 10, 23)]
  },
  {
    id: "paz", title: "Paz e ansiedade", icon: "bell",
    note: "Entregar a Deus o que nos preocupa",
    verses: [v("Phil", 4, 6), v("Phil", 4, 7), v("John", 14, 27), v("John", 16, 33), v("Isa", 26, 3), v("1Pet", 5, 7), v("Matt", 6, 34), v("Ps", 4, 8)]
  },
  {
    id: "palavra", title: "A Palavra de Deus", icon: "study",
    note: "Por que e como guardar a Escritura",
    verses: [v("2Tim", 3, 16), v("Heb", 4, 12), v("Ps", 119, 11), v("Ps", 119, 105), v("Josh", 1, 8), v("Matt", 4, 4), v("Col", 3, 16), v("Isa", 55, 11)]
  }
];

export const collectionById = (id: string) => MEMORY_COLLECTIONS.find((collection) => collection.id === id);

/** "João 3:16", "Salmo 23:1" (no singular, como nas sugestões de sempre), "1 Coríntios 13:4". */
export function verseLabel(ref: VerseRef) {
  const book = bibleBookByOsis.get(ref.osis);
  const name = ref.osis === "Ps" ? "Salmo" : book?.name ?? ref.osis;
  return `${name} ${ref.chapter}:${ref.verse}`;
}

/** Mesmo id do cartão salvo: um versículo que está em duas coleções é um cartão só. */
export const verseCardId = (ref: VerseRef) => bibleAnnotationId(BIBLE_TRANSLATION.id, ref.osis, ref.chapter, ref.verse);

export interface CollectionProgress { total: number; saved: number; mastered: number }

/** Quantos versículos da coleção já estão guardados e quantos chegaram ao nível máximo. */
export function collectionProgress(collection: MemoryCollection, cards: ReadonlyMap<string, { box: number }>): CollectionProgress {
  const ids = new Set(collection.verses.map(verseCardId));
  let saved = 0;
  let mastered = 0;
  for (const id of ids) {
    const card = cards.get(id);
    if (!card) continue;
    saved += 1;
    if (card.box >= 5) mastered += 1;
  }
  return { total: ids.size, saved, mastered };
}

export interface LoadedBook { chapters: { chapter: number; verses: { number: number; text: string }[] }[] }

/**
 * Lê o texto de cada versículo da coleção. `loadBook` vem de fora (a Bíblia instalada ou baixada), então um livro
 * que falha ao carregar só deixa de fora os versículos dele, em `missing`, sem derrubar o resto.
 */
export async function resolveVerseInputs(refs: readonly VerseRef[], loadBook: (osis: string) => Promise<LoadedBook>) {
  const loaded = new Map<string, LoadedBook | undefined>();
  await Promise.all([...new Set(refs.map((ref) => ref.osis))].map(async (osis) => {
    try { loaded.set(osis, await loadBook(osis)); } catch { loaded.set(osis, undefined); }
  }));
  const inputs: { id: string; reference: string; text: string }[] = [];
  const missing: VerseRef[] = [];
  const seen = new Set<string>();
  for (const ref of refs) {
    const id = verseCardId(ref);
    if (seen.has(id)) continue;
    seen.add(id);
    const text = loaded.get(ref.osis)?.chapters.find((chapter) => chapter.chapter === ref.chapter)?.verses.find((verse) => verse.number === ref.verse)?.text;
    if (text) inputs.push({ id, reference: verseLabel(ref), text });
    else missing.push(ref);
  }
  return { inputs, missing };
}
