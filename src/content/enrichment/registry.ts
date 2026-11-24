import type { LessonEnrichment, UnitEnrichment } from "./types";
import { genesisLessons1, genesisUnits1 } from "./genesis1";
import { ruthLessons, ruthUnits } from "./ruth";

/** Conteúdo enriquecido por lição e por unidade. Livros novos entram aqui. */
export const lessonEnrichments: Readonly<Record<string, LessonEnrichment>> = { ...ruthLessons, ...genesisLessons1 };
export const unitEnrichments: Readonly<Record<string, UnitEnrichment>> = { ...ruthUnits, ...genesisUnits1 };
