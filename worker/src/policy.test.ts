import { describe, expect, it } from "vitest";
import {
  buildSystemPrompt,
  classifyTeachingIntent,
  deterministicLexicalAnswer,
  deterministicSourceLimitation,
  isRomans9Topic,
  recommendedMaxTokens,
  type PolicyInput
} from "./policy";

const base = (question: string, mode: PolicyInput["mode"] = "ask"): PolicyInput => ({
  question,
  mode,
  level: "intermediate",
  context: { area: "bible", title: "Gênesis 15", reference: "Gênesis 15" }
});
const grounding = {
  text: "9:24 a quem também chamou, não só dentre os judeus, mas também dentre os gentios?",
  references: [],
  invalid: [],
  sourceAvailable: true
};

describe("política pedagógica do Noah", () => {
  it("adapta profundidade à intenção", () => {
    expect(classifyTeachingIntent(base("Quem foi Timóteo?"))).toBe("short");
    expect(classifyTeachingIntent(base("Faça uma exegese de Romanos 9"))).toBe("exegesis");
    expect(classifyTeachingIntent(base("O que é graça preveniente?"))).toBe("doctrine");
    expect(recommendedMaxTokens("short", 2400)).toBe(400);
    expect(recommendedMaxTokens("exegesis", 2400)).toBe(2400);
  });

  it("preserva identidade, dimensões e hierarquia", () => {
    const prompt = buildSystemPrompt(base("Explique Romanos 9"), grounding);
    for (const term of ["professor bíblico do Bibliolingo", "TEXTO:", "HISTÓRIA:", "LITERATURA:", "EXEGESE:", "TEOLOGIA:", "WESLEYANA/ARMINIANA:", "APLICAÇÃO:", "pergunta atual"]) {
      expect(prompt).toContain(term);
    }
    expect(prompt).toContain("Romanos 9:24 fala do chamado dentre judeus e gentios");
    expect(prompt).toContain("Almeida 1819");
  });

  it("proíbe inventar resposta e páginas", () => {
    const prompt = buildSystemPrompt(base("Por que errei?", "error"), { ...grounding, text: "" });
    expect(prompt).toContain("faltam resposta selecionada ou gabarito");
    expect(prompt).toContain("Não invente artigo, página");
    expect(prompt).toContain("Não afirme que consultou");
  });

  it("recusa paginação confessional não recuperada", () => {
    const answer = deterministicSourceLimitation(base("Qual é a página exata do Manual da Igreja do Nazareno que explica a graça preveniente?"));
    expect(answer).toContain("edição");
    expect(answer).toContain("Não vou inventar");
    expect(answer).not.toMatch(/página 42/);
  });

  it("responde consulta lexical pelos dados licenciados disponíveis", () => {
    const greek = base("Explique o significado de ἀγάπη");
    greek.context.area = "lexicon";
    greek.context.lexicalData = {
      lemma: "ἀγάπη",
      transliteration: "agapē",
      partOfSpeech: "substantivo feminino",
      meanings: ["amor", "cuidado"]
    };
    const answer = deterministicLexicalAnswer(greek);
    expect(answer).toContain("agapē");
    expect(answer).toContain("substantivo feminino");
    expect(answer).toContain("contexto");
  });

  it("trata conselho cotidiano com fundamento e limites de cuidado", () => {
    const input = base("Estou ansioso e preciso de conselho");
    expect(classifyTeachingIntent(input)).toBe("life-guidance");
    const prompt = buildSystemPrompt(input, {
      ...grounding,
      text: "4:6 Não estejais inquietos por coisa alguma."
    });
    expect(prompt).toContain("ACONSELHAMENTO COTIDIANO");
    expect(prompt).toContain("não diga que Deus revelou");
    expect(prompt).toContain("Não substitua médico");
  });

  it("aplica o contrato de Romanos 9 só quando a pergunta trata de Romanos 9, eleição ou predestinação", () => {
    const contract = "ROMANOS 9 — CONTRATO DE COBERTURA";
    for (const question of ["Explique Romanos 9", "Rm 9:13 ensina ódio de Deus?", "O que é eleição incondicional?", "A Bíblia ensina predestinação?"]) {
      expect(isRomans9Topic(base(question)), question).toBe(true);
      expect(buildSystemPrompt(base(question), grounding)).toContain(contract);
    }
    for (const question of ["Quem foi Timóteo?", "Explique Gênesis 15:6", "O que é inteira santificação?"]) {
      expect(isRomans9Topic(base(question)), question).toBe(false);
      expect(buildSystemPrompt(base(question), grounding)).not.toContain(contract);
    }
    expect(buildSystemPrompt(base("Explique melhor"), grounding)).not.toContain("obrigatoriamente");
    const lessonRomans9 = { ...base("Explique melhor"), context: { area: "bible" as const, title: "Romanos 9", reference: "Romanos 9:1-5" } };
    expect(isRomans9Topic(lessonRomans9)).toBe(true);
  });

  it("declara a orientação wesleyana-nazarena em temas debatidos e apresenta outras tradições", () => {
    const debated = buildSystemPrompt(base("O crente pode perder a salvação?"), grounding);
    expect(debated).toContain("TRANSPARÊNCIA CONFESSIONAL");
    expect(debated).toContain("wesleyana-nazarena");
    const factual = buildSystemPrompt(base("Quem foi Timóteo?"), grounding);
    expect(factual).not.toContain("TRANSPARÊNCIA CONFESSIONAL");
    expect(factual).toContain("declarada ao aluno");
  });

  it("orienta cuidado com recursos brasileiros em tema sensível tratado em abstrato", () => {
    const prompt = buildSystemPrompt(base("O que a Bíblia diz sobre suicídio?"), grounding);
    expect(prompt).toContain("TEMA SENSÍVEL");
    expect(prompt).toContain("CVV 188");
  });
});
