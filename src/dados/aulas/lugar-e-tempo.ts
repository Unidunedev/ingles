import type { Aula } from "./tipos";

/**
 * in, on, at.
 *
 * Três palavras que o português resolve com um “em”. Não existe uma lógica
 * perfeita, mas existe uma imagem que acerta a maioria dos casos: in é dentro
 * (o maior), on é em cima (a superfície, o dia), at é o ponto exato (o lugar
 * marcado, a hora). Cada aula é uma dessas imagens, para lugar e para tempo.
 */

export const AULAS_LUGAR_E_TEMPO: Aula[] = [
  {
    id: "in-dentro",
    titulo: "in: dentro",
    resumo: "Dentro de um lugar, de um mês, de um ano, de uma parte do dia.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "In é o mais fácil de imaginar: dentro. Dentro de uma caixa, de uma cidade, de um país. No tempo, in vale para os períodos grandes, que têm muitos dias dentro: meses, anos, estações.",
      },
      {
        tipo: "frase",
        en: "I live in Brazil.",
        pt: "Eu moro no Brasil.",
      },
      {
        tipo: "frase",
        en: "My birthday is in June.",
        pt: "Meu aniversário é em junho.",
      },
      {
        tipo: "tabela",
        colunas: ["Para", "Exemplos"],
        linhas: [
          ["lugares fechados e áreas", "in the box, in the car, in Rio, in Brazil"],
          ["meses e anos", "in June, in 2026"],
          ["estações", "in the summer, in the winter"],
          ["partes do dia", "in the morning, in the afternoon, in the evening"],
        ],
        nota: "A exceção que mais aparece: at night, e não in the night.",
      },
      {
        tipo: "escolha",
        pergunta: "“Eu estudo de manhã.”",
        opcoes: ["I study on the morning.", "I study in the morning.", "I study at the morning."],
        certa: 1,
        explica: "Partes do dia usam in: in the morning, in the afternoon. A exceção é at night.",
      },
    ],
  },
  {
    id: "on-em-cima",
    titulo: "on: em cima",
    resumo: "Sobre uma superfície e nos dias.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "On é em cima, encostado numa superfície: na mesa, na parede, no chão. No tempo, on é para dias: dias da semana e datas.",
      },
      {
        tipo: "frase",
        en: "The book is on the table.",
        pt: "O livro está na mesa.",
      },
      {
        tipo: "frase",
        en: "I work at home on Mondays.",
        pt: "Eu trabalho em casa às segundas.",
        nota: "Com o dia da semana no plural, a frase fala de toda segunda-feira, como rotina.",
      },
      {
        tipo: "comparar",
        pt: "A foto está na parede. A água está no copo.",
        en: "The picture is on the wall. The water is in the glass.",
        licao:
          "Os dois são “no” em português. Mas a foto está encostada na superfície (on) e a água está dentro do copo (in). A imagem decide.",
      },
      {
        tipo: "tabela",
        colunas: ["Para", "Exemplos"],
        linhas: [
          ["superfícies", "on the table, on the wall, on the floor"],
          ["dias da semana", "on Monday, on Fridays"],
          ["datas", "on May 5th, on my birthday"],
          ["telas e transporte grande", "on TV, on the bus, on the plane"],
        ],
      },
      {
        tipo: "escolha",
        pergunta: "“A festa é no sábado.”",
        opcoes: [
          "The party is in Saturday.",
          "The party is on Saturday.",
          "The party is at Saturday.",
        ],
        certa: 1,
        explica: "Dia da semana é sempre on.",
      },
    ],
  },
  {
    id: "at-no-ponto",
    titulo: "at: no ponto exato",
    resumo: "O lugar marcado no mapa e a hora no relógio.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "At é um alfinete no mapa: um ponto exato, sem pensar se é dentro ou em cima. O lugar onde alguém está (at home, at work, at the bus stop) e, no tempo, a hora marcada.",
      },
      {
        tipo: "frase",
        en: "I will meet you at the station at seven o'clock.",
        pt: "Te encontro na estação às sete horas.",
      },
      {
        tipo: "tabela",
        colunas: ["Para", "Exemplos"],
        linhas: [
          ["pontos e endereços", "at home, at work, at school, at 25 Oak Street"],
          ["eventos", "at the party, at the concert"],
          ["horas", "at 7 o'clock, at noon, at midnight"],
          ["fixas", "at night, at the weekend (britânico)"],
        ],
      },
      {
        tipo: "comparar",
        pt: "Ela está no hospital.",
        en: "She is at the hospital.",
        licao:
          "At the hospital: ela está lá, naquele ponto. In the hospital aparece quando a ideia é estar dentro, internada. O ponto é o jeito mais comum de dizer.",
      },
      {
        tipo: "tabela",
        titulo: "Os três juntos, do maior para o menor",
        colunas: ["", "in", "on", "at"],
        linhas: [
          ["tempo", "in June", "on Monday", "at 9 o'clock"],
          ["lugar", "in São Paulo", "on Paulista Avenue", "at the museum"],
        ],
        nota: "Do maior para o mais exato: mês, dia, hora; cidade, rua, endereço.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Eu acordo às seis de manhã.”",
        pecas: ["in the morning", "at six", "wake up", "I"],
        resposta: ["I", "wake up", "at six", "in the morning"],
        explica: "A hora exata pede at; a parte do dia pede in. As duas convivem na mesma frase.",
      },
      {
        tipo: "ferramenta",
        qual: "raio-x",
        convite:
          "No Raio-x, escreva uma frase com hora, dia e mês. As expressões de tempo ficam amarelas, e dá para ver o in, o on e o at cada um no seu tamanho.",
      },
    ],
  },
];
