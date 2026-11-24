import type { LessonEnrichment, UnitEnrichment } from "./types";
import { ruthLessons, ruthUnits } from "./ruth";

/** Conteúdo enriquecido por lição e por unidade. Livros novos entram aqui. */
export const lessonEnrichments: Readonly<Record<string, LessonEnrichment>> = { ...ruthLessons };
export const unitEnrichments: Readonly<Record<string, UnitEnrichment>> = { ...ruthUnits };
