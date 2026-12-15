import { beforeEach, describe, expect, it, vi } from "vitest";
const storage = vi.hoisted(() => new Map<string, string>());
const files = vi.hoisted(() => new Map<string, string>());
const loadBibleBook = vi.hoisted(() => vi.fn());
vi.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: vi.fn(async (key: string) => storage.get(key) ?? null),
    setItem: vi.fn(async (key: string, value: string) => { storage.set(key, value); }),
    removeItem: vi.fn(async (key: string) => { storage.delete(key); })
  }
}));
vi.mock("expo-file-system/legacy", () => ({
  documentDirectory: "file:///docs/",
  getInfoAsync: vi.fn(async (uri: string) => ({ exists: files.has(uri) })),
  readAsStringAsync: vi.fn(async (uri: string) => files.get(uri) ?? ""),
  writeAsStringAsync: vi.fn(async (uri: string, value: string) => { files.set(uri, value); }),
  makeDirectoryAsync: vi.fn(async () => undefined)
}));
vi.mock("../../src/services/bible", () => ({
  BIBLE_TRANSLATION: { id: "almeida-1819" },
  loadBibleBook
}));
import { loadCachedBibleBook } from "./bibleStorage";

const meta = { osis: "Ruth", name: "Rute" } as never;
const ruth = { book: "Ruth", chapters: [{ chapter: 1, verses: [{ number: 1, text: "Nos dias…" }] }] };

beforeEach(() => { storage.clear(); files.clear(); loadBibleBook.mockReset(); });

describe("cache dos livros da Bíblia", () => {
  it("guarda o livro baixado em arquivo, não no AsyncStorage do progresso", async () => {
    loadBibleBook.mockResolvedValue(ruth);
    expect(await loadCachedBibleBook(meta, "nbv-2007")).toEqual(ruth);
    expect(files.has("file:///docs/bible-books/v1/nbv-2007/Ruth.json")).toBe(true);
    expect(storage.size).toBe(0);
    expect(await loadCachedBibleBook(meta, "nbv-2007")).toEqual(ruth);
    expect(loadBibleBook).toHaveBeenCalledTimes(1);
  });

  it("move o cache antigo para arquivo e libera o AsyncStorage", async () => {
    storage.set("@bibliolingo/bible-book/v1/Ruth", JSON.stringify(ruth));
    expect(await loadCachedBibleBook(meta)).toEqual(ruth);
    expect(storage.has("@bibliolingo/bible-book/v1/Ruth")).toBe(false);
    expect(files.has("file:///docs/bible-books/v1/almeida-1819/Ruth.json")).toBe(true);
    expect(loadBibleBook).not.toHaveBeenCalled();
  });
});
