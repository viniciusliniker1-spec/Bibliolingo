import { describe, expect, it } from "vitest";
import { journeyBooks } from "../catalog";
import { deepenGenesisUnit } from "../deepen/catalog";
import { formationContent, formationReference } from "../formation/catalog";
import { greekUnits } from "../greek/catalog";
import type { BibleReference } from "../../types/content";
import { bibleBookLabelAliases, bibleBooks, findBibleBook } from "./catalog";
import {
  alignReferenceWithLabel,
  effectiveRange,
  normalizeBookName,
  parseReferenceLabel,
  referenceNumbersFromLabel
} from "./referenceLabel";
import verseCounts from "./verseCounts.json";

const counts = verseCounts as Record<string, number[]>;

interface FoundReference {
  reference: BibleReference;
  origin: string;
  /** Falso quando a origem só guarda o início do trecho (Formação Pastoral). */
  checkEnd: boolean;
}

function collectReferences(root: unknown, origin: string, into: FoundReference[]) {
  const visit = (value: unknown, where: string) => {
    if (Array.isArray(value)) {
      value.forEach((item) => visit(item, where));
      return;
    }
    if (!value || typeof value !== "object") return;
    const record = value as Record<string, unknown>;
    const here = typeof record.id === "string" ? record.id : where;
    if (typeof record.bookId === "string" && typeof record.startChapter === "number" && typeof record.label === "string") {
      into.push({ reference: record as unknown as BibleReference, origin: here, checkEnd: true });
    }
    for (const key of Object.keys(record)) visit(record[key], here);
  };
  visit(root, origin);
}

