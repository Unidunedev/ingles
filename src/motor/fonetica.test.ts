import { describe, expect, it } from "vitest";

import { converter, leituraEmPortugues, normalizar } from "./fonetica";

/**
 * As transcrições abaixo vieram do próprio CMUdict (public/dados/fonetica/).
 * Se um dia a conversão mudar, estes testes dizem exatamente o que quebrou.
 */

describe("converter", () => {
  it("acha a sílaba forte", () => {
    const p = converter("water", "W AO1 T ER0");
    expect(p.silabas.length).toBe(2);
    expect(p.tonica).toBe(0);
  });

  it("transforma o t entre vogais no toque rápido que soa como d", () => {
    // É o que faz "water" soar uóder e não uóter
    expect(leituraEmPortugues(converter("water", "W AO1 T ER0"))).toBe("UÓ-dãr");
    expect(leituraEmPortugues(converter("city", "S IH1 T IY0"))).toBe("SI-di");
    // Mas o t que começa sílaba forte continua t: "attack" não é "adack"
    expect(leituraEmPortugues(converter("attack", "AH0 T AE1 K"))).toBe("e-TÉK");
  });

  it("marca o acento no IPA", () => {
    const p = converter("water", "W AO1 T ER0");
    expect(p.ipa).toBe("ˈwɔ.ɾɚ");
  });

  it("transforma vogal fraca no som preguiçoso", () => {
    // AH0 no começo de "about" é o schwa, não o â de "hut"
    const p = converter("about", "AH0 B AW1 T");
    expect(p.silabas[0].ipa).toBe("ə");
    expect(p.silabas[0].armadilhas).toContain("schwa");
    expect(p.tonica).toBe(1);
  });

  it("avisa do th surdo e do th sonoro separadamente", () => {
    expect(converter("think", "TH IH1 NG K").armadilhas).toContain("th_surdo");
    expect(converter("this", "DH IH1 S").armadilhas).toContain("th_sonoro");
    expect(converter("this", "DH IH1 S").armadilhas).not.toContain("th_surdo");
  });

  it("separa o i curto de ship do i longo de sheep", () => {
    const ship = converter("ship", "SH IH1 P");
    const sheep = converter("sheep", "SH IY1 P");
    expect(ship.armadilhas).toContain("i_curto");
    expect(sheep.armadilhas).not.toContain("i_curto");
    expect(ship.ipa).not.toBe(sheep.ipa);
  });

  it("quebra a sílaba antes de um começo válido", () => {
    // secret = se-cret, porque "kr" pode começar sílaba
    const p = converter("secret", "S IY1 K R AH0 T");
    expect(p.silabas.map((s) => s.pt)).toEqual(["sii", "kret"]);
  });

  it("não quebra onde o inglês não começa sílaba", () => {
    // napkin = nap-kin: "pk" não começa palavra nenhuma em inglês
    const p = converter("napkin", "N AE1 P K IH0 N");
    expect(p.silabas.map((s) => s.pt)).toEqual(["nép", "kin"]);
  });

  it("dá conta de palavra de uma sílaba só", () => {
    const p = converter("cat", "K AE1 T");
    expect(p.silabas.length).toBe(1);
    expect(p.tonica).toBe(0);
    expect(p.armadilhas).toContain("ae");
    expect(leituraEmPortugues(p)).toBe("két");
  });

  it("marca a sílaba média com o acento de baixo", () => {
    const p = converter("understand", "AH2 N D ER0 S T AE1 N D");
    expect(p.ipa.startsWith("ˌ")).toBe(true);
    expect(p.ipa).toContain("ˈ");
  });

  it("junta todos os avisos da palavra sem repetir", () => {
    const p = converter("thirty", "TH ER1 T IY0");
    expect(p.armadilhas).toEqual([...new Set(p.armadilhas)]);
    expect(p.armadilhas).toContain("th_surdo");
    expect(p.armadilhas).toContain("er");
  });
});

describe("normalizar", () => {
  it("tira pontuação e maiúscula", () => {
    expect(normalizar("Don't!")).toBe("don't");
    expect(normalizar("“Hello,”")).toBe("hello");
    expect(normalizar("WATER")).toBe("water");
  });

  it("devolve vazio para o que não é palavra", () => {
    expect(normalizar("...")).toBe("");
    expect(normalizar("42")).toBe("");
  });
});

describe("casos que soam errado se a gente não cuidar", () => {
  it("escreve o ng antes de consoante como n", () => {
    // "think" lê-se think, nunca "thingk"
    expect(leituraEmPortugues(converter("think", "TH IH1 NG K"))).toBe("think");
    expect(converter("think", "TH IH1 NG K").armadilhas).not.toContain("ng");
  });

  it("mantém o aviso do ng quando ele termina a palavra", () => {
    expect(converter("sing", "S IH1 NG").armadilhas).toContain("ng");
  });

  it("não encurta a vogal longa, que é o que separa ship de sheep", () => {
    expect(leituraEmPortugues(converter("sheep", "SH IY1 P"))).toBe("shiip");
    expect(leituraEmPortugues(converter("ship", "SH IH1 P"))).toBe("ship");
  });

  it("não cola vogal de apoio em consoante final", () => {
    // o erro clássico: "asked" virar "askedi"
    expect(leituraEmPortugues(converter("asked", "AE1 S K T"))).toBe("éskt");
  });
});
