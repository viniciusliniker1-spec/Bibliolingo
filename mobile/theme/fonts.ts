/**
 * Famílias embutidas no app pelo plugin expo-font (app.json) e, na web, por `installFonts`.
 * - title: Nunito, para títulos e botões;
 * - bible: Literata, para o texto bíblico. O corpo segue a fonte do sistema.
 */
export const fonts = { title: "Nunito", bible: "Literata" } as const;

/** No Android e no iOS as fontes já vêm no aplicativo: nada a carregar na abertura. */
export function installFonts() {}
