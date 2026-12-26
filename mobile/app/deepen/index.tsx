import { useMemo } from "react";
import { deepenActivityIds, deepenGenesisUnit } from "../../../src/content/deepen/catalog";
import { ActivityHub, HubScreen, hubProgress } from "../../components/ActivityHub";
import { usePalette } from "../../providers/ThemeProvider";
import { tintFor } from "../../theme/tokens";
import { useMobileProgress } from "../../providers/MobileProgressProvider";

export default function DeepenHubScreen() {
  const palette = usePalette();
  const tint = tintFor(palette, "#c9a7ff");
  const { progress } = useMobileProgress();
  const groups = useMemo(() => [{
    id: deepenGenesisUnit.id, title: deepenGenesisUnit.title, subtitle: deepenGenesisUnit.subtitle,
    activities: [
      ...deepenGenesisUnit.lessons.map((lesson) => ({ id: lesson.id, title: lesson.title, subtitle: `${lesson.estimatedMinutes} min` })),
      { id: deepenGenesisUnit.checkpoint.id, title: deepenGenesisUnit.checkpoint.title, subtitle: "Checkpoint avançado", checkpoint: true }
    ]
  }], []);
  const completed = useMemo(() => new Set([...progress.completedLessonIds, ...progress.completedCheckpointIds]), [progress.completedLessonIds, progress.completedCheckpointIds]);
  return (
    <HubScreen eyebrow="ESTUDO AVANÇADO" title="Aprofundar" icon="study" tint={tint} progress={hubProgress(groups, completed)}
      subtitle="Exegese progressiva, fontes rastreáveis, limites interpretativos e aplicação responsável.">
      <ActivityHub kind="deepen" groups={groups} orderedIds={deepenActivityIds} tint={tint} />
    </HubScreen>
  );
}
