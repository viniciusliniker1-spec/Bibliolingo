/**
 * Leitura dos rótulos de referência bíblica usados no conteúdo
 * ("1 Reis 17:17–24", "Jó 38–41", "2 Reis 2:1–3:27", "Levítico 3; 7:11–36",
 * "Obadias 10–14") para que os números da referência sigam o que o rótulo diz.
 */

export interface ParsedReferenceLabel {
  /** Nome do livro como aparece no rótulo ("1 Reis", "Cântico"). */
  bookName: string;
  startChapter: number;
  /** Ausente quando o rótulo começa no início do capítulo ("Jó 38–41"). */
  startVerse?: number;
  endChapter: number;
  /** Ausente quando o rótulo vai até o fim do capítulo final. */
  endVerse?: number;
}

interface SegmentRange {
  startChapter: number;
  startVerse?: number;
  endChapter: number;
  endVerse?: number;
}

const DASH = "[–—-]";
const SEGMENT = new RegExp(
  "^(\\d+)(?::(\\d+))?(?:\\s*" + DASH + "\\s*(\\d+)(?::(\\d+))?)?$"
);

function parseSegment(segment: string, singleChapterBook: boolean): SegmentRange | undefined {
  const match = segment.trim().match(SEGMENT);
  if (!match) return undefined;
  const first = Number(match[1]);
  const firstVerse = match[2] === undefined ? undefined : Number(match[2]);
  const second = match[3] === undefined ? undefined : Number(match[3]);
  const secondVerse = match[4] === undefined ? undefined : Number(match[4]);

  if (firstVerse === undefined) {
    // Livros de um só capítulo: "Obadias 10–14" e "Judas 3" falam de versículos.
    if (singleChapterBook && secondVerse === undefined && (second !== undefined || first !== 1)) {
      return { startChapter: 1, startVerse: first, endChapter: 1, endVerse: second ?? first };
    }
    if (second === undefined) return { startChapter: first, endChapter: first };
    // "Ester 8–9:19" ou "Jó 38–41".
    return { startChapter: first, endChapter: second, endVerse: secondVerse };
  }
  if (second === undefined) {
    return { startChapter: first, startVerse: firstVerse, endChapter: first, endVerse: firstVerse };
  }
  if (secondVerse === undefined) {
    // "1 Reis 17:17–24": o segundo número é versículo do mesmo capítulo.
    return { startChapter: first, startVerse: firstVerse, endChapter: first, endVerse: second };
  }
  return { startChapter: first, startVerse: firstVerse, endChapter: second, endVerse: secondVerse };
}

/**
 * Interpreta um rótulo. `chapterCount` é o número de capítulos do livro;
 * com 1 capítulo, números sem ":" são versículos.
 */
export function parseReferenceLabel(label: string, chapterCount?: number): ParsedReferenceLabel | undefined {
  const match = label.trim().match(/^((?:[1-3]\s+)?[^\d;:]+?)\s+(\d.*)$/u);
  if (!match) return undefined;
  const bookName = match[1].trim();
  const segments = match[2].split(";").map((segment) => segment.trim()).filter(Boolean);
  if (!segments.length) return undefined;
  const singleChapterBook = chapterCount === 1;
  const ranges = segments.map((segment) => parseSegment(segment, singleChapterBook));
  if (ranges.some((range) => !range)) return undefined;
  const first = ranges[0] as SegmentRange;
  const last = ranges[ranges.length - 1] as SegmentRange;
  return {
    bookName,
    startChapter: first.startChapter,
    startVerse: first.startVerse,
    endChapter: last.endChapter,
    endVerse: last.endVerse
  };
}

/**
 * Números para uma BibleReference a partir do rótulo, sempre com endChapter
 * preenchido (assim uma referência de capítulo nunca vira "um versículo só").
 */
export function referenceNumbersFromLabel(label: string, chapterCount?: number) {
  const parsed = parseReferenceLabel(label, chapterCount);
  if (!parsed) return undefined;
  return {
    startChapter: parsed.startChapter,
    startVerse: parsed.startVerse ?? 1,
    endChapter: parsed.endChapter,
    endVerse: parsed.endVerse
  };
}

/** Normaliza nomes de livro para comparação ("Cânticos" → "canticos"). */
export function normalizeBookName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLocaleLowerCase("pt-BR")
    .replace(/[.ªº]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

interface ReferenceNumbers {
  bookId: string;
  label: string;
  startChapter: number;
  startVerse?: number;
  endChapter?: number;
  endVerse?: number;
}

/**
 * Faixa efetiva de uma referência, na mesma convenção do leitor: sem
 * endChapter e com startVerse, sem endVerse, é um versículo só. `Infinity`
 * marca "até o fim do capítulo".
 */
export function effectiveRange(reference: Omit<ReferenceNumbers, "bookId" | "label">) {
  const endChapter = reference.endChapter ?? reference.startChapter;
  const endVerse =
    reference.endVerse ??
    (reference.startVerse !== undefined && reference.endChapter === undefined
      ? reference.startVerse
      : Number.POSITIVE_INFINITY);
  return {
    startChapter: reference.startChapter,
    startVerse: reference.startVerse ?? 1,
    endChapter,
    endVerse
  };
}

/**
 * Se os números de uma referência não abrem o trecho que o rótulo mostra
 * (ex.: "1 Reis 17:17–24" com [17, 1, 17]), devolve a referência com os
 * números do rótulo. Caso contrário devolve a mesma referência.
 */
export function alignReferenceWithLabel<T extends ReferenceNumbers>(reference: T, chapterCount?: number): T {
  const fromLabel = referenceNumbersFromLabel(reference.label, chapterCount);
  if (!fromLabel) return reference;
  const current = effectiveRange(reference);
  const expected = effectiveRange(fromLabel);
  if (
    current.startChapter === expected.startChapter &&
    current.startVerse === expected.startVerse &&
    current.endChapter === expected.endChapter &&
    (current.endVerse === expected.endVerse || expected.endVerse === Number.POSITIVE_INFINITY)
  ) {
    return reference;
  }
  return {
    ...reference,
    startChapter: fromLabel.startChapter,
    startVerse: fromLabel.startVerse,
    endChapter: fromLabel.endChapter,
    endVerse: fromLabel.endVerse
  };
}
