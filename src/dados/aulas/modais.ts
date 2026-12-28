import type { Aula } from "./tipos";

/**
 * Posso, devo, consigo.
 *
 * Os modais são os verbos mais fáceis de usar e os mais delicados de escolher.
 * Três regras valem para todos (sem -s, verbo cru, sem to) e são tratadas logo
 * na primeira aula; o resto do curso é sobre o tom: pedir, sugerir, mandar e
 * supor são coisas bem diferentes de ouvir.
 */

export const AULAS_MODAIS: Aula[] = [
  {
    id: "can-e-could",
    titulo: "can e could",
    resumo: "Conseguir, saber fazer e pedir com educação.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Can é o “posso” e o “consigo” do inglês. Ele vem antes do verbo, e traz três regras que valem para todos os modais: não ganha -s, deixa o verbo cru e não usa to.",
      },
      {
        tipo: "frase",
        en: "She can speak three languages.",
        pt: "Ela fala três línguas.",
        nota: "Em português a gente nem usa “consegue” aqui. Em inglês, saber fazer alguma coisa pede can.",
      },
      {
        tipo: "atencao",
        errado: "He cans to swim.",
        certo: "He can swim.",
        porque:
          "Dois erros de uma vez: can nunca ganha -s, nem com he, e nunca vem com to depois. É can + verbo cru, para qualquer dono.",
      },
      {
        tipo: "frase",
        en: "I can't find my keys.",
        pt: "Não consigo achar minhas chaves.",
      },
      {
        tipo: "comparar",
        pt: "Você pode me ajudar?",
        en: "Could you help me?",
        licao:
          "Can you help me? está certo, mas could you é mais gentil. É o “você poderia” do inglês, e funciona muito bem com quem você não conhece.",
      },
      {
        tipo: "escolha",
        pergunta: "Qual frase está certa?",
        opcoes: ["My son can to read.", "My son cans read.", "My son can read."],
        certa: 2,
        explica: "Can + verbo cru, sem to e sem -s. Vale para todos os donos.",
      },
    ],
  },
  {
    id: "should-e-must",
    titulo: "should e must",
    resumo: "A diferença entre sugerir e mandar.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Should é um conselho: “você deveria”. Must é uma obrigação: “você tem que”. Trocar um pelo outro muda bastante o que a pessoa ouve — e muita gente soa mandona sem querer.",
      },
      {
        tipo: "frase",
        en: "You should rest.",
        pt: "Você deveria descansar.",
      },
      {
        tipo: "frase",
        en: "You must wear a helmet.",
        pt: "Você tem que usar capacete.",
        nota: "Must aparece em regra, placa, lei. Entre amigos, soa forte demais.",
      },
      {
        tipo: "comparar",
        pt: "Eu tenho que acordar cedo amanhã.",
        en: "I have to wake up early tomorrow.",
        licao:
          "Na conversa do dia a dia, para obrigação, o inglês prefere have to. Must fica mais para regra escrita ou para algo que você mesma decidiu que é obrigatório.",
      },
      {
        tipo: "tabela",
        colunas: ["Quer dizer", "Use", "Exemplo"],
        linhas: [
          ["conselho", "should", "You should see a doctor."],
          ["obrigação do dia a dia", "have to", "I have to work today."],
          ["regra, ordem", "must", "You must stop here."],
          ["proibido", "mustn't / can't", "You can't smoke here."],
        ],
      },
      {
        tipo: "escolha",
        pergunta: "Sua amiga está com dor de cabeça há três dias. Você diz:",
        opcoes: ["You must see a doctor.", "You should see a doctor."],
        certa: 1,
        explica:
          "É um conselho de amiga, então should. Must soaria como ordem, como se ela não tivesse escolha.",
      },
    ],
  },
  {
    id: "might-e-may",
    titulo: "might e may",
    resumo: "O “talvez” que mora dentro do verbo.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Para dizer que algo pode acontecer, mas sem certeza, o inglês usa might ou may. É o nosso “talvez” ou “pode ser que” — só que dentro do verbo.",
      },
      {
        tipo: "frase",
        en: "It might rain later.",
        pt: "Pode ser que chova mais tarde.",
      },
      {
        tipo: "comparar",
        pt: "Talvez eu vá à festa.",
        en: "I might go to the party.",
        licao:
          "Em português o “talvez” fica na frente e o verbo muda para “vá”. Em inglês o talvez é o might, e o verbo continua cru: go.",
      },
      {
        tipo: "tabela",
        titulo: "Do mais certo ao menos certo",
        colunas: ["Certeza", "Use", "Exemplo"],
        linhas: [
          ["certeza", "will", "She will come."],
          ["provável", "should", "She should come."],
          ["talvez", "may / might", "She might come."],
          ["não vai", "won't", "She won't come."],
        ],
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Talvez a gente se atrase.”",
        pecas: ["late", "We", "be", "might"],
        resposta: ["We", "might", "be", "late"],
        explica: "Might + verbo cru. O to be cru é be: we might be late.",
      },
      {
        tipo: "ferramenta",
        qual: "linha-do-tempo",
        convite:
          "Na Linha do tempo, olhe a linha “amanhã”: will também é um modal. Repare que o verbo depois dele fica cru com qualquer dono, exatamente como depois de can, should e might.",
      },
    ],
  },
];
