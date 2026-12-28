import type { Aula } from "./tipos";

/**
 * Maior, melhor, o melhor de todos.
 *
 * Comparar tem uma regra só, que depende do tamanho da palavra: curta ganha
 * -er e -est, comprida pede more e most. O erro clássico é usar as duas juntas
 * (“more cheaper”). E existem três irregulares que todo mundo usa todo dia:
 * good, bad e far.
 */

export const AULAS_COMPARAR: Aula[] = [
  {
    id: "curta-ganha-er",
    titulo: "Palavra curta ganha -er",
    resumo: "Mais barato, mais alto, maior: quando basta um -er e o than.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Para comparar duas coisas com uma palavra curta (de uma sílaba, como cheap, tall, big), o inglês cola -er no fim e usa than para o “do que”.",
      },
      {
        tipo: "frase",
        en: "My brother is taller than me.",
        pt: "Meu irmão é mais alto do que eu.",
      },
      {
        tipo: "tabela",
        titulo: "Os ajustes da escrita",
        colunas: ["Palavra", "Comparando", "Por quê"],
        linhas: [
          ["cheap", "cheaper", "só -er"],
          ["nice", "nicer", "já termina em e: só -r"],
          ["big", "bigger", "vogal + consoante: dobra"],
          ["happy", "happier", "termina em y: vira ier"],
        ],
        nota: "Palavras de duas sílabas que terminam em y (happy, easy, busy) também entram aqui.",
      },
      {
        tipo: "comparar",
        pt: "Este é mais barato do que aquele.",
        en: "This one is cheaper than that one.",
        licao:
          "O “mais” e o “barato” viram uma palavra só: cheaper. E o “do que” é than, sem “do”.",
      },
      {
        tipo: "escolha",
        pergunta: "“Hoje está mais quente do que ontem.”",
        opcoes: [
          "Today is more hot than yesterday.",
          "Today is hotter than yesterday.",
          "Today is hoter that yesterday.",
        ],
        certa: 1,
        explica: "Hot é curta: ganha -er e dobra o t (vogal + consoante). E o “do que” é than.",
      },
    ],
  },
  {
    id: "comprida-pede-more",
    titulo: "Palavra comprida pede more",
    resumo: "Mais caro, mais bonito, mais interessante: o more na frente.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Quando a palavra é comprida (duas sílabas ou mais, como expensive, beautiful, interesting), em vez de -er entra more na frente. A palavra fica inteira.",
      },
      {
        tipo: "frase",
        en: "This jacket is more expensive than that one.",
        pt: "Esta jaqueta é mais cara do que aquela.",
      },
      {
        tipo: "atencao",
        errado: "This one is more cheaper.",
        certo: "This one is cheaper.",
        porque:
          "More e -er são duas formas de dizer a mesma coisa. Usar as duas é como dizer “mais mais barato”. É uma ou outra, e quem escolhe é o tamanho da palavra.",
      },
      {
        tipo: "comparar",
        pt: "Este é mais barato, mas aquele é mais bonito.",
        en: "This one is cheaper, but that one is more beautiful.",
        licao:
          "As duas regras na mesma frase. Cheap é curta: cheaper. Beautiful é comprida: more beautiful.",
      },
      {
        tipo: "tabela",
        titulo: "Para o outro lado",
        colunas: ["Quer dizer", "Use", "Exemplo"],
        linhas: [
          ["menos", "less", "This is less expensive."],
          ["tão ... quanto", "as ... as", "She is as tall as me."],
          ["não tão ... quanto", "not as ... as", "It isn't as easy as it looks."],
        ],
      },
      {
        tipo: "escolha",
        pergunta: "“Esse livro é mais interessante.”",
        opcoes: [
          "This book is interestinger.",
          "This book is more interesting.",
          "This book is more interestinger.",
        ],
        certa: 1,
        explica: "Interesting é comprida: more interesting, e a palavra fica inteira.",
      },
    ],
  },
  {
    id: "o-campeao",
    titulo: "O campeão: -est e most",
    resumo: "O mais alto de todos, o melhor, o pior.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Para eleger o campeão de um grupo, a lógica é a mesma, com outras peças: the + -est para as curtas, the most para as compridas.",
      },
      {
        tipo: "tabela",
        colunas: ["Palavra", "Comparando", "O campeão"],
        linhas: [
          ["tall", "taller", "the tallest"],
          ["big", "bigger", "the biggest"],
          ["happy", "happier", "the happiest"],
          ["beautiful", "more beautiful", "the most beautiful"],
        ],
      },
      {
        tipo: "frase",
        en: "This is the best pizza in the city.",
        pt: "Esta é a melhor pizza da cidade.",
        nota: "Em português é “da cidade”; em inglês, in the city. O campeão é o melhor dentro de um grupo.",
      },
      {
        tipo: "tabela",
        titulo: "Os três irregulares do dia a dia",
        colunas: ["Em português", "Palavra", "Comparando", "O campeão"],
        linhas: [
          ["bom", "good", "better", "the best"],
          ["ruim", "bad", "worse", "the worst"],
          ["longe", "far", "farther", "the farthest"],
        ],
        nota: "Ninguém diz gooder. Esses três se decoram, e aparecem o tempo inteiro.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Ele é o aluno mais rápido da turma.”",
        pecas: ["in the class", "the fastest", "is", "He", "student"],
        resposta: ["He", "is", "the fastest", "student", "in the class"],
        explica: "Fast é curta: the fastest. E o “da turma” vira in the class.",
      },
      {
        tipo: "ferramenta",
        qual: "raio-x",
        convite:
          "No Raio-x, escreva uma comparação com uma palavra curta e outra com uma comprida. Repare que o -er fica grudado, e o more fica separado, na frente.",
      },
    ],
  },
];
