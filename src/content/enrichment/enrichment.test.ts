import { describe, expect, it } from "vitest";
import { exerciseById, lessonById, orderedUnits } from "../catalog";
import { allLessonEnrichments, allUnitEnrichments } from "./registry";
const lessonEnrichments = allLessonEnrichments();
const unitEnrichments = allUnitEnrichments();

const words = (text: string) => text.trim().split(/\s+/).length;

describe("conteúdo enriquecido", () => {
  it("cada lição enriquecida existe e ganha estudo e perguntas distintas", () => {
    for (const [lessonId, enrichment] of Object.entries(lessonEnrichments)) {
      const lesson = lessonById.get(lessonId);
      expect(lesson, lessonId).toBeDefined();
      expect(enrichment.learn.length, lessonId).toBeGreaterThanOrEqual(3);
      expect(enrichment.questions.length, lessonId).toBeGreaterThanOrEqual(5);
      const exercises = lesson!.steps.filter((step) => step.type !== "learn");
      // a pergunta original fica; a síntese repetida sai; as novas entram
      expect(exercises.length, lessonId).toBe(1 + enrichment.questions.length);
      const prompts = new Set<string>();
      for (const exercise of exercises) {
        const key = exercise.type === "fill-choice" ? `${exercise.sentenceBefore} ${exercise.sentenceAfter}` : exercise.prompt;
        expect(prompts.has(key), `${lessonId}: pergunta repetida "${key}"`).toBe(false);
        prompts.add(key);
      }
    }
  });

  it("os textos de estudo são ricos (não são texto de enchimento)", () => {
    for (const [lessonId, enrichment] of Object.entries(lessonEnrichments)) {
      for (const learn of enrichment.learn) {
        expect(words(learn.body), `${lessonId} · ${learn.title}`).toBeGreaterThanOrEqual(45);
        expect(learn.body, lessonId).not.toMatch(/Leia a passagem conforme seu gênero literário/);
      }
    }
  });

  it("as perguntas têm quatro alternativas diferentes e uma explicação", () => {
    const all = [
      ...Object.entries(lessonEnrichments).flatMap(([id, e]) => e.questions.map((q) => ({ where: id, q }))),
      ...Object.entries(unitEnrichments).flatMap(([id, e]) => e.checkpoint.map((q) => ({ where: id, q })))
    ];
    for (const { where, q } of all) {
      const texts = q.options.map((option) => option.trim().toLowerCase());
      expect(new Set(texts).size, `${where}/${q.id}`).toBe(4);
      expect(q.explanation.length, `${where}/${q.id}`).toBeGreaterThan(20);
      if (q.kind === "fill") expect(q.before !== undefined && q.after !== undefined, `${where}/${q.id}`).toBe(true);
    }
  });

  it("o checkpoint tem perguntas próprias, sem repetir as das lições", () => {
    for (const [unitId, enrichment] of Object.entries(unitEnrichments)) {
      const unit = orderedUnits.find((item) => item.id === unitId);
      expect(unit, unitId).toBeDefined();
      expect(unit!.checkpoint.exercises).toHaveLength(enrichment.checkpoint.length);
      const lessonOptionSets = new Set(unit!.lessons.flatMap((lesson) => lesson.steps)
        .filter((step) => step.type !== "learn")
        .map((step) => (step.type === "word-blocks" ? "" : step.options.map((o) => o.text).sort().join("|"))));
      for (const exercise of unit!.checkpoint.exercises) {
        expect(exerciseById.has(exercise.id), exercise.id).toBe(true);
        if (exercise.type !== "word-blocks") {
          expect(lessonOptionSets.has(exercise.options.map((o) => o.text).sort().join("|")), `${exercise.id} repete uma pergunta de lição`).toBe(false);
        }
      }
    }
  });
});

describe("checkpoints conceituais", () => {
  it("o checkpoint revisa ao menos três conceitos da unidade, todos vindos das lições", () => {
    for (const [unitId, enrichment] of Object.entries(unitEnrichments)) {
      const lessonConcepts = new Set(
        Object.entries(lessonEnrichments)
          .filter(([lessonId]) => lessonId.startsWith(`${unitId}-l`))
          .flatMap(([, lesson]) => lesson.questions.map((question) => question.concept))
      );
      const concepts = new Set(enrichment.checkpoint.map((question) => question.concept));
      expect(concepts.size, `${unitId} cobre poucos conceitos`).toBeGreaterThanOrEqual(3);
      for (const concept of concepts) {
        expect(lessonConcepts.has(concept), `${unitId}: conceito ${concept} não aparece nas lições`).toBe(true);
      }
    }
  });
});

describe("registro com carga sob demanda", () => {
  it("o índice gerado cobre todos os arquivos de conteúdo e bate com o que cada um traz", async () => {
    const { ENRICHMENT_FILES } = await import("./enrichmentFiles.generated");
    const onDisk = Object.keys(import.meta.glob("./*.ts"))
      .map((path) => path.replace("./", "").replace(".ts", ""))
      .filter((name) => /^(genesis\d|ruth|wave\d[a-z])$/.test(name))
      .sort();
    expect(Object.keys(ENRICHMENT_FILES).sort(), "rode: node scripts/generate-enrichment-index.mjs").toEqual(onDisk);
    for (const [file, { index, load }] of Object.entries(ENRICHMENT_FILES)) {
      const content = load();
      expect(Object.keys(content.lessons).sort(), `lições de ${file}`).toEqual([...index.lessons].sort());
      expect(Object.keys(content.units).sort(), `unidades de ${file}`).toEqual([...index.units].sort());
    }
  });

  it("os acessores devolvem o mesmo conteúdo que o conjunto completo", async () => {
    const { getLessonEnrichment, getUnitEnrichment, hasLessonEnrichment } = await import("./registry");
    for (const [id, enrichment] of Object.entries(lessonEnrichments)) {
      expect(hasLessonEnrichment(id)).toBe(true);
      expect(getLessonEnrichment(id)).toBe(enrichment);
    }
    for (const [id, enrichment] of Object.entries(unitEnrichments)) expect(getUnitEnrichment(id)).toBe(enrichment);
    expect(getLessonEnrichment("livro-inexistente-u01-l01")).toBeUndefined();
    expect(hasLessonEnrichment("livro-inexistente-u01-l01")).toBe(false);
  });
});
