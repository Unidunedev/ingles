import type { Aula } from "./tipos";

/**
 * Dizer que não.
 *
 * A negativa é onde o inglês mostra o seu mecanismo mais importante: o verbo
 * de apoio. Quem entende que o ajudante carrega o tempo (e o -s) para de errar
 * negativa, pergunta e resposta curta de uma vez só.
 */

export const AULAS_NEGATIVA: Aula[] = [
  {
    id: "not-depois-do-to-be",
    titulo: "O not depois do am, is, are",
    resumo: "Com o to be, o not só entra depois dele.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Começando pelo caso mais fácil. Quando a frase já tem am, is, are, was ou were, basta colocar not logo depois. Nada mais muda.",
      },
      {
        tipo: "frase",
        en: "She is not tired.",
        pt: "Ela não está cansada.",
      },
      {
        tipo: "tabela",
        titulo: "As formas curtas, que são as que se ouvem",
        colunas: ["Longa", "Curta"],
        linhas: [
          ["I am not", "I'm not"],
          ["she is not", "she isn't"],
          ["they are not", "they aren't"],
          ["it was not", "it wasn't"],
          ["we were not", "we weren't"],
        ],
        nota: "Não existe “amn't”. Com I, a forma curta é sempre I'm not.",
      },
      {
        tipo: "comparar",
        pt: "Eu não estou com fome.",
        en: "I'm not hungry.",
        licao:
          "Em português o não vem antes do verbo. Em inglês, com o to be, ele vem depois: I'm not, isn't, aren't.",
      },
      {
        tipo: "escolha",
        pergunta: "“Eles não estão em casa.” Qual frase está certa?",
        opcoes: ["They not are at home.", "They aren't at home.", "They don't are at home."],
        certa: 1,
        explica:
          "Com o to be, o not vem logo depois do are: they are not, ou they aren't. Don't nunca se mistura com am, is ou are.",
      },
    ],
  },
  {
    id: "dont-e-doesnt",
    titulo: "don't e doesn't",
    resumo: "Os outros verbos precisam de um ajudante para negar.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Com os outros verbos, o not não pode entrar sozinho: ele precisa de um ajudante. No presente, o ajudante é do, e junto com o not vira don't. Para he, she e it, vira doesn't.",
      },
      {
        tipo: "frase",
        en: "I don't like coffee.",
        pt: "Eu não gosto de café.",
      },
      {
        tipo: "frase",
        en: "He doesn't work on Sundays.",
        pt: "Ele não trabalha aos domingos.",
        nota: "Olhe o work: está sem -s. O doesn't pegou o -s para ele, então o verbo principal volta a ficar cru.",
      },
      {
        tipo: "comparar",
        pt: "Ela trabalha. Ela não trabalha.",
        en: "She works. She doesn't work.",
        licao:
          "O -s muda de lugar. Na frase afirmativa ele está no verbo; na negativa ele foi para o ajudante (does + not). O verbo fica livre.",
      },
      {
        tipo: "atencao",
        errado: "She doesn't works here.",
        certo: "She doesn't work here.",
        porque:
          "É o erro mais comum da negativa: deixar o -s nos dois lugares. O -s aparece uma vez só por frase, e na negativa ele mora no doesn't.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Meu pai não bebe café.”",
        pecas: ["drink", "coffee", "doesn't", "My dad"],
        resposta: ["My dad", "doesn't", "drink", "coffee"],
        explica: "“My dad” equivale a he, então o ajudante é doesn't, e drink fica cru.",
      },
    ],
  },
  {
    id: "didnt-e-wont",
    titulo: "didn't e won't",
    resumo: "No passado e no futuro, o ajudante leva o tempo junto.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "No passado, o ajudante é did, e ele é o mesmo para todos os donos. A regra de ouro é a mesma do doesn't: o ajudante rouba o tempo, e o verbo principal volta a ficar cru.",
      },
      {
        tipo: "frase",
        en: "I didn't like the movie.",
        pt: "Eu não gostei do filme.",
      },
      {
        tipo: "atencao",
        errado: "We didn't went to the party.",
        certo: "We didn't go to the party.",
        porque:
          "O did já disse que é passado. Se o went também disser, o passado aparece duas vezes. Depois de didn't, sempre a forma do dicionário: go, see, have, like.",
      },
      {
        tipo: "texto",
        texto:
          "No futuro é ainda mais simples: will com not vira won't. E o verbo, como sempre depois de will, fica cru.",
      },
      {
        tipo: "frase",
        en: "She won't come tomorrow.",
        pt: "Ela não vai vir amanhã.",
      },
      {
        tipo: "tabela",
        titulo: "Um ajudante por tempo",
        colunas: ["Tempo", "Ajudante negado", "Exemplo"],
        linhas: [
          ["presente", "don't / doesn't", "I don't know."],
          ["passado", "didn't", "I didn't know."],
          ["futuro", "won't", "I won't know."],
          ["com to be", "not depois", "I'm not sure."],
        ],
        nota: "Repare no know: é o mesmo nas três primeiras linhas. Quem muda é só o ajudante.",
      },
      {
        tipo: "escolha",
        pergunta: "“Ela não viu a mensagem.” Como fica?",
        opcoes: [
          "She didn't saw the message.",
          "She didn't see the message.",
          "She doesn't saw the message.",
        ],
        certa: 1,
        explica: "Didn't carrega o passado, então o verbo fica cru: see, e não saw.",
      },
      {
        tipo: "ferramenta",
        qual: "raio-x",
        convite:
          "No Raio-x, escreva uma frase negativa e repare: o ajudante (don't, didn't, won't) e o verbo aparecem juntos em laranja, como uma ação só.",
      },
    ],
  },
];
