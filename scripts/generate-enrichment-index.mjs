// Gera src/content/enrichment/enrichmentFiles.generated.ts: para cada arquivo de conteúdo enriquecido,
// os ids de lições e unidades que ele traz e uma função que o carrega. O registro usa isso para
// carregar só o arquivo do livro que a pessoa abre (no app, com inlineRequires do Metro).
// Rode: node scripts/generate-enrichment-index.mjs
import { build } from "esbuild";
import { readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "src/content/enrichment");
const files = readdirSync(dir).filter((name) => /^(genesis\d|ruth|wave\d[a-z])\.ts$/.test(name)).map((name) => name.replace(/\.ts$/, "")).sort();

const entry = files.map((file, i) => `import * as m${i} from "./${file}";`).join("\n")
  + `\nexport default [${files.map((file, i) => `["${file}", m${i}]`).join(", ")}];`;
const result = await build({ stdin: { contents: entry, resolveDir: dir, loader: "ts" }, bundle: true, platform: "node", format: "cjs", write: false, logLevel: "error" });
const mod = { exports: {} };
new Function("module", "exports", "require", result.outputFiles[0].text)(mod, mod.exports, (id) => { throw new Error("require inesperado: " + id); });
const modules = mod.exports.default;

const seenLessons = new Map();
const seenUnits = new Map();
const blocks = modules.map(([file, m]) => {
  const names = Object.keys(m);
  const lessonNames = names.filter((n) => /Lessons\d*$/.test(n));
  const unitNames = names.filter((n) => /Units\d*$/.test(n));
  const lessonIds = lessonNames.flatMap((n) => Object.keys(m[n]));
  const unitIds = unitNames.flatMap((n) => Object.keys(m[n]));
  for (const id of lessonIds) { if (seenLessons.has(id)) throw new Error(`lição repetida em ${file} e ${seenLessons.get(id)}: ${id}`); seenLessons.set(id, file); }
  for (const id of unitIds) { if (seenUnits.has(id)) throw new Error(`unidade repetida em ${file} e ${seenUnits.get(id)}: ${id}`); seenUnits.set(id, file); }
  return { file, lessonNames, unitNames, lessonIds, unitIds };
});

const imports = blocks.map((b) => `import { ${[...b.lessonNames, ...b.unitNames].join(", ")} } from "./${b.file}";`).join("\n");
const entries = blocks.map((b) => `  ${b.file}: {
    index: { lessons: ${JSON.stringify(b.lessonIds)}, units: ${JSON.stringify(b.unitIds)} },
    load: () => ({ lessons: { ${b.lessonNames.map((n) => `...${n}`).join(", ")} }, units: { ${b.unitNames.map((n) => `...${n}`).join(", ")} } })
  }`).join(",\n");

writeFileSync(join(dir, "enrichmentFiles.generated.ts"), `// Gerado por scripts/generate-enrichment-index.mjs — não edite à mão.
import type { LessonEnrichment, UnitEnrichment } from "./types";
${imports}

export interface EnrichmentFile {
  /** Ids que o arquivo traz (dados leves, sempre em memória). */
  index: { lessons: string[]; units: string[] };
  /** Só aqui o arquivo de conteúdo é de fato carregado. */
  load: () => { lessons: Record<string, LessonEnrichment>; units: Record<string, UnitEnrichment> };
}

export const ENRICHMENT_FILES: Record<string, EnrichmentFile> = {
${entries}
};
`);
console.log(`ok: ${blocks.length} arquivos, ${seenLessons.size} lições, ${seenUnits.size} unidades`);
