/**
 * Embaralhamento determinístico das alternativas na hora de exibir.
 *
 * O conteúdo continua guardando as alternativas na ordem original (e com os
 * mesmos ids); só a ordem de exibição muda. Como a verificação da resposta,
 * o feedback por alternativa, a revisão e a análise usam o id da alternativa,
 * nada disso depende da posição na tela.
 *
 * A semente vem do id da questão, então a ordem é estável ao voltar à tela.
 */

/** Hash de string de 32 bits (FNV-1a com mistura final). */
export function hashString(value: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x85ebca6b);
  hash ^= hash >>> 13;
  hash = Math.imul(hash, 0xc2b2ae35);
  hash ^= hash >>> 16;
  return hash >>> 0;
}

/** PRNG mulberry32: devolve números em [0, 1). */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Embaralha uma cópia da lista (Fisher–Yates) com a semente indicada. */
export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  const result = [...items];
  const random = mulberry32(hashString(seed));
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

const POSITIONAL_OPTION =
  /^(?:todas|nenhuma)\s+(?:as|das)\s+(?:anteriores|alternativas(?:\s+anteriores)?|op[çc][õo]es(?:\s+anteriores)?|acima)\.?$|^(?:todas|nenhuma)\s+(?:acima|anteriores)\.?$|^(?:as\s+)?(?:alternativas\s+)?[a-e](?:\s*,\s*[a-e])*\s+e\s+[a-e]\.?$/i;

/**
 * Alternativas que dependem da posição ("Todas as anteriores", "A e B") não
 * podem ser embaralhadas: ficam no fim, na ordem original.
 */
export function isPositionalOption(text: string): boolean {
  return POSITIONAL_OPTION.test(text.trim());
}

/**
 * Ordem de exibição das alternativas de uma questão. Devolve os mesmos objetos
 * (mesmo id e texto), apenas reordenados.
 */
export function displayOrderForOptions<T extends { id: string; text: string }>(
  questionId: string,
  options: readonly T[]
): T[] {
  const movable = options.filter((option) => !isPositionalOption(option.text));
  const pinned = options.filter((option) => isPositionalOption(option.text));
  return [...seededShuffle(movable, "options:" + questionId), ...pinned];
}
