import a02 from "./web/02_10_licoes.webp";
import a03 from "./web/03_7_dias_seguidos.webp";
import a04 from "./web/04_30_dias_seguidos.webp";
import a05 from "./web/05_50_dias_seguidos.webp";
import a06 from "./web/06_25_licoes.webp";
import a07 from "./web/07_1_livro.webp";
import a08 from "./web/08_5_livros.webp";
import a09 from "./web/09_formacao_pastoral.webp";
import a10 from "./web/10_rota_grego.webp";
import a11 from "./web/11_50_acertos_seguidos.webp";
import a12 from "./web/12_100_acertos_seguidos.webp";
import a14 from "./web/14_10_capitulos.webp";
import a15 from "./web/15_licao_servico.webp";
import a16 from "./web/16_licao_missoes.webp";
import a17 from "./web/17_licao_oracao.webp";
import a18 from "./web/18_20_perguntas_tutor.webp";
import a19 from "./web/19_50_perguntas_tutor.webp";
import a20 from "./web/20_50_licoes.webp";
import a21 from "./web/21_200_licoes.webp";
import a22 from "./web/22_100_dias_seguidos.webp";
import a23 from "./web/23_500_licoes.webp";
import a24 from "./web/24_todos_nt.webp";
import a25 from "./web/25_todos_at.webp";
import a26 from "./web/26_toda_biblia.webp";
import a27 from "./web/27_todas_rotas.webp";
import a28 from "./web/28_nivel_maximo.webp";
import a29 from "./web/29_100_porcento_rota.webp";
import a30 from "./web/30_100_porcento_app.webp";
import type { ApprovedAchievementId } from "../domain/achievements";

/** 01 and 13 intentionally use the neutral fallback until transparent exports are supplied. */
export const webAchievementAssets: Partial<Record<ApprovedAchievementId,string>> = {
  "02":a02,"03":a03,"04":a04,"05":a05,"06":a06,"07":a07,"08":a08,"09":a09,"10":a10,
  "11":a11,"12":a12,"14":a14,"15":a15,"16":a16,"17":a17,"18":a18,"19":a19,"20":a20,
  "21":a21,"22":a22,"23":a23,"24":a24,"25":a25,"26":a26,"27":a27,"28":a28,"29":a29,"30":a30
};
