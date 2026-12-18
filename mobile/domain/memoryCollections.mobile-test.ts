import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { bibleBookByOsis } from "../../src/content/bible/catalog";
import { collectionById, collectionProgress, MEMORY_COLLECTIONS, resolveVerseInputs, verseCardId, verseLabel } from "./memoryCollections";

// O texto da NBV está no repositório: serve para conferir que cada referência existe (a Almeida vem da rede).
const books = new Map<string, { chapters: { chapter: number; verses: { number: number }[] }[] }>();
function verseExists(osis: string, chapter: number, verse: number) {
  if (!books.has(osis)) books.set(osis, JSON.parse(readFileSync(join(__dirname, "../../bible-data/pt/nbv-2007", `${osis}.json`), "utf8")));
  return Boolean(books.get(osis)!.chapters.find((item) => item.chapter === chapter)?.verses.some((item) => item.number === verse));
}

describe("coleções de versículos", () => {
  it("ids únicos, nome e descrição preenchidos, ao menos 5 versículos", () => {
    expect(new Set(MEMORY_COLLECTIONS.map((item) => item.id)).size).toBe(MEMORY_COLLECTIONS.length);
    for (const collection of MEMORY_COLLECTIONS) {
      expect(collection.title.length).toBeGreaterThanOrEqual(2);
      expect(collection.note.length).toBeGreaterThan(10);
      expect(collection.verses.length).toBeGreaterThanOrEqual(5);
    }
  });

  it("todo versículo existe na Bíblia e o livro é conhecido", () => {
    for (const collection of MEMORY_COLLECTIONS) {
      for (const ref of collection.verses) {
        expect(bibleBookByOsis.has(ref.osis), `${collection.id}: livro ${ref.osis}`).toBe(true);
        expect(verseExists(ref.osis, ref.chapter, ref.verse), `${collection.id}: ${verseLabel(ref)}`).toBe(true);
      }
    }
  });

  it("não repete versículo dentro da mesma coleção", () => {
    for (const collection of MEMORY_COLLECTIONS) {
      const ids = collection.verses.map(verseCardId);
      expect(new Set(ids).size, collection.id).toBe(ids.length);
    }
  });

  it("Romanos 8 tem o capítulo inteiro (39 versículos)", () => {
    expect(collectionById("romanos-8")?.verses).toHaveLength(39);
    expect(collectionById("armadura-de-deus")?.verses).toHaveLength(9);
  });

  it("rótulos legíveis: Salmo no singular, livros numerados", () => {
    expect(verseLabel({ osis: "John", chapter: 3, verse: 16 })).toBe("João 3:16");
    expect(verseLabel({ osis: "Ps", chapter: 23, verse: 1 })).toBe("Salmo 23:1");
    expect(verseLabel({ osis: "1Cor", chapter: 13, verse: 4 })).toMatch(/^1 Cor.*13:4$/);
  });

  it("o mesmo versículo é o mesmo cartão em qualquer coleção (e igual ao das sugestões)", () => {
    expect(verseCardId({ osis: "Ps", chapter: 119, verse: 105 })).toBe(verseCardId({ osis: "Ps", chapter: 119, verse: 105 }));
    expect(verseCardId({ osis: "John", chapter: 3, verse: 16 })).not.toBe(verseCardId({ osis: "John", chapter: 3, verse: 17 }));
  });

  it("progresso: guardados e dominados", () => {
    const salvation = collectionById("salvacao")!;
    const cards = new Map<string, { box: number }>([
      [verseCardId(salvation.verses[0]), { box: 5 }],
      [verseCardId(salvation.verses[1]), { box: 2 }],
      ["outro-cartao", { box: 5 }]
    ]);
    expect(collectionProgress(salvation, cards)).toEqual({ total: 13, saved: 2, mastered: 1 });
    expect(collectionProgress(salvation, new Map())).toEqual({ total: 13, saved: 0, mastered: 0 });
  });
});

describe("ler o texto da coleção", () => {
  const book = { chapters: [{ chapter: 5, verses: [{ number: 22, text: "amor" }, { number: 23, text: "mansidão" }] }] };

  it("devolve os cartões com rótulo e texto, e lista o que não achou", async () => {
    const refs = [{ osis: "Gal", chapter: 5, verse: 22 }, { osis: "Gal", chapter: 5, verse: 99 }, { osis: "Gal", chapter: 5, verse: 22 }];
    const { inputs, missing } = await resolveVerseInputs(refs, async () => book);
    expect(inputs).toEqual([{ id: verseCardId(refs[0]), reference: "Gálatas 5:22", text: "amor" }]);
    expect(missing).toEqual([refs[1]]);
  });

  it("um livro que falha ao carregar só tira os versículos dele (sem internet, por exemplo)", async () => {
    const refs = [{ osis: "Gal", chapter: 5, verse: 22 }, { osis: "Eph", chapter: 6, verse: 10 }];
    const { inputs, missing } = await resolveVerseInputs(refs, async (osis) => { if (osis === "Eph") throw new Error("offline"); return book; });
    expect(inputs.map((item) => item.reference)).toEqual(["Gálatas 5:22"]);
    expect(missing).toEqual([refs[1]]);
  });

  it("carrega cada livro uma vez só, mesmo com vários versículos dele", async () => {
    let calls = 0;
    await resolveVerseInputs([{ osis: "Gal", chapter: 5, verse: 22 }, { osis: "Gal", chapter: 5, verse: 23 }], async () => { calls += 1; return book; });
    expect(calls).toBe(1);
  });
});
