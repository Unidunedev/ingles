import { describe, expect, it } from "vitest";

import { analisar, fatiar } from "./analise";
import type { Funcao } from "./funcoes";

/** Atalho: devolve a frase como "palavra:funcao palavra:funcao…" para ler fácil. */
function mapa(frase: string): string {
  return analisar(frase)
    .filter((p) => !p.pontuacao)
    .map((p) => `${p.texto}:${p.funcao}`)
    .join(" ");
}

function funcaoDe(frase: string, palavra: string): Funcao | undefined {
  return analisar(frase).find((p) => p.texto.toLowerCase() === palavra.toLowerCase())?.funcao;
}

describe("fatiar", () => {
  it("separa a contração de sujeito e verbo", () => {
    // Ver "I" azul e "'m" laranja ensina que I'm é I + am
    expect(fatiar("I'm happy")).toEqual(["I", "'m", "happy"]);
    expect(fatiar("She's working")).toEqual(["She", "'s", "working"]);
    expect(fatiar("We'll go")).toEqual(["We", "'ll", "go"]);
  });

  it("mantém a contração negativa inteira", () => {
    // did + not são a mesma ação, então não faz sentido separar
    expect(fatiar("I didn't go")).toEqual(["I", "didn't", "go"]);
    expect(fatiar("She can't swim")).toEqual(["She", "can't", "swim"]);
  });

  it("separa a pontuação das palavras", () => {
    expect(fatiar("Hello, world!")).toEqual(["Hello", ",", "world", "!"]);
  });

  it("aguenta frase vazia", () => {
    expect(fatiar("   ")).toEqual([]);
    expect(analisar("")).toEqual([]);
  });
});

describe("analisar", () => {
  it("pinta a frase mais simples de todas", () => {
    expect(mapa("I drink coffee")).toBe("I:quem drink:acao coffee:oque");
  });

  it("junta o verbo composto numa coisa só", () => {
    expect(mapa("She will travel tomorrow")).toBe("She:quem will:acao travel:acao tomorrow:quando");
  });

  it("junta a negativa ao verbo", () => {
    expect(mapa("I didn't like the movie")).toBe(
      "I:quem didn't:acao like:acao the:resto movie:oque",
    );
  });

  it("aguenta três palavras de verbo", () => {
    const m = mapa("They have been working here");
    expect(m).toContain("have:acao");
    expect(m).toContain("been:acao");
    expect(m).toContain("working:acao");
  });

  it("marca o verbo principal dentro do grupo", () => {
    const pecas = analisar("She will watch a movie");
    expect(pecas.find((p) => p.nucleo)?.texto).toBe("watch");
  });

  it("entende o going to do futuro", () => {
    const m = mapa("I am going to study tonight");
    expect(m).toContain("going:acao");
    expect(m).toContain("to:acao");
    expect(m).toContain("study:acao");
    expect(m).toContain("tonight:quando");
  });

  it("pinta o conector de cola", () => {
    expect(funcaoDe("I was tired because I worked a lot", "because")).toBe("cola");
    expect(funcaoDe("She tried but she failed", "but")).toBe("cola");
  });

  it("acha expressão de tempo de duas palavras", () => {
    const pecas = analisar("I study every day");
    expect(pecas.filter((p) => p.funcao === "quando").map((p) => p.texto)).toEqual([
      "every",
      "day",
    ]);
  });

  it("não confunde o this de tempo com o this de sujeito", () => {
    expect(funcaoDe("This is my house", "This")).toBe("quem");
    const pecas = analisar("I called her last week");
    expect(pecas.filter((p) => p.funcao === "quando").map((p) => p.texto)).toEqual([
      "last",
      "week",
    ]);
  });

  it("separa quem faz de quem recebe pela posição", () => {
    expect(mapa("The teacher helped the students")).toBe(
      "The:resto teacher:quem helped:acao the:resto students:oque",
    );
  });

  it("entende pronome objeto depois do verbo", () => {
    expect(funcaoDe("She called me", "me")).toBe("oque");
    expect(funcaoDe("I saw them", "them")).toBe("oque");
  });

  it("deixa o advérbio de frequência como quando, no meio do verbo", () => {
    // "never" diz quando (nunca), e o lugar dele é entre o apoio e o verbo —
    // ver isso pintado ensina a posição, que é uma regra que ninguém explica.
    const pecas = analisar("I will never forget this");
    expect(pecas.find((p) => p.texto === "never")?.funcao).toBe("quando");
    expect(pecas.find((p) => p.texto === "will")?.funcao).toBe("acao");
    expect(pecas.find((p) => p.texto === "forget")?.funcao).toBe("acao");
  });

  it("tira do grupo verbal o advérbio que não é de tempo", () => {
    const pecas = analisar("I would really like that");
    expect(pecas.find((p) => p.texto === "really")?.funcao).toBe("resto");
    expect(pecas.find((p) => p.texto === "would")?.funcao).toBe("acao");
    expect(pecas.find((p) => p.texto === "like")?.funcao).toBe("acao");
  });

  it("pinta a contração separada com as duas cores certas", () => {
    const pecas = analisar("I'm learning English");
    expect(pecas[0]).toMatchObject({ texto: "I", funcao: "quem" });
    expect(pecas[1]).toMatchObject({ texto: "'m", funcao: "acao" });
    expect(pecas[2]).toMatchObject({ texto: "learning", funcao: "acao" });
  });

  it("deixa artigo e preposição na cor normal", () => {
    const pecas = analisar("The book is on the table");
    expect(pecas.find((p) => p.texto === "The")?.funcao).toBe("resto");
    expect(pecas.find((p) => p.texto === "on")?.funcao).toBe("resto");
  });

  it("aguenta frase com duas orações", () => {
    const m = mapa("She studies English and he works at home");
    expect(m).toContain("studies:acao");
    expect(m).toContain("and:cola");
    expect(m).toContain("works:acao");
    expect(m).toContain("he:quem");
  });

  it("nunca deixa pedaço sem função", () => {
    const frases = [
      "Supercalifragilistic zorblax quibberwock",
      "Why?",
      "...",
      "Do you like it?",
      "There are three cats in the garden",
    ];
    for (const f of frases) {
      for (const p of analisar(f)) expect(p.funcao).toBeTruthy();
    }
  });

  it("mantém o texto original, com maiúscula e pontuação", () => {
    const pecas = analisar("She didn't go, but I did!");
    expect(pecas.map((p) => p.texto).join(" ")).toBe("She didn't go , but I did !");
  });
});

