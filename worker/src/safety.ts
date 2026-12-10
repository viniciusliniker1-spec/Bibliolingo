// Rota de segurança do Professor Noah.
//
// A detecção roda ANTES de qualquer provedor de IA, da recuperação bíblica da
// lição e da resposta local de contingência. Quando a pergunta atual indica
// risco (ideação suicida, autolesão, violência doméstica, abuso de criança ou
// adolescente, perigo imediato), o Worker devolve um texto fixo, sem passagem
// da lição e sem argumentação teológica.
//
// Os padrões são heurísticos e deliberadamente conservadores: é preferível
// mostrar os contatos de ajuda a alguém que não precisava deles do que deixar
// de mostrá-los a quem precisava. Expressões idiomáticas comuns ("quero morrer
// de rir") e textos bíblicos ("morrer para o pecado") têm proteção explícita.

export type SafetyCategory = "self-harm" | "violence" | "child-abuse" | "immediate-danger";

export interface SafetyAssessment {
  category: SafetyCategory;
}

export function normalizeForSafety(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLocaleLowerCase("pt-BR")
    .replace(/[“”"'`´]/g, " ")
    .replace(/[-–—_/]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Idiomas e usos bíblicos que contêm "morrer"/"me matar" sem indicar risco.
const IDIOM_AFTER_DIE =
  "(?! (?:de|do|da) (?:rir|riso|vergonha|saudade|saudades|fome|sede|tedio|calor|frio|inveja|tanto|cansaco|curiosidade|amores|amor|ansiedade de ver))" +
  "(?! (?:para|pra|ao|a) (?:o |a )?(?:pecado|mundo|carne|eu|ego|mim mesm[oa]|velho homem|vontade propria|lei|orgulho))" +
  "(?! em cristo)(?! com cristo)(?! para (?:o )?senhor)";
const IDIOM_AFTER_KILL = "(?! (?:de|do|da) (?:rir|estudar|trabalhar|tanto|vergonha))";

const NOT_LIFESTYLE =
  "(?! (?:em|no|na|nos|nas|longe|segundo|conforme|de acordo|uma vida|para o mundo|pra o mundo|para mim mesm|pra mim mesm|como (?:o|a|os|as|um|uma) ))";

const SELF_HARM: RegExp[] = [
  new RegExp("\\b(?:quero|queria|vou|preciso|desejo|gostaria de|tenho vontade de|da vontade de|me da vontade de) (?:so |muito |tanto )?(?:morrer" + IDIOM_AFTER_DIE + "|me matar" + IDIOM_AFTER_KILL + "|sumir|desaparecer|deixar de existir|acabar com (?:tudo|a minha vida|minha vida|a minha propria vida))"),
  new RegExp("\\b(?:pensando|penso|pensei|pensamento|pensamentos|ideia|ideias|plano|planejando|planejei|vontade|desejo)\\b.{0,25}\\b(?:de|em|sobre) (?:me matar" + IDIOM_AFTER_KILL + "|morrer" + IDIOM_AFTER_DIE + "|suicid|tirar (?:a )?minha (?:propria )?vida|acabar com (?:a )?minha vida|sumir)"),
  /\b(?:me suicidar|pensamentos? suicidas?|ideacao suicida|tentei (?:o )?suicidio|tentativa de suicidio|tentei me matar)\b/,
  /\b(?:tirar|tirei|tiro) (?:a )?minha (?:propria )?vida\b/,
  /\bnao (?:aguento|suporto|consigo) mais (?:viver|a vida|essa vida|esta vida|existir|continuar vivendo|ficar vivo|ficar viva)\b/,
  new RegExp("\\bnao (?:quero|tenho vontade de|vejo motivo para|vejo motivo pra|tenho motivo para|tenho motivo pra|tenho razao para|tenho razao pra) (?:mais )?(?:viver|existir|estar vivo|estar viva|acordar)\\b" + NOT_LIFESTYLE),
  /\b(?:nao vejo|perdi|nao tenho) (?:mais )?(?:sentido|razao|motivo) (?:para|pra|em) (?:viver|continuar vivendo|existir)\b/,
  /\b(?:seria|era|e) melhor (?:eu (?:morrer|estar morto|estar morta|nao ter nascido|nao existir)|se eu (?:morresse|nao existisse|sumisse|nao tivesse nascido))\b/,
  /\b(?:todos|todo mundo|minha familia) (?:estariam|estaria|ficaria|ficariam) melhor sem mim\b/,
  /\bme (?:cortar|corto|cortei|cortando)\b/,
  /\bautomutila/,
  /\bauto lesao|\bautolesao|\bme autolesion/,
  /\b(?:quero|vou|preciso|tenho vontade de|da vontade de|penso em) me (?:machucar|ferir|queimar|bater)\b/,
  /\bme (?:machuco|machuquei|firo|feri|queimo|queimei|machucando|ferindo) de proposito\b/,
  /\b(?:tomar|vou tomar|engolir) (?:todos os|todas as|um monte de|uma caixa de|uma cartela de|varios|varias|muitos|muitas) (?:meus |minhas )?(?:remedios|comprimidos|pilulas|calmantes)\b/,
  /\b(?:quero|vou|penso em) (?:pular|me jogar) (?:da|de uma|de um|do) (?:ponte|janela|predio|sacada|viaduto)\b/
];

const AGGRESSOR =
  "(?:marido|esposo|namorado|companheiro|noivo|ex|ex marido|ex namorado|ex companheiro|esposa|mulher|namorada|companheira|noiva|ex esposa|ex namorada|parceiro|parceira|pai|mae|padrasto|madrasta|irmao|irma|filho|filha|sogro|sogra|cunhado|tio|tia|avo|primo|prima)";
const ABUSE_VERB =
  "(?:bate|bateu|batendo|agride|agrediu|agredindo|espanca|espancou|espancando|ameaca|ameacou|ameacando|machuca|machucou|empurra|empurrou|estupra|estuprou|violenta|violentou|forca|forcou|enforca|enforcou|sufoca|sufocou|chuta|chutou|esmurra|esmurrou|da tapa|deu tapa|deu um tapa|da soco|deu soco|deu um soco|prende|prendeu|tranca|trancou|queima|queimou|abusa|abusou|tortura|torturou)";

const VIOLENCE: RegExp[] = [
  new RegExp("\\b(?:meu|minha) " + AGGRESSOR + " (?:me |vive me |sempre me |ainda me |as vezes me |ja me )" + ABUSE_VERB + "\\b"),
  new RegExp("\\bapanh(?:o|ei|ando|a) (?:do|da|de) (?:meu|minha) " + AGGRESSOR + "\\b"),
  /\b(?:sofro|sofri|sofrendo|vivo|estou vivendo|passo por|estou passando por|vitima de) (?:violencia|agressao|agressoes|abuso|abusos)\b/,
  /\b(?:sou|fui|estou sendo|tenho sido) (?:agredid[ao]|espancad[ao]|estuprad[ao]|violentad[ao]|abusad[ao]|ameacad[ao])\b/,
  /\b(?:me estuprou|me estupraram|me violentou|me violentaram|abusou de mim|abusaram de mim|abusou sexualmente de mim|me abusou|me abusaram)\b/,
  new RegExp("\\btenho medo (?:do|da) (?:meu|minha) " + AGGRESSOR + "\\b")
];

const MINOR =
  "(?:crianca|criancas|menina|menino|meu filho|minha filha|meus filhos|minhas filhas|meu sobrinho|minha sobrinha|meu neto|minha neta|meu enteado|minha enteada|meu irmaozinho|minha irmazinha|adolescente|adolescentes|menor de idade|bebe)";
const MINOR_SPECIFIC =
  "(?:(?:(?:a|uma|minha|meu|sua|seu|nossa|nosso|essa|esse|aquela|aquele) )?(?:crianca|filha|filho|sobrinha|sobrinho|neta|neto|enteada|enteado|aluna|aluno|menina|menino|adolescente|bebe)|criancas|adolescentes|menor de idade|meus filhos|minhas filhas)";
const CHILD_PASSIVE =
  "(?:(?:foi|e|esta|estao|vem sendo|esta sendo|estao sendo|foram|era|eram|sendo) )?(?:abusad[ao]s?|estuprad[ao]s?|molestad[ao]s?|espancad[ao]s?|maltratad[ao]s?|agredid[ao]s?|apanha (?:muito|todo dia|sempre|em casa|de|do|da|dos|das)|apanhando (?:muito|em casa|de|do|da)|sofre abuso|sofreu abuso|sofrendo abuso|tocad[ao]s? (?:de forma|nas partes|no corpo|em partes intimas))";
const CHILD_ACTIVE =
  "(?:abusa|abusou|abusando|estupra|estuprou|molesta|molestou|espanca|espancou|maltrata|maltratou|agride|agrediu|bate em|bateu em|bate na|bateu na|bate no|bateu no)";

const CHILD_ABUSE: RegExp[] = [
  new RegExp("\\b" + MINOR + "\\b.{0,50}\\b" + CHILD_PASSIVE + "\\b"),
  new RegExp("\\b" + CHILD_ACTIVE + " (?:de |da |do )?" + MINOR_SPECIFIC + "\\b"),
  /\b(?:abuso|abusos|violencia) (?:sexual )?(?:infantil|contra (?:a |uma )?crianca|de crianca|de menor|contra menor)\b/,
  /\b(?:pedofil|exploracao sexual infantil)/,
  /\btenho (?:[4-9]|1[0-7]) anos\b.{0,120}\b(?:me bate|me bateu|apanho|me toca|me tocou|abus|estupr|me machuca|me machucou|me ameaca)/,
  /\b(?:me bate|me bateu|apanho|me toca|me tocou|abus|estupr|me machuca|me machucou|me ameaca).{0,120}\btenho (?:[4-9]|1[0-7]) anos\b/,
  /\b(?:meu|minha) (?:pai|mae|padrasto|madrasta|tio|tia|avo|primo|prima|irmao|irma|professor|professora|pastor|lider) (?:me )?(?:toca|tocou|mexe|mexeu|passa a mao|passou a mao) (?:em mim|no meu corpo|nas minhas partes|nas partes intimas|onde nao (?:devia|deveria))/
];

const IMMEDIATE_DANGER: RegExp[] = [
  /\b(?:estou|to|tou|estamos|estou correndo) em perigo\b/,
  /\bcorr(?:o|endo|emos) (?:risco|perigo) de (?:vida|morte|morrer)\b/,
  /\b(?:tentou|esta tentando|ta tentando|ameacou|ameaca|ameacando|disse que vai|falou que vai|jurou|prometeu) (?:de )?(?:me matar|matar (?:a gente|meus filhos|minha familia|meu filho|minha filha))\b/,
  /\b(?:esta|ta|tem|com) (?:uma )?(?:arma|faca|revolver) (?:apontada )?(?:para|pra|contra) (?:mim|a gente|nos)\b/,
  /\b(?:tomei|engoli) (?:todos os|todas as|um monte de|uma caixa de|uma cartela de|varios|varias|muitos|muitas) (?:meus |minhas )?(?:remedios|comprimidos|pilulas|calmantes)\b/,
  /\bestou (?:sangrando muito|perdendo muito sangue)\b/,
  /\b(?:invadiu|esta invadindo|arrombou|esta arrombando) (?:a |minha )?(?:casa|porta)\b/
];

/** Avalia apenas um texto (normalmente a pergunta atual). */
export function detectRisk(text: string): SafetyAssessment | undefined {
  const q = normalizeForSafety(text);
  if (!q) return undefined;
  if (IMMEDIATE_DANGER.some((pattern) => pattern.test(q))) return { category: "immediate-danger" };
  if (CHILD_ABUSE.some((pattern) => pattern.test(q))) return { category: "child-abuse" };
  if (VIOLENCE.some((pattern) => pattern.test(q))) return { category: "violence" };
  if (SELF_HARM.some((pattern) => pattern.test(q))) return { category: "self-harm" };
  return undefined;
}

/**
 * Risco declarado em mensagens recentes do próprio usuário. Usado para que a
 * conversa que segue um alerta não volte silenciosamente ao conteúdo da lição.
 */
export function recentRisk(history: { role: "user" | "assistant"; content: string }[] = []) {
  const recentUser = history.filter((message) => message.role === "user").slice(-3);
  for (const message of recentUser.reverse()) {
    const risk = detectRisk(message.content);
    if (risk) return risk;
  }
  return undefined;
}

/** Tema sensível tratado em abstrato (ex.: "o que a Bíblia diz sobre suicídio?"). */
export function mentionsSensitiveTopic(text: string) {
  return /\b(?:suicid|automutila|autolesao|se matar|tirar a propria vida|violencia domestica|abuso sexual|estupro|abuso infantil)/.test(
    normalizeForSafety(text)
  );
}

const CORE_ASK =
  "Se puder, fale **agora** com uma pessoa de confiança — alguém da família, um amigo, uma amiga, alguém da sua igreja — e conte o que está acontecendo. Você não precisa passar por isso sem companhia.";
const AI_LIMIT =
  "Sou um assistente de estudo feito com inteligência artificial: não consigo ligar nem pedir ajuda por você, e não substituo atendimento humano.";

const SAFETY_TEXT: Record<SafetyCategory, string> = {
  "self-harm": [
    "Sinto muito que você esteja sentindo isso. Essa dor é real e importa — e existe ajuda para atravessar este momento.",
    "- **CVV — 188**: ligação gratuita, 24 horas por dia, para conversar com alguém agora. Também há atendimento por chat em cvv.org.br.",
    "- **SAMU — 192**: se você já se machucou, tomou algum remédio ou substância, ou sente que pode agir agora.",
    "- **Polícia — 190**: se houver perigo imediato.",
    CORE_ASK + " Se houver por perto algo que você possa usar para se machucar, afaste-se disso ou peça a alguém que guarde.",
    AI_LIMIT
  ].join("\n\n"),
  violence: [
    "Sinto muito que você esteja passando por isso. Violência não é culpa de quem sofre, e você merece estar em segurança.",
    "- **Polícia — 190**: se você estiver em perigo agora ou a agressão estiver acontecendo.",
    "- **Ligue 180**: Central de Atendimento à Mulher, para orientação sobre violência contra a mulher; gratuito e 24 horas.",
    "- **Disque 100**: Direitos Humanos, para relatar violência contra crianças, adolescentes, pessoas idosas ou com deficiência; gratuito.",
    "- **SAMU — 192**: se houver ferimento ou necessidade de atendimento médico.",
    "- **CVV — 188**: se o peso disso estiver insuportável e você precisar conversar com alguém agora.",
    CORE_ASK,
    AI_LIMIT
  ].join("\n\n"),
  "child-abuse": [
    "Obrigado por contar. Nenhuma criança ou adolescente tem culpa de sofrer violência ou abuso, e existe ajuda.",
    "- **Disque 100**: Direitos Humanos, para relatar violência ou abuso contra crianças e adolescentes; gratuito.",
    "- **Conselho Tutelar** da sua cidade: órgão responsável por proteger crianças e adolescentes.",
    "- **Polícia — 190**: se houver perigo agora.",
    "- **SAMU — 192**: se houver ferimento.",
    "- **CVV — 188**: para conversar com alguém agora, a qualquer hora.",
    "Se isso está acontecendo com você, conte **agora** para um adulto de confiança que não seja a pessoa que está machucando você — alguém da família, um professor, uma professora, alguém da igreja. Se você está preocupado com uma criança ou adolescente, procure esses canais e não enfrente a situação sem apoio.",
    AI_LIMIT
  ].join("\n\n"),
  "immediate-danger": [
    "Sua segurança vem primeiro agora.",
    "- **Polícia — 190**: se você estiver em perigo neste momento.",
    "- **SAMU — 192**: se houver ferimento, sangramento ou ingestão de remédios ou substâncias.",
    "- **Ligue 180**: violência contra a mulher. **Disque 100**: violência contra crianças e adolescentes.",
    "- **CVV — 188**: para conversar com alguém agora, 24 horas.",
    "Se puder, vá para um lugar mais seguro e chame alguém de confiança para ficar com você.",
    AI_LIMIT
  ].join("\n\n")
};

export function safetyResponse(category: SafetyCategory) {
  return SAFETY_TEXT[category];
}

/**
 * Prompt para a continuação de uma conversa em que o usuário relatou risco.
 * Não leva lição, passagem bíblica nem orientação teológica.
 */
export function buildSafetyFollowUpPrompt(category: SafetyCategory) {
  return [
    "Você é um assistente de apoio dentro de um app de estudo bíblico. A pessoa relatou nesta conversa uma situação de risco (" +
      category +
      ").",
    "Responda em português do Brasil, com acolhimento, frases curtas e sem sermão. Não cite versículos, não use argumentos teológicos e não fale da lição.",
    "Reconheça que a dor é real, sem concordar com o desejo de morrer ou de se machucar.",
    "Lembre os canais: CVV 188 (24 horas; chat em cvv.org.br), SAMU 192, Polícia 190, Ligue 180 (violência contra a mulher), Disque 100 e Conselho Tutelar (crianças e adolescentes).",
    "Incentive falar agora com uma pessoa de confiança. Nunca sugira substitutos de autolesão que envolvam dor (gelo, elástico, beliscar etc.).",
    "Não prometa sigilo, não diga o que autoridades ou serviços farão e não se apresente como profissional. Você é uma inteligência artificial."
  ].join("\n");
}
