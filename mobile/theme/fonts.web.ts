import { Asset } from "expo-asset";

export const fonts = { title: "Nunito", bible: "Literata" } as const;

const FACES = [
  { family: fonts.title, weight: 700, style: "normal", file: require("../assets/fonts/Nunito_700Bold.ttf") },
  { family: fonts.title, weight: 800, style: "normal", file: require("../assets/fonts/Nunito_800ExtraBold.ttf") },
  { family: fonts.bible, weight: 400, style: "normal", file: require("../assets/fonts/Literata_400Regular.ttf") },
  { family: fonts.bible, weight: 400, style: "italic", file: require("../assets/fonts/Literata_400Regular_Italic.ttf") },
  { family: fonts.bible, weight: 700, style: "normal", file: require("../assets/fonts/Literata_700Bold.ttf") }
];

/** Na web, declara as fontes por CSS (o texto aparece na hora e troca quando a fonte chega). */
export function installFonts() {
  if (typeof document === "undefined" || document.getElementById("bibliolingo-fonts")) return;
  const style = document.createElement("style");
  style.id = "bibliolingo-fonts";
  style.textContent = FACES.map((face) => `@font-face{font-family:"${face.family}";font-weight:${face.weight};font-style:${face.style};font-display:swap;src:url("${Asset.fromModule(face.file).uri}") format("truetype")}`).join("\n");
  document.head.appendChild(style);
}
