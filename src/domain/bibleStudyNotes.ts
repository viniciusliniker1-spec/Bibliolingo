import type { BibleStudyNote } from "../types/progress";

/**
 * Uma nota excluída vira um marcador (com deletedAt) em vez de sumir da lista.
 * Assim a junção com o servidor ou com outro aparelho sabe que ela foi apagada
 * e não a traz de volta.
 */
export function tombstoneBibleStudyNote(note: BibleStudyNote, now = new Date().toISOString()): BibleStudyNote {
  return { ...note, title: "", pinned: false, blocks: [], comments: [], deletedAt: now, updatedAt: now };
}

export function visibleBibleStudyNotes(notes: BibleStudyNote[] = []) {
  return notes.filter((note) => !note.deletedAt);
}

/** Junta notas por id; a versão mais recente vence, inclusive a exclusão. */
export function mergeBibleStudyNotes(local: BibleStudyNote[] = [], remote: BibleStudyNote[] = []) {
  const merged = new Map<string, BibleStudyNote>();
  for (const note of [...remote, ...local]) {
    const current = merged.get(note.id);
    if (!current || current.updatedAt.localeCompare(note.updatedAt) <= 0) merged.set(note.id, note);
  }
  return [...merged.values()].sort((left, right) =>
    Number(right.pinned) - Number(left.pinned) || right.updatedAt.localeCompare(left.updatedAt)
  );
}

/** Uma nota nova e ainda vazia não precisa ser gravada ao fechar o caderno. */
export function isBlankBibleStudyNote(note: BibleStudyNote) {
  return note.comments.length === 0
    && note.blocks.every((block) => !block.content.trim() && !(block.reference ?? "").trim() && !block.imageUri);
}

/** Decide se o rascunho do caderno deve ser gravado sem o botão "Salvar nota". */
export function shouldAutosaveBibleStudyNote(draft: BibleStudyNote, dirty: boolean, alreadySaved: boolean) {
  if (!dirty) return false;
  return alreadySaved || !isBlankBibleStudyNote(draft);
}
