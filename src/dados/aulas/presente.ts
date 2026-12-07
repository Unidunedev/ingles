import type { Aula } from "./tipos";

/**
 * O que é sempre verdade.
 *
 * O presente simples é o tempo mais usado e o que mais denuncia iniciante, por
 * causa de uma letra só: o -s do he/she/it. Vale tratar essa letra como o
 * assunto principal da aula, e não como um detalhe no fim.
 */

export const AULAS_PRESENTE: Aula[] = [
  {
    id: "o-verbo-cru",
    titulo: "O verbo cru",
    resumo: "Na maioria das vezes, o verbo fica como está no dicionário.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "O presente simples serve para rotina e para fato: o que você faz sempre, o que é verdade sobre o mundo. E ele é quase todo feito de verbos sem nenhuma mudança.",
      },
      {
        tipo: "frase",
        en: "I work from home.",
        pt: "Eu trabalho de casa.",
      },
      {
        tipo: "frase",
        en: "They live in Brazil.",
        pt: "Eles moram no Brasil.",
        nota: "Work e live estão exatamente como aparecem no dicionário. Nenhuma terminação, nenhuma conjugação.",
      },
      {
        tipo: "comparar",
        pt: "Eu trabalho, você trabalha, nós trabalhamos.",
        en: "I work, you work, we work.",
        licao:
          "Em português o verbo muda três vezes. Em inglês é a mesma palavra nas três — e essa é a boa notícia deste tempo.",
      },
      {
        tipo: "escolha",
        pergunta: "“Nós estudamos inglês.” Como fica o verbo?",
        opcoes: ["We studies English.", "We study English.", "We studying English."],
        certa: 1,
        explica: "We não mexe no verbo. Study fica cru, do jeito do dicionário.",
      },
    ],
  },
  {
    id: "o-s-solitario",
    titulo: "O -s do he, she e it",
    resumo: "A exceção que vale para três donos e mais ninguém.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Agora a única mudança do tempo inteiro. Quando o dono é he, she ou it, o verbo ganha um -s no fim. Só esses três. Mais ninguém.",
      },
      {
        tipo: "tabela",
        colunas: ["Dono", "Verbo", "Frase"],
        linhas: [
          ["I", "work", "I work"],
          ["you", "work", "You work"],
          ["he / she / it", "works", "She works"],
          ["we", "work", "We work"],
          ["they", "work", "They work"],
        ],
        nota: "Uma linha diferente de cinco. É por isso que esse -s escapa tanto: a pessoa acerta quatro vezes e erra na quinta.",
      },
      {
        tipo: "frase",
        en: "He works every day, but I work on weekends.",
        pt: "Ele trabalha todo dia, mas eu trabalho nos fins de semana.",
        nota: "A mesma ação na mesma frase, com e sem o -s. Toque nas duas peças laranja e compare.",
      },
      {
        tipo: "atencao",
        errado: "She work at a hospital.",
        certo: "She works at a hospital.",
        porque:
          "É o erro que mais denuncia quem está começando — e some com repetição, não com explicação. Sempre que o dono for he, she ou it, procure o -s antes de terminar a frase.",
      },
      {
        tipo: "escolha",
        pergunta: "Qual frase está certa?",
        opcoes: [
          "My brother live in Rio.",
          "My brother lives in Rio.",
          "My brother living in Rio.",
        ],
        certa: 1,
        explica:
          "“My brother” é uma pessoa só: equivale a he. Então o verbo leva -s. Vale treinar essa troca — todo substantivo singular funciona como he, she ou it.",
      },
    ],
  },
  {
    id: "watches-studies-goes",
    titulo: "watches, studies, goes",
    resumo: "Quando o -s vira -es ou -ies.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Alguns verbos mudam um pouco mais na hora de receber esse -s, e o motivo é sempre o mesmo: a palavra ficaria impossível de falar sem o ajuste.",
      },
      {
        tipo: "tabela",
        colunas: ["Termina em", "Vira", "Exemplos"],
        linhas: [
          ["s, sh, ch, x, o", "-es", "watches, goes, does, fixes"],
          ["consoante + y", "-ies", "studies, tries, flies"],
          ["vogal + y", "-s normal", "plays, says, buys"],
          ["qualquer outra coisa", "-s", "works, lives, likes"],
        ],
      },
      {
        tipo: "frase",
        en: "She watches a movie and studies English.",
        pt: "Ela assiste a um filme e estuda inglês.",
      },
      {
        tipo: "comparar",
        pt: "Ele brinca com o cachorro.",
        en: "He plays with the dog.",
        licao:
          "Play termina em vogal mais y, então é só -s: plays. Já study tem consoante antes do y, e vira studies.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Minha irmã vai ao parque.”",
        pecas: ["the park", "sister", "goes", "My", "to"],
        resposta: ["My", "sister", "goes", "to", "the park"],
        explica:
          "Go termina em o, então ganha -es: goes. E “my sister” é uma pessoa só, o que pede a forma com -s.",
      },
      {
        tipo: "ferramenta",
        qual: "linha-do-tempo",
        convite:
          "Na Linha do tempo, troque o dono de I para he e veja o -s aparecer sozinho. Fazer isso com cinco ou seis verbos diferentes ensina mais do que decorar a tabela.",
      },
    ],
  },
];
