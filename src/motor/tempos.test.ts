import { describe, expect, it } from "vitest";

import { conjugar, linhaDoTempo, participioDe, passadoDe } from "./tempos";

/** Atalho: a frase montada, sem o ponto final. */
function frase(
  sujeito: Parameters<typeof conjugar>[0],
  verbo: string,
  tempo: Parameters<typeof conjugar>[3],
) {
  return conjugar(sujeito, verbo, "English", tempo).texto.replace(/\.$/, "");
}

/** Os pedaços que acendem na tela por terem mudado. */
function mudou(
  sujeito: Parameters<typeof conjugar>[0],
  verbo: string,
  tempo: Parameters<typeof conjugar>[3],
) {
  return conjugar(sujeito, verbo, "English", tempo)
    .pedacos.filter((p) => p.mudou)
    .map((p) => p.texto);
}

describe("presente", () => {
  it("deixa o verbo como está no dicionário", () => {
    expect(frase("I", "study", "presente")).toBe("I study English");
    expect(frase("they", "study", "presente")).toBe("They study English");
  });

  it("põe o -s solitário em he, she e it", () => {
    expect(frase("he", "study", "presente")).toBe("He studies English");
    expect(frase("she", "watch", "presente")).toBe("She watches English");
    expect(frase("it", "work", "presente")).toBe("It works English");
  });
});

describe("passado", () => {
  it("usa -ed no verbo regular", () => {
    expect(frase("I", "study", "passado")).toBe("I studied English");
    expect(frase("she", "watch", "passado")).toBe("She watched English");
  });

  it("usa a forma irregular quando existe", () => {
    expect(frase("I", "eat", "passado")).toBe("I ate English");
    expect(frase("they", "go", "passado")).toBe("They went English");
    expect(frase("he", "think", "passado")).toBe("He thought English");
  });

  it("não muda com o sujeito: o passado é igual para todo mundo", () => {
    expect(frase("I", "work", "passado")).toBe("I worked English");
    expect(frase("he", "work", "passado")).toBe("He worked English");
  });
});

describe("futuro", () => {
  it("põe will na frente e deixa o verbo cru", () => {
    expect(frase("I", "study", "futuro")).toBe("I will study English");
    expect(frase("he", "study", "futuro")).toBe("He will study English");
  });

  it("acende só o will, porque o verbo não mudou", () => {
    // É a lição inteira do futuro em inglês, numa animação
    expect(mudou("he", "study", "futuro")).toEqual(["will"]);
  });
});

describe("acontecendo agora", () => {
  it("usa to be mais -ing", () => {
    expect(frase("I", "study", "acontecendo")).toBe("I am studying English");
    expect(frase("she", "study", "acontecendo")).toBe("She is studying English");
    expect(frase("they", "study", "acontecendo")).toBe("They are studying English");
  });

  it("corta o e antes do -ing", () => {
    expect(frase("I", "write", "acontecendo")).toBe("I am writing English");
  });
});

describe("já aconteceu e ainda conta", () => {
  it("usa have, e has só na terceira pessoa", () => {
    expect(frase("I", "study", "ainda-conta")).toBe("I have studied English");
    expect(frase("he", "study", "ainda-conta")).toBe("He has studied English");
  });

  it("usa o particípio, que nem sempre é o passado", () => {
    expect(frase("I", "eat", "ainda-conta")).toBe("I have eaten English");
    expect(frase("she", "write", "ainda-conta")).toBe("She has written English");
    expect(frase("they", "go", "ainda-conta")).toBe("They have gone English");
  });
});

describe("o verbo to be, que não segue regra nenhuma", () => {
  it("muda de forma com cada sujeito no presente", () => {
    expect(frase("I", "be", "presente")).toBe("I am English");
    expect(frase("she", "be", "presente")).toBe("She is English");
    expect(frase("we", "be", "presente")).toBe("We are English");
  });

  it("vira was ou were no passado", () => {
    expect(frase("I", "be", "passado")).toBe("I was English");
    expect(frase("he", "be", "passado")).toBe("He was English");
    expect(frase("they", "be", "passado")).toBe("They were English");
  });

  it("volta a ser be depois do will", () => {
    expect(frase("she", "be", "futuro")).toBe("She will be English");
  });
});

describe("as formas isoladas", () => {
  it("sabe o passado e o particípio dos irregulares mais usados", () => {
    expect(passadoDe("go")).toBe("went");
    expect(participioDe("go")).toBe("gone");
    expect(passadoDe("eat")).toBe("ate");
    expect(participioDe("eat")).toBe("eaten");
    // put não muda nunca, e é por isso que confunde
    expect(passadoDe("put")).toBe("put");
    expect(participioDe("put")).toBe("put");
  });

  it("aplica as regras de escrita nos regulares", () => {
    expect(passadoDe("study")).toBe("studied");
    expect(passadoDe("stop")).toBe("stopped");
    expect(passadoDe("like")).toBe("liked");
  });
});

describe("a linha inteira", () => {
  it("devolve os cinco tempos na ordem do trilho", () => {
    const linha = linhaDoTempo("she", "work", "at home");
    expect(linha.map((f) => f.tempo)).toEqual([
      "passado",
      "ainda-conta",
      "presente",
      "acontecendo",
      "futuro",
    ]);
  });

  it("mantém o complemento intocado em todos os tempos", () => {
    // O que não muda é tão importante quanto o que muda
    for (const f of linhaDoTempo("she", "work", "at home")) {
      expect(f.texto).toContain("at home");
    }
  });

  it("não acende nada no presente, que é o ponto de partida", () => {
    expect(mudou("she", "work", "presente")).toEqual([]);
  });
});
