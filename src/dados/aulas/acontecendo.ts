import type { Aula } from "./tipos";

/**
 * O que está acontecendo agora.
 *
 * O -ing parece o nosso gerúndio, e por isso é tão fácil de usar quanto de
 * usar demais. A aula tem três partes: montar, separar do presente simples, e
 * os verbos que simplesmente não aceitam -ing.
 */

export const AULAS_ACONTECENDO: Aula[] = [
  {
    id: "to-be-mais-ing",
    titulo: "am, is, are + -ing",
    resumo: "A ação que está acontecendo enquanto se fala.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Para dizer que algo está acontecendo agora, o inglês junta duas peças: o to be (am, is, are) e o verbo com -ing. As duas são obrigatórias. É o nosso “estou fazendo”.",
      },
      {
        tipo: "frase",
        en: "She is working right now.",
        pt: "Ela está trabalhando agora.",
      },
      {
        tipo: "atencao",
        errado: "She working right now.",
        certo: "She is working right now.",
        porque:
          "Sem o is, a frase fica sem verbo de verdade. O -ing sozinho não segura a frase: ele precisa do am, is ou are na frente, como o nosso “está”.",
      },
      {
        tipo: "tabela",
        titulo: "Os ajustes do -ing",
        colunas: ["Termina em", "Faz assim", "Exemplos"],
        linhas: [
          ["e", "tira o e", "make → making, write → writing"],
          ["ie", "vira y", "lie → lying, die → dying"],
          ["vogal + consoante, curto", "dobra", "run → running, sit → sitting"],
          ["qualquer outra coisa", "só -ing", "read → reading, play → playing"],
        ],
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Nós estamos assistindo a um filme.”",
        pecas: ["watching", "We", "a movie", "are"],
        resposta: ["We", "are", "watching", "a movie"],
        explica: "We pede are, e o verbo ganha -ing: watching.",
      },
    ],
  },
  {
    id: "agora-ou-sempre",
    titulo: "Agora ou sempre?",
    resumo: "Quando usar o -ing e quando usar o presente simples.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "O inglês tem dois presentes e eles não se misturam. O simples fala do que é rotina ou verdade. O com -ing fala do que está acontecendo neste momento, ou nestes dias, e vai acabar.",
      },
      {
        tipo: "comparar",
        pt: "Eu trabalho num banco. Hoje estou trabalhando de casa.",
        en: "I work at a bank. Today I am working from home.",
        licao:
          "O emprego é rotina: work. Trabalhar de casa hoje é temporário: am working. As duas frases estão no presente, mas contam coisas diferentes.",
      },
      {
        tipo: "tabela",
        colunas: ["Pista", "Tempo", "Exemplo"],
        linhas: [
          ["every day, usually, always", "simples", "I usually drink tea."],
          ["now, right now, today", "-ing", "I am drinking coffee now."],
          ["these days, this week", "-ing", "She is studying a lot this week."],
        ],
        nota: "As palavras amarelas da frase quase sempre entregam qual dos dois usar.",
      },
      {
        tipo: "frase",
        en: "He usually walks to the office, but today he is taking the bus.",
        pt: "Ele costuma ir a pé para o escritório, mas hoje está pegando o ônibus.",
      },
      {
        tipo: "escolha",
        pergunta: "Sua amiga liga e pergunta o que você está fazendo. Você responde:",
        opcoes: ["I cook dinner.", "I am cooking dinner."],
        certa: 1,
        explica:
          "Está acontecendo agora, enquanto vocês falam: am cooking. “I cook dinner” quer dizer que cozinhar o jantar é seu costume.",
      },
    ],
  },
  {
    id: "verbos-sem-ing",
    titulo: "Os verbos que não aceitam -ing",
    resumo: "Querer, saber, gostar: os verbos de estado ficam no simples.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Alguns verbos não são ações, são estados: querer, precisar, saber, gostar, entender, acreditar, ter (no sentido de possuir). Eles quase nunca ganham -ing, mesmo quando em português a gente diria “estou querendo”.",
      },
      {
        tipo: "atencao",
        errado: "I am wanting a coffee.",
        certo: "I want a coffee.",
        porque:
          "Querer não é uma ação que começa e termina: é um estado. Por isso fica no presente simples, mesmo sendo agora.",
      },
      {
        tipo: "tabela",
        colunas: ["Em português", "Verbo", "Exemplo"],
        linhas: [
          ["querer", "want", "I want water."],
          ["precisar", "need", "She needs help."],
          ["saber, conhecer", "know", "I know the answer."],
          ["entender", "understand", "Do you understand?"],
          ["gostar, amar", "like / love", "We love this song."],
          ["ter (possuir)", "have", "They have two kids."],
        ],
      },
      {
        tipo: "comparar",
        pt: "Estou entendendo agora!",
        en: "I understand now!",
        licao:
          "Em português o gerúndio soa natural. Em inglês, entender é estado: fica understand, e o now basta para dizer que é agora.",
      },
      {
        tipo: "escolha",
        pergunta: "Qual frase soa natural?",
        opcoes: ["I am knowing her.", "I know her.", "I knowing her."],
        certa: 1,
        explica: "Know é estado, então fica no simples: I know her.",
      },
      {
        tipo: "ferramenta",
        qual: "linha-do-tempo",
        convite:
          "Na Linha do tempo, compare a linha “sempre” com a linha “agora, neste instante”. Faça com work e depois com want: com want, a forma com -ing simplesmente não soa natural.",
      },
    ],
  },
];
