import { describe, expect, it } from "vitest";
import type { BibleStudyNote } from "../types/progress";
import { mergeBibleStudyNotes, shouldAutosaveBibleStudyNote, tombstoneBibleStudyNote, visibleBibleStudyNotes } from "./bibleStudyNotes";

const note = (patch: Partial<BibleStudyNote> = {}): BibleStudyNote => ({
  id: "note-1", title: "João 3", bookOsis: "John", bookName: "João", chapter: 3, pinned: false,
  blocks: [{ id: "b1", type: "paragraph", content: "Amor", createdAt: "2026-12-01T10:00:00.000Z", updatedAt: "2026-12-01T10:00:00.000Z" }],
  comments: [], createdAt: "2026-12-01T10:00:00.000Z", updatedAt: "2026-12-01T10:00:00.000Z", ...patch
});

describe("notas do caderno na sincronização", () => {
  it("uma nota apagada não volta quando o servidor ainda tem a cópia antiga", () => {
    const deleted = tombstoneBibleStudyNote(note(), "2026-12-02T10:00:00.000Z");
    const merged = mergeBibleStudyNotes([deleted], [note()]);
    expect(merged).toHaveLength(1);
    expect(visibleBibleStudyNotes(merged)).toEqual([]);
  });

  it("a exclusão vinda de outro aparelho também some aqui", () => {
    const deleted = tombstoneBibleStudyNote(note(), "2026-12-02T10:00:00.000Z");
    expect(visibleBibleStudyNotes(mergeBibleStudyNotes([note()], [deleted]))).toEqual([]);
  });

  it("uma edição mais nova que a exclusão mantém a nota", () => {
    const deleted = tombstoneBibleStudyNote(note(), "2026-12-02T10:00:00.000Z");
    const edited = note({ updatedAt: "2026-12-03T10:00:00.000Z" });
    expect(visibleBibleStudyNotes(mergeBibleStudyNotes([edited], [deleted]))).toHaveLength(1);
  });
});

describe("salvamento automático do caderno", () => {
  it("grava edições pendentes ao fechar", () => {
    expect(shouldAutosaveBibleStudyNote(note(), true, false)).toBe(true);
    expect(shouldAutosaveBibleStudyNote(note(), false, true)).toBe(false);
  });

  it("não cria nota nova vazia só por abrir e fechar", () => {
    const blank = note({ blocks: [{ id: "b1", type: "paragraph", content: " ", createdAt: "x", updatedAt: "x" }] });
    expect(shouldAutosaveBibleStudyNote(blank, true, false)).toBe(false);
    expect(shouldAutosaveBibleStudyNote(blank, true, true)).toBe(true);
  });
});