describe("expressões de tempo com preposição", () => {
  it("recomeça a posição a cada frase", () => {
    expect(funcaoDe("I had a dog. There was a cat in the street.", "There")).toBe("quem");
    expect(funcaoDe("Look at the sky. It is going to rain.", "It")).toBe("quem");
  });

  it("recomeça a posição depois da cola", () => {
    expect(funcaoDe("I'm happy because you are here", "you")).toBe("quem");
    expect(funcaoDe("This one is cheap, but that one is beautiful", "that")).toBe("quem");
  });

  it("acha o dono da pergunta depois do ajudante", () => {
    expect(mapa("Did you sleep well?")).toBe("Did:acao you:quem sleep:acao well:oque");
    expect(funcaoDe("Where did you go?", "you")).toBe("quem");
    expect(funcaoDe("Where did you go?", "Where")).toBe("resto");
    expect(funcaoDe("Does your mom live here?", "mom")).toBe("quem");
    expect(funcaoDe("Are you tired?", "you")).toBe("quem");
    expect(funcaoDe("Have you ever been to Japan?", "ever")).toBe("resto");
  });

  it("pinta a palavrinha do phrasal verb junto com a ação", () => {
    expect(mapa("I gave up")).toBe("I:quem gave:acao up:acao");
    expect(funcaoDe("Can you turn it off?", "off")).toBe("acao");
    expect(funcaoDe("Can you turn it off?", "it")).toBe("oque");
  });

  it("pinta a hora e o ago de quando", () => {
    expect(funcaoDe("I wake up at six", "six")).toBe("quando");
    expect(funcaoDe("I lived there five years ago", "years")).toBe("quando");
  });

  it("entende as colas e os quandos de duas palavras", () => {
    const depois = analisar("After that, I went home.");
    expect(depois.slice(0, 2).map((p) => p.funcao)).toEqual(["cola", "cola"]);
    expect(funcaoDe("First, I made coffee.", "First")).toBe("cola");
    expect(funcaoDe("This is the first time.", "first")).not.toBe("cola");
    expect(funcaoDe("She is working right now.", "right")).toBe("quando");
    expect(funcaoDe("I'll see you at seven o'clock.", "o'clock")).toBe("quando");
  });

  it("pinta on Mondays e in the morning de quando", () => {
    const pecas = analisar("I work at home on Mondays in the morning");
    const quando = pecas.filter((p) => p.funcao === "quando").map((p) => p.texto);
    expect(quando).toEqual(["on", "Mondays", "in", "the", "morning"]);
  });

  it("não confunde at home com tempo", () => {
    const pecas = analisar("I work at home");
    expect(pecas.find((p) => p.texto === "at")?.funcao).toBe("resto");
    expect(pecas.find((p) => p.texto === "home")?.funcao).toBe("oque");
  });

  it("entende for ten years", () => {
    const pecas = analisar("I have lived here for ten years");
    const quando = pecas.filter((p) => p.funcao === "quando").map((p) => p.texto);
    expect(quando).toEqual(["for", "ten", "years"]);
  });
});

describe("pronomes que confundem", () => {
  it("mantém she como quem faz também na segunda oração", () => {
    const pecas = analisar("She hasn't finished her homework because she was watching a movie.");
    const quem = pecas.filter((p) => p.funcao === "quem").map((p) => p.texto);
    expect(quem).toEqual(["She", "she"]);
  });

  it("separa her possessivo de her objeto", () => {
    expect(funcaoDe("She finished her homework", "her")).toBe("resto");
    expect(funcaoDe("I called her", "her")).toBe("oque");
  });

  it("não deixa he e they virarem objeto no fim da frase", () => {
    expect(funcaoDe("I know he works here", "he")).toBe("quem");
    expect(funcaoDe("The movie ended and they left", "they")).toBe("quem");
  });
});

describe("palavras que são conector e tempo ao mesmo tempo", () => {
  it("trata since 2020 como quando", () => {
    const pecas = analisar("She has been working here since 2020.");
    const quando = pecas.filter((p) => p.funcao === "quando").map((p) => p.texto);
    expect(quando).toEqual(["since", "2020"]);
  });

  it("trata since I was a kid como cola", () => {
    expect(funcaoDe("I have lived here since I was a kid", "since")).toBe("cola");
  });

  it("entende in 2026 e until Friday", () => {
    expect(
      analisar("I will travel in 2026")
        .filter((p) => p.funcao === "quando")
        .map((p) => p.texto),
    ).toEqual(["in", "2026"]);
    expect(
      analisar("Wait until Friday")
        .filter((p) => p.funcao === "quando")
        .map((p) => p.texto),
    ).toEqual(["until", "Friday"]);
  });
});
