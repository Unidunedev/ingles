import type { Aula } from "./tipos";

/**
 * O que ainda vem.
 *
 * O futuro é o tempo mais fácil de montar: o verbo não muda nunca. O que
 * confunde é a escolha entre will e going to, e a regra que resolve cabe numa
 * frase — decidiu agora ou já estava planejado?
 */

export const AULAS_FUTURO: Aula[] = [
  {
    id: "will-na-frente",
    titulo: "Um will na frente",
    resumo: "O futuro mais simples do inglês: will mais o verbo cru.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Para falar do futuro, coloque will antes do verbo. O verbo fica do jeito do dicionário, sem -s, sem -ed, sem nada — e will é o mesmo para todos os donos.",
      },
      {
        tipo: "frase",
        en: "We will travel tomorrow.",
        pt: "Nós vamos viajar amanhã.",
      },
      {
        tipo: "comparar",
        pt: "Eu viajarei, ela viajará, eles viajarão.",
        en: "I will travel, she will travel, they will travel.",
        licao:
          "Em português o verbo muda a terminação. Em inglês ele nem se mexe: quem carrega o futuro é o will, sempre na frente.",
      },
      {
        tipo: "frase",
        en: "I'll call you later.",
        pt: "Eu te ligo mais tarde.",
        nota: "Na conversa, will quase sempre vira 'll grudado no dono: I'll, you'll, she'll, we'll. Toque nas peças: o I continua azul e o 'll é a ação.",
      },
      {
        tipo: "atencao",
        errado: "She will works tomorrow.",
        certo: "She will work tomorrow.",
        porque:
          "Depois de will o verbo fica cru, mesmo com he, she e it. O -s do presente não tem vez aqui: will já resolveu o tempo da frase.",
      },
      {
        tipo: "escolha",
        pergunta: "“Ele vai te ajudar.” Qual frase está certa?",
        opcoes: ["He will helps you.", "He will help you.", "He wills help you."],
        certa: 1,
        explica: "Will nunca muda e o verbo depois dele fica cru: he will help.",
      },
    ],
  },
  {
    id: "going-to",
    titulo: "going to, o futuro que já tem plano",
    resumo: "O “vou fazer” que já estava decidido antes da conversa.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "O segundo futuro é o going to, e ele é muito parecido com o nosso “vou fazer”. Ele é montado com o to be, então muda com o dono: I am going to, she is going to, they are going to.",
      },
      {
        tipo: "frase",
        en: "I am going to study tonight.",
        pt: "Eu vou estudar hoje à noite.",
      },
      {
        tipo: "tabela",
        colunas: ["Dono", "Montagem", "Frase"],
        linhas: [
          ["I", "am going to", "I am going to cook"],
          ["he / she / it", "is going to", "She is going to cook"],
          ["you / we / they", "are going to", "They are going to cook"],
        ],
        nota: "Na fala rápida, going to vira “gonna”. Vale reconhecer quando ouvir, mas na escrita fica going to.",
      },
      {
        tipo: "frase",
        en: "Look at the sky. It is going to rain.",
        pt: "Olha o céu. Vai chover.",
        nota: "Going to também serve quando a pista já está na frente de todo mundo: as nuvens dizem que vai chover.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Eles vão comprar um carro.”",
        pecas: ["going to", "a car", "They", "buy", "are"],
        resposta: ["They", "are", "going to", "buy", "a car"],
        explica: "They pede are, e depois de going to o verbo fica cru: buy.",
      },
    ],
  },
  {
    id: "will-ou-going-to",
    titulo: "will ou going to?",
    resumo: "Decidiu agora ou já estava planejado: essa pergunta resolve.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "As duas formas falam do futuro, e muita gente acha que tanto faz. Quase sempre dá para entender, mas existe um jeito que soa natural, e a regra cabe numa pergunta: você decidiu isso agora, ou já estava decidido?",
      },
      {
        tipo: "tabela",
        colunas: ["Situação", "Use", "Exemplo"],
        linhas: [
          ["Decidiu agora, na conversa", "will", "I will get it!"],
          ["Promessa ou oferta", "will", "I will help you."],
          ["Plano feito antes", "going to", "I am going to visit my mom."],
          ["A pista está na frente", "going to", "It is going to rain."],
        ],
      },
      {
        tipo: "comparar",
        pt: "— O telefone está tocando! — Deixa, eu atendo.",
        en: "The phone is ringing! I will get it.",
        licao:
          "Ninguém planejou atender o telefone: a decisão nasceu agora. Por isso will. Se você dissesse “I am going to get it”, soaria como se já soubesse que ele ia tocar.",
      },
      {
        tipo: "frase",
        en: "We are going to move next month.",
        pt: "Nós vamos nos mudar no mês que vem.",
        nota: "Mudança de casa não se decide no meio da frase: já tem plano, então going to.",
      },
      {
        tipo: "escolha",
        pergunta: "Sua amiga diz que está com frio. Você levanta e responde:",
        opcoes: ["I am going to close the window.", "I will close the window."],
        certa: 1,
        explica:
          "Você decidiu na hora, por causa do que ela disse. Isso é will. Going to ficaria para algo que você já pretendia fazer antes.",
      },
      {
        tipo: "ferramenta",
        qual: "linha-do-tempo",
        convite:
          "Na Linha do tempo, escolha um verbo e compare a linha “sempre” com a linha “amanhã”. Troque o dono de I para she: no presente aparece o -s, no futuro nada muda além do will na frente.",
      },
    ],
  },
];
