import type { LessonEnrichment, UnitEnrichment } from "./types";
import { ENRICHMENT_FILES } from "./enrichmentFiles.generated";

/**
 * Conteúdo enriquecido por lição e por unidade, com carga sob demanda.
 *
 * O texto enriquecido é a maior parte do código do catálogo (mais de 4 MB). Carregar tudo para abrir a trilha
 * deixava o app parado no celular. Aqui só o índice (ids por arquivo) fica sempre em memória; cada arquivo de
 * conteúdo só é carregado quando uma lição ou unidade dele é pedida. No app isso depende do `inlineRequires`
 * do Metro (os imports do arquivo gerado só rodam dentro das funções `load`); na web e nos testes tudo carrega.
 *
 * Livros novos: crie o arquivo em `enrichment/` e rode `node scripts/generate-enrichment-index.mjs`.
 */
type Loaded = { lessons: Record<string, LessonEnrichment>; units: Record<string, UnitEnrichment> };

let lessonFileById: Map<string, string> | undefined;
let unitFileById: Map<string, string> | undefined;
const loaded = new Map<string, Loaded>();

function indexes() {
  if (!lessonFileById || !unitFileById) {
    lessonFileById = new Map();
    unitFileById = new Map();
    for (const [file, { index }] of Object.entries(ENRICHMENT_FILES)) {
      for (const id of index.lessons) lessonFileById.set(id, file);
      for (const id of index.units) unitFileById.set(id, file);
    }
  }
  return { lessonFileById, unitFileById };
}

function loadFile(file: string): Loaded {
  let content = loaded.get(file);
  if (!content) {
    content = ENRICHMENT_FILES[file].load();
    loaded.set(file, content);
  }
  return content;
}

export function hasLessonEnrichment(lessonId: string): boolean {
  return indexes().lessonFileById.has(lessonId);
}

export function getLessonEnrichment(lessonId: string): LessonEnrichment | undefined {
  const file = indexes().lessonFileById.get(lessonId);
  return file ? loadFile(file).lessons[lessonId] : undefined;
}

export function getUnitEnrichment(unitId: string): UnitEnrichment | undefined {
  const file = indexes().unitFileById.get(unitId);
  return file ? loadFile(file).units[unitId] : undefined;
}

/** Tudo de uma vez (testes e ferramentas); não use no app. */
export function allLessonEnrichments(): Record<string, LessonEnrichment> {
  return Object.assign({}, ...Object.keys(ENRICHMENT_FILES).map((file) => loadFile(file).lessons));
}

export function allUnitEnrichments(): Record<string, UnitEnrichment> {
  return Object.assign({}, ...Object.keys(ENRICHMENT_FILES).map((file) => loadFile(file).units));
}

/** Arquivos já carregados (diagnóstico de desempenho). */
export function loadedEnrichmentFiles(): string[] {
  return [...loaded.keys()];
}
