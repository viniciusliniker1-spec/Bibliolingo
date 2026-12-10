import { orderedActivityIds } from "../../src/content/catalog";
import { isJourneyActivityUnlocked } from "../../src/domain/unlocks";
import type { MobileProgress } from "../types/progress";

/**
 * Uma atividade pode ser aberta (inclusive por link direto
 * bibliolingo://lesson/<id>) se já foi concluída, se é a sessão em andamento
 * ou se todas as anteriores da trilha foram concluídas.
 */
export function canOpenActivity(activityId: string, progress: MobileProgress): boolean {
  if (progress.activeLesson?.activityId === activityId) return true;
  if (progress.completedLessonIds.includes(activityId) || progress.completedCheckpointIds.includes(activityId)) return true;
  return isJourneyActivityUnlocked(
    activityId,
    orderedActivityIds,
    progress.completedLessonIds,
    progress.completedCheckpointIds
  );
}
