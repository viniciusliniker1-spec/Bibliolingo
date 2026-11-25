// Validador por arquivo para a onda 3: WAVE=wave3a BOOKS=exodus,leviticus npx vitest run src/content/enrichment/wave3.check.test.ts
import { describe, expect, it } from "vitest";
import { lessonById, orderedUnits } from "../catalog";

const wave = process.env.WAVE;
const books = (process.env.BOOKS ?? "").split(",").filter(Boolean);
const words = (text: string) => text.trim().split(/\s+/).length;
const setKey = (options: readonly string[]) => [...options].sort().join("|");

const mod: Record<string, unknown> = wave ? await import(/* @vite-ignore */ `./${wave}`) : {};

describe.skipIf(!wave)(`validador ${wave}`, () => {
  const lessons = (Object.values(mod).find((value) => value && typeof value === "object" && Object.keys(value as object).some((key) => /-l\d\d$/.test(key))) ?? {}) as Record<string, any>;
  const units = (Object.values(mod).find((value) => value && typeof value === "object" && Object.keys(value as object).some((key) => /-u\d\d$/.test(key))) ?? {}) as Record<string, any>;

  it("cobre todas as lições e unidades dos livros indicados", () => {
    expect(books.length).toBeGreaterThan(0);
    const fromUnit = Number(process.env.FROM_UNIT ?? 1);
    for (const unit of orderedUnits.filter((item) => books.some((book) => item.id.startsWith(`${book}-u`)) && Number(item.id.match(/-u(\d\d)$/)?.[1] ?? 0) >= fromUnit)) {
      expect(units[unit.id], `falta o checkpoint ${unit.id}`).toBeDefined();
      for (const lesson of unit.lessons) expect(lessons[lesson.id], `falta a lição ${lesson.id}`).toBeDefined();
    }
    for (const key of Object.keys(lessons)) expect(lessonById.has(key), `lição desconhecida ${key}`).toBe(true);
  });

  it("lições: 3+ estudos de 45+ palavras, 5 perguntas, alternativas equilibradas e inéditas", () => {
    const problems: string[] = [];
    for (const [lessonId, enrichment] of Object.entries(lessons)) {
      const lesson = lessonById.get(lessonId);
      if (!lesson) continue;
      const originals = lesson.steps.filter((step: any) => step.type !== "learn" && !/-e\d+$/.test(step.id));
      const originalSets = new Set(originals.map((step: any) => (step.options ? setKey(step.options.map((o: any) => o.text)) : "")));
      const originalPrompts = new Set(originals.map((step: any) => step.prompt));
      if (enrichment.learn.length < 3) problems.push(`${lessonId}: menos de 3 estudos`);
      for (const [i, item] of enrichment.learn.entries()) {
        if (words(item.body) < 45) problems.push(`${lessonId} estudo ${i + 1}: só ${words(item.body)} palavras`);
        if (!item.points || item.points.length < 2) problems.push(`${lessonId} estudo ${i + 1}: faltam points`);
      }
      if (enrichment.questions.length !== 5) problems.push(`${lessonId}: precisa ter 5 perguntas`);
      const seen = new Set<string>();
      for (const q of enrichment.questions) {
        const id = `${lessonId}-${q.id}`;
        if (new Set(q.options).size !== 4) problems.push(`${id}: alternativas repetidas`);
        const set = setKey(q.options);
        if (originalSets.has(set) || seen.has(set)) problems.push(`${id}: repete o conjunto de alternativas de outra pergunta da lição`);
        seen.add(set);
        if (originalPrompts.has(q.prompt)) problems.push(`${id}: repete o enunciado da pergunta original`);
        if (q.kind === "fill" && (!q.before || q.after === undefined)) problems.push(`${id}: fill sem before/after`);
        const [correct, ...wrong] = q.options as string[];
        const longestWrong = Math.max(...wrong.map((o) => o.length));
        if (correct.length > longestWrong * 1.05) problems.push(`${id}: correta tem ${correct.length}, maior errada ${longestWrong} (precisa ≥ ${Math.ceil(correct.length / 1.05)}) | ${wrong.find((o) => o.length === longestWrong)}`);
        if (!q.explanation || !q.concept) problems.push(`${id}: falta explanation/concept`);
      }
    }
    expect(problems).toEqual([]);
  });

  it("checkpoints conceituais: 3+ conceitos das lições, sem repetir alternativas das lições", () => {
    const problems: string[] = [];
    for (const [unitId, enrichment] of Object.entries(units)) {
      const unit = orderedUnits.find((item) => item.id === unitId);
      if (!unit) { problems.push(`${unitId}: unidade desconhecida`); continue; }
      if (enrichment.checkpoint.length !== unit.checkpoint.exercises.length) problems.push(`${unitId}: precisa ter ${unit.checkpoint.exercises.length} perguntas`);
      const lessonConcepts = new Set<string>();
      const lessonSets = new Set<string>();
      for (const lesson of unit.lessons) {
        for (const q of lessons[lesson.id]?.questions ?? []) { lessonConcepts.add(q.concept); lessonSets.add(setKey(q.options)); }
        for (const step of lesson.steps as any[]) if (step.type !== "learn" && step.options) lessonSets.add(setKey(step.options.map((o: any) => o.text)));
      }
      const concepts = new Set(enrichment.checkpoint.map((q: any) => q.concept));
      if (concepts.size < 3) problems.push(`${unitId}: o checkpoint cobre só ${concepts.size} conceitos`);
      const ids = new Set<string>();
      for (const q of enrichment.checkpoint) {
        const id = `${unitId}-checkpoint-${q.id}`;
        if (ids.has(q.id)) problems.push(`${id}: id repetido`);
        ids.add(q.id);
        if (!lessonConcepts.has(q.concept)) problems.push(`${id}: conceito ${q.concept} não existe nas perguntas das lições`);
        if (new Set(q.options).size !== 4) problems.push(`${id}: alternativas repetidas`);
        if (lessonSets.has(setKey(q.options))) problems.push(`${id}: repete alternativas de uma pergunta de lição`);
        const [correct, ...wrong] = q.options as string[];
        const longestWrong = Math.max(...wrong.map((o) => o.length));
        if (correct.length > longestWrong * 1.05) problems.push(`${id}: correta tem ${correct.length}, maior errada ${longestWrong} (precisa ≥ ${Math.ceil(correct.length / 1.05)}) | ${wrong.find((o) => o.length === longestWrong)}`);
      }
    }
    expect(problems).toEqual([]);
  });
});
