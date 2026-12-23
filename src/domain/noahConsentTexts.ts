/* Textos do consentimento e dos avisos do Noah, iguais no site e no aplicativo. */

/** Aviso fixo e sempre visível no painel do Professor Noah. */
export const NOAH_AI_NOTICE =
  "O Professor Noah é uma inteligência artificial e pode errar. Não substitui pastor, aconselhamento nem atendimento profissional. " +
  "Orientação confessional: wesleyana-nazarena; outras tradições cristãs são apresentadas com respeito.";

/** Contatos exibidos junto ao aviso (crise ou perigo). */
export const NOAH_CRISIS_LINE = "Em crise ou perigo: CVV 188 (24 h, cvv.org.br) · SAMU 192 · Polícia 190.";

/** Texto do consentimento exibido antes do primeiro envio. */
export const NOAH_CONSENT_PARAGRAPHS = [
  "Para responder, o Noah envia sua pergunta, o contexto da lição e as últimas mensagens desta conversa ao servidor do Bibliolingo, que as encaminha para processamento pelo Google (Gemini) e, quando ele estiver indisponível, pela Groq.",
  "Perguntas sobre fé podem revelar sua convicção religiosa, que a LGPD trata como dado pessoal sensível. Não escreva nome, telefone, endereço ou outros dados que identifiquem você ou outras pessoas.",
  "O servidor do Bibliolingo não guarda o texto das conversas; os provedores de IA o processam segundo as próprias políticas. Você pode retirar este consentimento a qualquer momento no próprio painel do Noah."
];

export const NOAH_CONSENT_VERSION = 1;
