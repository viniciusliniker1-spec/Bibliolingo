import { describe, expect, it } from "vitest";
import { classifySyncFailure, isRewardableSyncEvent, needsLegacyImport, syncFailureMessage } from "./syncCore";

describe("mobile sync classification", () => {
  it("distinguishes network failures from backend failures", () => {
    expect(classifySyncFailure(new TypeError("Network request failed"))).toBe("offline");
    expect(classifySyncFailure(new Error("relation user_account_state does not exist"))).toBe("error");
    expect(syncFailureMessage(new Error("permission denied"))).toContain("permission denied");
  });

  it("identifies events whose Lumi reward must be committed atomically", () => {
    expect(isRewardableSyncEvent("lesson.completed")).toBe(true);
    expect(isRewardableSyncEvent("checkpoint.completed")).toBe(true);
    expect(isRewardableSyncEvent("achievement.unlocked")).toBe(true);
    expect(isRewardableSyncEvent("answer.recorded")).toBe(false);
  });

  it("importa o progresso local no máximo uma vez por dia", () => {
    const base = { localXp: 120, remoteXp: 100, localOnlyCount: 0, today: "2026-12-23" };
    expect(needsLegacyImport(base)).toBe(true);
    expect(needsLegacyImport({ ...base, importedOn: "2026-12-23" })).toBe(false);
    expect(needsLegacyImport({ ...base, importedOn: "2026-12-22" })).toBe(true);
    expect(needsLegacyImport({ ...base, localXp: 100 })).toBe(false);
    expect(needsLegacyImport({ ...base, localXp: 100, localOnlyCount: 2 })).toBe(true);
  });
});
