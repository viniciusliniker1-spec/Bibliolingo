import {describe,expect,it} from "vitest";
import {betaCodeToGreek,betaHeadword} from "./betaCode";
describe("conversão de Beta Code",()=>{
 it("converte letras e sinais diacríticos",()=>{
  expect(betaCodeToGreek("lo/gos")).toBe("λόγος");
  expect(betaHeadword("a)ga/ph, hs, h(")).toBe("ἀγάπη");
 });
 it("preserva maiúsculas e sigma final",()=>{expect(betaCodeToGreek("*i)hsou=s")).toBe("Ἰησοῦς");});
 it("aplica sigma final antes de espaços e pontuação",()=>{
  expect(betaCodeToGreek("logos qeos")).toBe("λογος θεος");
  expect(betaCodeToGreek("o( lo/gos tou= qeou=")).toBe("ὁ λόγος τοῦ θεοῦ");
  expect(betaCodeToGreek("ku/rios, qeo/s.")).toBe("κύριος, θεός.");
  expect(betaCodeToGreek("qeo/s\nlo/gos")).toBe("θεός\nλόγος");
 });
 it("mantém sigma medial dentro da palavra",()=>{
  expect(betaCodeToGreek("su/n")).toBe("σύν");
  expect(betaCodeToGreek("e)ste")).toBe("ἐστε");
  expect(betaCodeToGreek("s")).toBe("ς");
 });
});
