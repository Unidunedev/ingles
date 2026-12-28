import type { Aula } from "./tipos";

/**
 * Virar a frase do avesso.
 *
 * A gente pergunta mudando o tom de voz. O inglês pergunta mudando a ordem.
 * Depois da negativa, isto aqui fica fácil: o mesmo ajudante que nega é o que
 * pergunta — ele só muda de lugar e vai para a frente.
 */

export const AULAS_PERGUNTA: Aula[] = [
  {
    id: "o-to-be-vai-para-a-frente",
    titulo: "O to be vai para a frente",
    resumo: "Com am, is e are, perguntar é trocar dois pedaços de lugar.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Em português, “você está cansada” e “você está cansada?” têm as mesmas palavras na mesma ordem: quem pergunta é a entonação. Em inglês isso não basta. Com o to be, ele pula para antes do dono.",
      },
      {
        tipo: "comparar",
        pt: "Você está cansada?",
        en: "Are you tired?",
        licao:
          "You are tired vira Are you tired?. Mesmas palavras, ordem trocada. Sem a troca, soa como uma afirmação dita com dúvida.",
      },
      {
        tipo: "frase",
        en: "Is she your sister?",
        pt: "Ela é sua irmã?",
      },
      {
        tipo: "frase",
        en: "Were they at the party?",
        pt: "Eles estavam na festa?",
        nota: "Funciona igual no passado: was e were também vão para a frente.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Você está pronto?”",
        pecas: ["ready", "you", "Are"],
        resposta: ["Are", "you", "ready"],
        explica: "O are vem primeiro, depois o dono, depois o resto.",
      },
    ],
  },
  {
    id: "do-does-did",
    titulo: "do, does e did na frente",
    resumo: "Os outros verbos chamam o ajudante para perguntar.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Com os outros verbos acontece o mesmo que na negativa: entra um ajudante, e ele vai para a frente. Do no presente, does para he, she e it, did no passado.",
      },
      {
        tipo: "frase",
        en: "Do you like pizza?",
        pt: "Você gosta de pizza?",
      },
      {
        tipo: "frase",
        en: "Does he speak English?",
        pt: "Ele fala inglês?",
        nota: "O -s foi para o does. Por isso speak está cru, como na negativa.",
      },
      {
        tipo: "frase",
        en: "Did you sleep well?",
        pt: "Você dormiu bem?",
      },
      {
        tipo: "atencao",
        errado: "Did you saw the game?",
        certo: "Did you see the game?",
        porque:
          "É a mesma regra da negativa: o ajudante carrega o tempo, e o verbo fica cru. Did já disse que é passado.",
      },
      {
        tipo: "tabela",
        titulo: "Respostas curtas",
        colunas: ["Pergunta", "Sim", "Não"],
        linhas: [
          ["Do you work here?", "Yes, I do.", "No, I don't."],
          ["Does she know?", "Yes, she does.", "No, she doesn't."],
          ["Did they call?", "Yes, they did.", "No, they didn't."],
        ],
        nota: "Responder só “yes” é correto, mas soa seco. A resposta curta repete o ajudante, e é ela que deixa a conversa natural.",
      },
      {
        tipo: "escolha",
        pergunta: "“Sua mãe mora aqui?” Qual pergunta está certa?",
        opcoes: ["Does your mom live here?", "Do your mom lives here?", "Your mom lives here?"],
        certa: 0,
        explica:
          "“Your mom” equivale a she, então o ajudante é does, e live fica cru. A terceira opção até se entende, mas é afirmação com cara de surpresa.",
      },
    ],
  },
  {
    id: "what-where-when",
    titulo: "what, where, when e companhia",
    resumo: "A palavra da pergunta vem primeiro, e o resto segue a mesma troca.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Para perguntar o quê, onde, quando, a palavra da pergunta vai na frente de tudo. Depois dela vem exatamente a mesma pergunta que você já sabe montar: ajudante, dono, verbo.",
      },
      {
        tipo: "tabela",
        colunas: ["Em português", "Palavra", "Exemplo"],
        linhas: [
          ["o quê", "what", "What do you want?"],
          ["onde", "where", "Where do you live?"],
          ["quando", "when", "When did you arrive?"],
          ["por quê", "why", "Why are you sad?"],
          ["como", "how", "How did you do that?"],
          ["quem", "who", "Who did you call?"],
        ],
      },
      {
        tipo: "frase",
        en: "Where did you go?",
        pt: "Aonde você foi?",
      },
      {
        tipo: "comparar",
        pt: "O que você fez ontem?",
        en: "What did you do yesterday?",
        licao:
          "Repare nos dois do: o did é o ajudante que pergunta no passado, e o do é o verbo fazer, cru. Parece repetido, mas cada um tem uma função.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Onde ela trabalha?”",
        pecas: ["work", "she", "Where", "does"],
        resposta: ["Where", "does", "she", "work"],
        explica: "Palavra da pergunta, ajudante, dono e verbo cru. É sempre essa a fila.",
      },
      {
        tipo: "ferramenta",
        qual: "raio-x",
        convite:
          "No Raio-x, escreva uma pergunta e a mesma frase como afirmação. As cores mostram que as peças são as mesmas: só a ordem mudou.",
      },
    ],
  },
];
