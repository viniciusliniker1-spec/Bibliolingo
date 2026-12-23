/** Um módulo por livro: só entra na memória quando uma lição daquele livro é aberta. */
export const optionNoteLoaders: Record<string, () => Promise<unknown>> = {
  "genesis": () => import("./data/genesis.json"),
  "exodus": () => import("./data/exodus.json"),
  "leviticus": () => import("./data/leviticus.json"),
  "numbers": () => import("./data/numbers.json"),
  "deuteronomy": () => import("./data/deuteronomy.json"),
  "joshua": () => import("./data/joshua.json"),
  "judges": () => import("./data/judges.json"),
  "ruth": () => import("./data/ruth.json"),
  "1-samuel": () => import("./data/1-samuel.json"),
  "2-samuel": () => import("./data/2-samuel.json"),
  "1-kings": () => import("./data/1-kings.json"),
  "2-kings": () => import("./data/2-kings.json"),
  "1-chronicles": () => import("./data/1-chronicles.json"),
  "2-chronicles": () => import("./data/2-chronicles.json"),
  "ezra": () => import("./data/ezra.json"),
  "nehemiah": () => import("./data/nehemiah.json"),
  "job": () => import("./data/job.json")
};
