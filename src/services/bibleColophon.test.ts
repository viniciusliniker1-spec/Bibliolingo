import { describe, expect, it } from "vitest";
import { normalizeBibleBook, splitLateColophon, type BibleBookData } from "./bible";

describe("subscrições tardias no fim das epístolas", () => {
  it("separa a subscrição entre colchetes depois de Amém", () => {
    const result = splitLateColophon(
      "que alguns declararam seguir, e se desviaram da fé. A graça [seja] contigo. Amém. [A primeira carta a Timóteo foi escrita de Laodiceia, que é a principal cidade da Frígia Pacaciana] ."
    );
    expect(result.text).toBe("que alguns declararam seguir, e se desviaram da fé. A graça [seja] contigo. Amém.");
    expect(result.colophon).toBe("A primeira carta a Timóteo foi escrita de Laodiceia, que é a principal cidade da Frígia Pacaciana");
  });

  it("reconhece as variantes sem espaço e entre parênteses", () => {
    expect(splitLateColophon("A graça seja com todos vós. Amém.[Escrita da Itália para os Hebreus, e enviada por Timóteo]")).toEqual({
      text: "A graça seja com todos vós. Amém.",
      colophon: "Escrita da Itália para os Hebreus, e enviada por Timóteo"
    });
    expect(
      splitLateColophon("O Senhor Jesus Cristo seja com o teu espírito. A graça seja convosco. Amém.[A segunda carta a Timóteo (o primeiro bispo escolhido para a igreja dos efésios) foi escrita em Roma, quando Paulo foi apresentado pela segunda vez ao imperador Nero]")
    ).toEqual({
      text: "O Senhor Jesus Cristo seja com o teu espírito. A graça seja convosco. Amém.",
      colophon: "A segunda carta a Timóteo (o primeiro bispo escolhido para a igreja dos efésios) foi escrita em Roma, quando Paulo foi apresentado pela segunda vez ao imperador Nero"
    });
    expect(splitLateColophon("A graça [esteja] convosco. Amém. (Escrita de Roma aos colossenses, e enviada por Tíquico e Onésimo.)").text).toBe(
      "A graça [esteja] convosco. Amém."
    );
  });

  it("não mexe em acréscimos do tradutor nem em versículos comuns", () => {
    for (const text of [
      "A graça do nosso Senhor Jesus Cristo [seja] com todos vós. Amém!",
      "Filhinhos, guardai-vos dos ídolos. Amém.",
      "(Eis que está escrito no livro do direito:)"
    ]) {
      expect(splitLateColophon(text)).toEqual({ text });
    }
  });

  it("retira a nota só do último versículo do livro e a guarda à parte", () => {
    const data: BibleBookData = {
      version: "almeida-livre",
      book: "Titus",
      bookId: 56,
      englishName: "Titus",
      testament: "NT",
      chapters: [
        { chapter: 1, verses: [{ number: 1, text: "Paulo, servo de Deus." }] },
        {
          chapter: 3,
          verses: [
            { number: 14, text: "E aprendam também os nossos." },
            {
              number: 15,
              text: "A graça [seja] com todos vós. Amém! [A carta a Tito, o primeiro bispo escolhido da igreja dos cretenses, foi escrita de Nicópolis na Macedônia]"
            }
          ]
        }
      ]
    };
    const normalized = normalizeBibleBook(data);
    expect(normalized.chapters[1].verses[1].text).toBe("A graça [seja] com todos vós. Amém!");
    expect(normalized.colophon).toMatch(/^A carta a Tito, o primeiro bispo/);
    expect(normalized.chapters[0]).toBe(data.chapters[0]);
    expect(data.chapters[1].verses[1].text).toContain("Nicópolis");
  });
});
