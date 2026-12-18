import { forwardRef } from "react";
import { Text, View } from "react-native";
import type { ChallengeCardInfo } from "../domain/challenges";
import { CARD_GOLD, CARD_GOLD_SOFT, ShareCardFrame } from "./ShareCardFrame";

interface Props {
  width: number;
  info: ChallengeCardInfo;
  name?: string;
  dateLabel: string;
  backgroundBookId?: string;
}

/** Cartão comemorativo de um desafio concluído (ofensiva ou mês), pronto para compartilhar. */
export const ChallengeMilestoneCard = forwardRef<View, Props>(function ChallengeMilestoneCard({ width, info, name, dateLabel, backgroundBookId }, ref) {
  return (
    <ShareCardFrame ref={ref} width={width} backgroundBookId={backgroundBookId} dateLabel={dateLabel} mood={info.mood} badge={info.kind === "streak" ? "DESAFIO DE OFENSIVA CONCLUÍDO" : "DESAFIO DO MÊS CONCLUÍDO"}>
      {(u) => (
        <>
          {name ? <Text numberOfLines={1} adjustsFontSizeToFit style={{ maxWidth: "92%", color: "#ffffff", fontSize: u(28), fontWeight: "900", textShadowColor: "rgba(0,0,0,0.5)", textShadowRadius: u(8) }}>{name}</Text> : null}
          <Text style={{ color: "#d4e1ee", fontSize: u(13), fontWeight: "800", letterSpacing: u(3), marginTop: u(2) }}>{name ? "CONCLUIU" : "CONCLUÍ"}</Text>
          <Text style={{ color: CARD_GOLD_SOFT, fontSize: u(120), lineHeight: u(128), fontWeight: "900", marginTop: u(2), textShadowColor: "rgba(0,0,0,0.6)", textShadowRadius: u(14) }}>{info.days}</Text>
          <Text style={{ color: "#ffffff", fontSize: u(24), fontWeight: "900", textAlign: "center" }}>{info.unit}</Text>
          <Text numberOfLines={2} style={{ maxWidth: "92%", textAlign: "center", color: CARD_GOLD, fontSize: u(17), fontWeight: "900", marginTop: u(10) }}>{info.title}</Text>
          <View style={{ marginTop: u(18), flexDirection: "row", gap: u(10) }}>
            <View style={{ alignItems: "center", paddingVertical: u(8), paddingHorizontal: u(16), borderRadius: u(14), backgroundColor: "rgba(11,26,44,0.72)", borderWidth: 1, borderColor: "rgba(242,184,75,0.5)" }}>
              <Text style={{ color: "#ffffff", fontSize: u(19), fontWeight: "900" }}>◆ {info.reward}</Text>
              <Text style={{ color: "#b9cbe0", fontSize: u(11), fontWeight: "700" }}>moedas Lumi</Text>
            </View>
            {info.trophy ? (
              <View style={{ alignItems: "center", paddingVertical: u(8), paddingHorizontal: u(16), borderRadius: u(14), backgroundColor: "rgba(11,26,44,0.72)", borderWidth: 1, borderColor: "rgba(242,184,75,0.5)" }}>
                <Text style={{ color: "#ffffff", fontSize: u(19), fontWeight: "900" }}>🏆</Text>
                <Text style={{ color: "#b9cbe0", fontSize: u(11), fontWeight: "700" }}>troféu no perfil</Text>
              </View>
            ) : null}
          </View>
        </>
      )}
    </ShareCardFrame>
  );
});