function allReferences() {
  const found: FoundReference[] = [];
  collectReferences(journeyBooks, "jornada", found);
  collectReferences(greekUnits, "grego", found);
  collectReferences(deepenGenesisUnit, "aprofundar", found);
  // formationReference só guarda o versículo inicial (abre "2 Timóteo 3:16-17"
  // em 3:16); aqui conferimos livro, existência e início do trecho.
  for (const lesson of formationContent.lessons) {
    for (const label of lesson.bibleReferences) {
      const reference = formationReference(label);
      if (reference) found.push({ reference, origin: lesson.id, checkEnd: false });
    }
  }
  const seen = new Set<string>();
  return found.filter(({ reference }) => {
    const key = JSON.stringify([
      reference.bookId,
      reference.label,
      reference.startChapter,
      reference.startVerse,
      reference.endChapter,
      reference.endVerse
    ]);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function referenceProblems(reference: BibleReference, checkEnd: boolean): string[] {
  const book = findBibleBook(reference.bookId);
  if (!book) return ["bookId desconhecido no leitor: " + reference.bookId];
  const chapters = counts[book.osis];
  if (!chapters) return ["sem contagem de versículos para " + book.osis];
  const problems: string[] = [];
  const range = effectiveRange(reference);
  if (range.startChapter < 1 || range.startChapter > book.chapters) {
    return ["capítulo inicial inexistente (" + book.name + " tem " + book.chapters + ")"];
  }
  if (range.endChapter < range.startChapter || range.endChapter > book.chapters) {
    return ["capítulo final inválido (" + book.name + " tem " + book.chapters + ")"];
  }
  const startCount = chapters[range.startChapter - 1];
  const endCount = chapters[range.endChapter - 1];
  const endVerse = Number.isFinite(range.endVerse) ? range.endVerse : endCount;
  if (range.startVerse < 1 || range.startVerse > startCount) {
    problems.push("versículo inicial inexistente (cap. " + range.startChapter + " tem " + startCount + ")");
  }
  if (endVerse < 1 || endVerse > endCount) {
    problems.push("versículo final inexistente (cap. " + range.endChapter + " tem " + endCount + ")");
  }
  if (range.endChapter === range.startChapter && endVerse < range.startVerse) {
    problems.push("intervalo invertido");
  }

  const parsed = parseReferenceLabel(reference.label, book.chapters);
  if (!parsed) {
    problems.push("rótulo sem capítulo/versículo legível");
    return problems;
  }
  const acceptedNames = [
    book.name,
    book.abbreviation,
    book.osis,
    book.id,
    ...(bibleBookLabelAliases[book.id] ?? [])
  ].map(normalizeBookName);
  if (!acceptedNames.includes(normalizeBookName(parsed.bookName))) {
    problems.push("livro do rótulo (" + parsed.bookName + ") difere do bookId (" + reference.bookId + ")");
  }
  const labelRange = effectiveRange(referenceNumbersFromLabel(reference.label, book.chapters)!);
  const labelEndVerse = Number.isFinite(labelRange.endVerse) ? labelRange.endVerse : chapters[labelRange.endChapter - 1];
  const startDiffers = labelRange.startChapter !== range.startChapter || labelRange.startVerse !== range.startVerse;
  const endDiffers = labelRange.endChapter !== range.endChapter || labelEndVerse !== endVerse;
  if (labelEndVerse > chapters[labelRange.endChapter - 1] || labelRange.endChapter > book.chapters) {
    problems.push("rótulo cita versículo ou capítulo inexistente");
  }
  if (startDiffers || (checkEnd && endDiffers)) {
    problems.push(
      "rótulo diferente dos números: abre " +
        [range.startChapter, range.startVerse, range.endChapter, endVerse].join("/") +
        ", rótulo diz " +
        [labelRange.startChapter, labelRange.startVerse, labelRange.endChapter, labelEndVerse].join("/")
    );
  }
  return problems;
}

describe("referências bíblicas do conteúdo", () => {
  it("tem contagem de versículos para todos os 66 livros do leitor", () => {
    for (const book of bibleBooks) {
      expect(counts[book.osis], book.osis).toHaveLength(book.chapters);
    }
  });

  it("toda referência abre um trecho existente que corresponde ao rótulo", () => {
    const references = allReferences();
    expect(references.length).toBeGreaterThan(1000);
    const failures = references.flatMap(({ reference, origin, checkEnd }) =>
      referenceProblems(reference, checkEnd).map((problem) => reference.label + " [" + origin + "]: " + problem)
    );
    expect(failures).toEqual([]);
  });

  it("lê os formatos de rótulo usados no conteúdo", () => {
    expect(referenceNumbersFromLabel("1 Reis 17:17–24", 22)).toEqual({ startChapter: 17, startVerse: 17, endChapter: 17, endVerse: 24 });
    expect(referenceNumbersFromLabel("Jó 38–41", 42)).toEqual({ startChapter: 38, startVerse: 1, endChapter: 41, endVerse: undefined });
    expect(referenceNumbersFromLabel("Isaías 40:1–11", 66)).toEqual({ startChapter: 40, startVerse: 1, endChapter: 40, endVerse: 11 });
    expect(referenceNumbersFromLabel("Levítico 3", 27)).toEqual({ startChapter: 3, startVerse: 1, endChapter: 3, endVerse: undefined });
    expect(referenceNumbersFromLabel("2 Reis 2:1–3:27", 25)).toEqual({ startChapter: 2, startVerse: 1, endChapter: 3, endVerse: 27 });
    expect(referenceNumbersFromLabel("Ester 8–9:19", 10)).toEqual({ startChapter: 8, startVerse: 1, endChapter: 9, endVerse: 19 });
    expect(referenceNumbersFromLabel("Levítico 3; 7:11–36", 27)).toEqual({ startChapter: 3, startVerse: 1, endChapter: 7, endVerse: 36 });
    expect(referenceNumbersFromLabel("Obadias 10–14", 1)).toEqual({ startChapter: 1, startVerse: 10, endChapter: 1, endVerse: 14 });
    expect(referenceNumbersFromLabel("Jó 1:6", 42)).toEqual({ startChapter: 1, startVerse: 6, endChapter: 1, endVerse: 6 });
    expect(parseReferenceLabel("Cântico 1–2", 8)?.bookName).toBe("Cântico");
  });

  it("corrige números que ignoram os versículos do rótulo", () => {
    const fixed = alignReferenceWithLabel({ bookId: "1-kings", label: "1 Reis 17:17–24", startChapter: 17, startVerse: 1, endChapter: 17 }, 22);
    expect(fixed).toMatchObject({ startChapter: 17, startVerse: 17, endChapter: 17, endVerse: 24 });
    const kept = { bookId: "genesis", label: "Gênesis 1:1–25", startChapter: 1, startVerse: 1, endVerse: 25 };
    expect(alignReferenceWithLabel(kept, 50)).toBe(kept);
  });

  it("resolve o id de Cântico dos Cânticos usado pela jornada", () => {
    expect(findBibleBook("song-of-songs")?.osis).toBe("Song");
    expect(findBibleBook("song")?.osis).toBe("Song");
    expect(findBibleBook("inexistente")).toBeUndefined();
  });
});
