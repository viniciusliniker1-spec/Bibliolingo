import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isLumiSkinId } from "../../src/domain/lumi";
import { BIBLE_SKINS } from "./bibleSkins";
import { COSTUME_PRICE_TIERS, COSTUME_SKINS } from "./costumeSkins";
import { LUMI_SKINS, purchaseSkin, skinById, skinState, walletBalance, type WalletProgress } from "./lumiWallet";

const lessons = (n: number) => Array.from({ length: n }, (_, i) => `genesis-u01-l${i}`);
const progress = (n: number, extra: Partial<WalletProgress> = {}): WalletProgress => ({
  completedLessonIds: lessons(n), completedCheckpointIds: [], earnedAchievementIds: [], ...extra
});
const root = path.resolve(import.meta.dirname, "../..");

describe("fantasias da Lumi", () => {
  it("são 38, com ids únicos e reconhecidos pelo app", () => {
    expect(COSTUME_SKINS).toHaveLength(38);
    expect(new Set(COSTUME_SKINS.map((skin) => skin.skinId)).size).toBe(38);
    for (const skin of COSTUME_SKINS) expect(isLumiSkinId(skin.skinId), skin.skinId).toBe(true);
    const bibleIds = new Set(BIBLE_SKINS.map((skin) => skin.skinId));
    for (const skin of COSTUME_SKINS) expect(bibleIds.has(skin.skinId)).toBe(false);
  });

  it("a Lumi mago não faz parte da coleção", () => {
    for (const skin of COSTUME_SKINS) expect(`${skin.skinId} ${skin.name}`.toLowerCase()).not.toMatch(/mago|wizard/);
  });

  it("só diferem pelo preço, em cinco faixas, e nenhuma é grátis", () => {
    const tiers = new Set<number>(COSTUME_PRICE_TIERS);
    for (const skin of COSTUME_SKINS) expect(tiers.has(skin.price), skin.skinId).toBe(true);
    for (const tier of COSTUME_PRICE_TIERS) expect(COSTUME_SKINS.some((skin) => skin.price === tier)).toBe(true);
  });

  it("nenhum texto exibido usa nomenclatura de raridade", () => {
    for (const skin of COSTUME_SKINS) {
      expect(`${skin.name} ${skin.description}`.toLowerCase()).not.toMatch(/comum|rara|rar[oa]\b|épic|lendári|raridade/);
    }
  });

  it("estão no catálogo da loja como compráveis com moedas", () => {
    for (const skin of COSTUME_SKINS) {
      const entry = LUMI_SKINS.find((item) => item.id === skin.skinId)!;
      expect(entry.costume).toBe(true);
      expect(entry.free).toBeFalsy();
      expect(entry.price).toBe(skin.price);
    }
  });

  it("compra com moedas suficientes e não vende sem saldo", () => {
    const cheap = COSTUME_SKINS.find((skin) => skin.price === 150)!;
    const dear = COSTUME_SKINS.find((skin) => skin.price === 900)!;
    const rich = progress(40); // 200 moedas
    expect(walletBalance(rich)).toBe(200);
    expect(skinState(skinById(cheap.skinId)!, rich)).toBe("available");
    expect(skinState(skinById(dear.skinId)!, rich)).toBe("insufficient");
    expect(purchaseSkin(rich, dear.skinId)).toMatchObject({ ok: false, reason: "insufficient", missing: 700 });
    const bought = purchaseSkin(rich, cheap.skinId);
    expect(bought.ok).toBe(true);
    if (!bought.ok) return;
    expect(walletBalance({ ...rich, lumiWallet: bought.wallet })).toBe(50);
  });

  it("cada fantasia tem arte-mestre e derivada no repositório", () => {
    const manifest = JSON.parse(readFileSync(path.join(root, "mobile/assets/generated/manifest.json"), "utf8")) as { name: string }[];
    const generated = new Set(manifest.map((item) => item.name));
    for (const skin of COSTUME_SKINS) {
      expect(existsSync(path.join(root, "assets/lumi/skins", `${skin.skinId}.png`)), `master ${skin.skinId}`).toBe(true);
      expect(generated.has(`skins/${skin.skinId}.png`), `derivada ${skin.skinId}`).toBe(true);
    }
  });
});
