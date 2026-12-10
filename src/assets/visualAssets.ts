import brandHorizontal from "./web/02_logotipo_horizontal.webp";
import navHome from "./web/01_Inicio.webp";
import navBible from "./web/03_Biblia.webp";
import navProfile from "./web/15_Perfil.webp";
import sceneWelcome from "./web/01_boas_vindas_noturnas.webp";
import sceneGarden from "./web/02_jardim_do_aprendizado.webp";
import sceneJourney from "./web/03_caminho_da_jornada.webp";
import sceneLibrary from "./web/04_biblioteca_do_conhecimento.webp";
import scenePurpose from "./web/05_horizonte_dos_propositos.webp";
import sceneConsistency from "./web/06_santuario_da_constancia.webp";
import scenePortal from "./web/07_portal_da_jornada.webp";
import navTracks from "./web/02_Trilhas.webp";
import navGreek from "./web/04_Grego_Biblico.webp";
import navDictionary from "./web/05_Dicionario.webp";
import navStudy from "./web/06_Estudos.webp";
import navFormation from "./web/07_Formacao_Pastoral.webp";
import navReview from "./web/09_Revisao.webp";
import navGoals from "./web/10_Metas.webp";
import navAchievements from "./web/11_Conquistas.webp";
import navLearning from "./web/12_Progresso.webp";
import navPlans from "./web/13_Plano_de_Estudos.webp";
import navFavorites from "./web/14_Favoritos.webp";
import navSettings from "./web/16_Configuracoes.webp";
import navHelp from "./web/20_Ajuda.webp";

import lumiWelcome from "./web/lumi_01_boas_vindas.webp";
import lumiCurious from "./web/lumi_03_curiosa.webp";
import lumiThoughtful from "./web/lumi_04_pensativa.webp";
import lumiAnimated from "./web/lumi_05_animada.webp";
import lumiPraying from "./web/lumi_07_orando.webp";
import lumiSurprised from "./web/lumi_08_surpresa.webp";
import lumiExplaining from "./web/lumi_09_explicando.webp";
import lumiListening from "./web/lumi_10_ouvindo.webp";
import lumiSad from "./web/lumi_11_triste.webp";
import lumiDetermined from "./web/lumi_12_determinada.webp";
import lumiIdea from "./web/lumi_13_com_uma_ideia.webp";
import lumiTechnology from "./web/lumi_14_tecnologica.webp";
import lumiAchievement from "./web/lumi_15_conquista.webp";
import lumiWelcoming from "./web/lumi_16_acolhedora.webp";
import lumiAdventurous from "./web/lumi_17_aventureira.webp";
import lumiSleepy from "./web/lumi_18_sonolenta.webp";
import lumiProud from "./web/lumi_19_orgulhosa.webp";

export const webVisualAssets = {
  identity: { horizontal: brandHorizontal },
  navigation: {
    home: navHome,
    bible: navBible,
    profile: navProfile,
    tracks: navTracks,
    greek: navGreek,
    dictionary: navDictionary,
    study: navStudy,
    formation: navFormation,
    review: navReview,
    goals: navGoals,
    achievements: navAchievements,
    learning: navLearning,
    plans: navPlans,
    favorites: navFavorites,
    settings: navSettings,
    help: navHelp
  },
  scenes: {
    welcome: sceneWelcome,
    garden: sceneGarden,
    journey: sceneJourney,
    library: sceneLibrary,
    purpose: scenePurpose,
    consistency: sceneConsistency,
    portal: scenePortal
  },
  lumi: {
    welcome: lumiWelcome,
    curious: lumiCurious,
    connectionError: lumiThoughtful,
    lessonStart: lumiAnimated,
    praying: lumiPraying,
    surprised: lumiSurprised,
    explaining: lumiExplaining,
    listening: lumiListening,
    sad: lumiSad,
    encouragement: lumiDetermined,
    idea: lumiIdea,
    loading: lumiTechnology,
    achievement: lumiAchievement,
    returning: lumiWelcoming,
    routeComplete: lumiAdventurous,
    sleepy: lumiSleepy,
    proud: lumiProud
  }
} as const;

export type LumiMoment = keyof typeof webVisualAssets.lumi;
