import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// InteractionManager.runAfterInteractions espera todas as animações terminarem. Com qualquer animação
// longa ou em loop ele nunca dispara, e telas inteiras ficavam em "Preparando sua trilha/revisão…".
function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (name === "node_modules" || name.startsWith(".")) return [];
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) && !/test\.(ts|tsx)$/.test(name) ? [path] : [];
  });
}

describe("espera de telas sem InteractionManager", () => {
  it("nenhum arquivo do app usa InteractionManager", () => {
    const root = join(__dirname, "..");
    const offenders = ["app", "components", "hooks", "providers", "domain", "services"]
      .flatMap((folder) => sourceFiles(join(root, folder)))
      .filter((file) => /InteractionManager\s*\./.test(readFileSync(file, "utf-8")))
      .map((file) => file.replace(root, ""));
    expect(offenders).toEqual([]);
  });
});
