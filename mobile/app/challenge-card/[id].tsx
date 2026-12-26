import { useEffect } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ChallengeMilestoneCard } from "../../components/ChallengeMilestoneCard";
import { LessonConfetti } from "../../components/LessonConfetti";
import { ShareScreen } from "../../components/ShareScreen";
import { challengeCaption, challengeCardInfo } from "../../domain/challenges";
import { useFeedbackEffects } from "../../hooks/useFeedbackEffects";
import { useMobileAuth } from "../../providers/MobileAuthProvider";
import { useMobileProgress } from "../../providers/MobileProgressProvider";

/** Cartão comemorativo de um desafio concluído (ofensiva ou mês), para guardar e compartilhar. */
export default function ChallengeCardScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const info = challengeCardInfo(String(id ?? ""));
  const router = useRouter();
  const auth = useMobileAuth();
  const { progress } = useMobileProgress();
  const playFeedback = useFeedbackEffects(progress.settings);
  const name = ((auth.session?.user.user_metadata?.display_name as string | undefined) ?? progress.profile.name ?? "").trim() || undefined;

  useEffect(() => {
    if (info) playFeedback("checkpoint");
  }, [info?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!info) {
    router.replace("/challenges");
    return null;
  }
  const dateLabel = new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: "numeric" });
  return (
    <ShareScreen
      title={info.kind === "streak" ? "Desafio concluído!" : "Desafio do mês concluído!"}
      subtitle={info.kind === "streak" ? `${info.days} dias seguidos com a Palavra. Compartilhe essa conquista com quem caminha com você.` : `${info.title}: ${info.days} dias de estudo neste mês. Compartilhe com quem caminha com você.`}
      caption={challengeCaption(info, name)}
      filename={`bibliolingo-${info.id}`}
      cardLabel={`Cartão de desafio concluído: ${info.title}`}
      renderCard={(width, ref) => <ChallengeMilestoneCard ref={ref} width={width} info={info} name={name} dateLabel={dateLabel} />}
      onClose={() => router.replace("/challenges")}
      closeLabel="Continuar"
      overlay={<LessonConfetti active />}
    />
  );
}
