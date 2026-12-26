import { describe, expect, it, vi } from "vitest";
import { bibleBooks } from "../bible/catalog";
import { formationContent, formationReference } from "./catalog";

// Cópia da busca antiga: normalizava os 66 livros a cada pergunta. Serve de referência de resultado.
function legacyNormalize(value: string) {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLocaleLowerCase("pt-BR").replace(/[.ªº]/g, "").replace(/\s+/g, " ").trim();
}
function legacyReference(label: string) {
  const first = label.split("|")[0].trim();
  const match = first.match(/^(.+?)\s+(\d+)\s*:\s*(\d+)/);
  if (!match) return undefined;
  const bookName = legacyNormalize(match[1]);
  const book = bibleBooks.find((item) => [item.name, item.abbreviation, item.id, item.osis].map(legacyNormalize).includes(bookName));
  return book ? { bookId: book.id, startChapter: Number(match[2]), startVerse: Number(match[3]), label } : undefined;
}

const labels = formationContent.lessons.flatMap((lesson) => lesson.bibleReferences);

describe("formationReference", () => {
  it("devolve o mesmo livro e versículo que a busca antiga em todas as referências da Formação", () => {
    expect(labels.length).toBeGreaterThan(100);
    for (const label of labels) {
      const legacy = legacyReference(label);
      if (legacy) expect(formationReference(label)).toMatchObject(legacy);
      else expect(formationReference(label)).toBeUndefined();
    }
  });

  it("ignora acento, caixa e abreviação do nome do livro", () => {
    expect(formationReference("Gênesis 1:1")?.bookId).toBe(formationReference("genesis 1:1")?.bookId);
    expect(formationReference("GÊNESIS 1:1")?.bookId).toBe("genesis");
    expect(formationReference("Livro inexistente 1:1")).toBeUndefined();
    expect(formationReference("sem versículo")).toBeUndefined();
  });

  it("não refaz a normalização dos 66 livros a cada pergunta (no Android cada chamada custa ~0,5 ms)", () => {
    const spy = vi.spyOn(String.prototype, "normalize");
    try {
      for (const label of labels) formationReference(label);
      // Antes: ~46 mil chamadas para as 149 referências. Agora: a tabela de livros (uma vez) + uma por referência com acento.
      expect(spy.mock.calls.length).toBeLessThan(600);
    } finally {
      spy.mockRestore();
    }
  });
});
