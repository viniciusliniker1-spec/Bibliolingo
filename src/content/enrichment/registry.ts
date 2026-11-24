import type { LessonEnrichment, UnitEnrichment } from "./types";
import { genesisLessons1, genesisUnits1 } from "./genesis1";
import { genesisLessons2, genesisUnits2 } from "./genesis2";
import { wave1aLessons, wave1aUnits } from "./wave1a";
import { wave1bLessons, wave1bUnits } from "./wave1b";
import { wave1cLessons, wave1cUnits } from "./wave1c";
import { wave2aLessons, wave2aUnits } from "./wave2a";
import { wave2bLessons, wave2bUnits } from "./wave2b";
import { wave2cLessons, wave2cUnits } from "./wave2c";
import { wave2dLessons, wave2dUnits } from "./wave2d";
import { wave2eLessons, wave2eUnits } from "./wave2e";
import { ruthLessons, ruthUnits } from "./ruth";

/** Conteúdo enriquecido por lição e por unidade. Livros novos entram aqui. */
export const lessonEnrichments: Readonly<Record<string, LessonEnrichment>> = { ...ruthLessons, ...genesisLessons1, ...genesisLessons2, ...wave1aLessons, ...wave1bLessons, ...wave1cLessons, ...wave2aLessons, ...wave2bLessons, ...wave2cLessons, ...wave2dLessons, ...wave2eLessons };
export const unitEnrichments: Readonly<Record<string, UnitEnrichment>> = { ...ruthUnits, ...genesisUnits1, ...genesisUnits2, ...wave1aUnits, ...wave1bUnits, ...wave1cUnits, ...wave2aUnits, ...wave2bUnits, ...wave2cUnits, ...wave2dUnits, ...wave2eUnits };
