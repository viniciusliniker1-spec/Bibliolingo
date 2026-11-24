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
import { wave3aLessons, wave3aUnits } from "./wave3a";
import { wave3bLessons, wave3bUnits } from "./wave3b";
import { wave3cLessons, wave3cUnits } from "./wave3c";
import { wave3dLessons, wave3dUnits } from "./wave3d";
import { wave3eLessons, wave3eUnits } from "./wave3e";
import { wave3fLessons, wave3fUnits } from "./wave3f";
import { wave3gLessons, wave3gUnits } from "./wave3g";
import { wave3hLessons, wave3hUnits } from "./wave3h";
import { wave3iLessons, wave3iUnits } from "./wave3i";
import { wave3jLessons, wave3jUnits } from "./wave3j";
import { ruthLessons, ruthUnits } from "./ruth";

/** Conteúdo enriquecido por lição e por unidade. Livros novos entram aqui. */
export const lessonEnrichments: Readonly<Record<string, LessonEnrichment>> = { ...ruthLessons, ...genesisLessons1, ...genesisLessons2, ...wave1aLessons, ...wave1bLessons, ...wave1cLessons, ...wave2aLessons, ...wave2bLessons, ...wave2cLessons, ...wave2dLessons, ...wave2eLessons, ...wave3aLessons, ...wave3bLessons, ...wave3cLessons, ...wave3dLessons, ...wave3eLessons, ...wave3fLessons, ...wave3gLessons, ...wave3hLessons, ...wave3iLessons, ...wave3jLessons };
export const unitEnrichments: Readonly<Record<string, UnitEnrichment>> = { ...ruthUnits, ...genesisUnits1, ...genesisUnits2, ...wave1aUnits, ...wave1bUnits, ...wave1cUnits, ...wave2aUnits, ...wave2bUnits, ...wave2cUnits, ...wave2dUnits, ...wave2eUnits, ...wave3aUnits, ...wave3bUnits, ...wave3cUnits, ...wave3dUnits, ...wave3eUnits, ...wave3fUnits, ...wave3gUnits, ...wave3hUnits, ...wave3iUnits, ...wave3jUnits };
