import type { Aula } from "./tipos";

/**
 * Os verbos que mudam de sentido.
 *
 * Phrasal verb é verbo + palavrinha, e o significado é do conjunto: traduzir
 * pedaço por pedaço não funciona. A aula não tenta listar centenas: mostra a
 * ideia, os mais comuns do dia a dia, e a única regra de posição que vale a
 * pena decorar (onde entra o it).
 */

export const AULAS_PHRASAL: Aula[] = [
  {
    id: "a-palavrinha-muda-tudo",
    titulo: "A palavrinha muda tudo",
    resumo: "Por que give up não tem nada a ver com dar.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Um phrasal verb é um verbo comum com uma palavrinha atrás (up, out, on, off, back...). Juntos, eles viram outro verbo, com outro sentido. Give é dar; give up é desistir. Não dá para chegar em um a partir do outro.",
      },
      {
        tipo: "frase",
        en: "I gave up.",
        pt: "Eu desisti.",
      },
      {
        tipo: "comparar",
        pt: "Estou procurando minhas chaves.",
        en: "I am looking for my keys.",
        licao:
          "Look é olhar; look for é procurar. Quem traduz palavra por palavra entende “olhando para”, e a frase perde o sentido.",
      },
      {
        tipo: "tabela",
        colunas: ["Em português", "Verbo", "Phrasal"],
        linhas: [
          ["desistir", "give (dar)", "give up"],
          ["procurar", "look (olhar)", "look for"],
          ["descobrir", "find (achar)", "find out"],
          ["continuar", "go (ir)", "go on"],
          ["resolver, dar certo", "work (trabalhar)", "work out"],
        ],
        nota: "A palavrinha muda o verbo inteiro. Por isso vale aprender o conjunto como uma palavra nova.",
      },
      {
        tipo: "escolha",
        pergunta: "“She found out the truth.” O que aconteceu?",
        opcoes: [
          "Ela achou a verdade lá fora.",
          "Ela descobriu a verdade.",
          "Ela perdeu a verdade.",
        ],
        certa: 1,
        explica: "Find out é descobrir. O out não tem nada a ver com “fora” aqui.",
      },
    ],
  },
  {
    id: "os-do-dia-a-dia",
    titulo: "Os do dia a dia",
    resumo: "Acordar, levantar, ligar, desligar: a rotina inteira é feita deles.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Boa parte dos phrasal verbs que aparecem todo dia descrevem a rotina. Aprender esses primeiro dá um retorno enorme, porque eles estão em toda conversa.",
      },
      {
        tipo: "frase",
        en: "I wake up at six and get up at seven.",
        pt: "Eu acordo às seis e levanto às sete.",
        nota: "Wake up é abrir os olhos; get up é sair da cama. Em português são dois verbos diferentes, e em inglês também.",
      },
      {
        tipo: "tabela",
        colunas: ["Em português", "Phrasal", "Exemplo"],
        linhas: [
          ["ligar (aparelho)", "turn on", "Turn on the light."],
          ["desligar", "turn off", "Turn off the TV."],
          ["buscar alguém", "pick up", "I will pick up the kids."],
          ["retornar a ligação", "call back", "I will call you back."],
          ["sair (para se divertir)", "go out", "We went out last night."],
          ["vestir", "put on", "Put on your jacket."],
        ],
      },
      {
        tipo: "comparar",
        pt: "Eu te ligo de volta.",
        en: "I will call you back.",
        licao:
          "O back é o “de volta”, e aqui ele faz sentido literal. Nem todos são misteriosos: alguns dão para adivinhar, outros não.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Ela desligou o computador.”",
        pecas: ["the computer", "turned off", "She"],
        resposta: ["She", "turned off", "the computer"],
        explica:
          "Turn off no passado é turned off: o -ed vai para o verbo, e a palavrinha fica igual.",
      },
    ],
  },
  {
    id: "onde-entra-o-it",
    titulo: "Onde entra o it",
    resumo: "A única regra de posição que vale decorar.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Muitos phrasal verbs deixam o objeto ficar antes ou depois da palavrinha: turn off the light ou turn the light off. Mas quando o objeto é um pronome (it, them, her, him), ele entra obrigatoriamente no meio.",
      },
      {
        tipo: "frase",
        en: "Can you turn it off?",
        pt: "Você pode desligar isso?",
      },
      {
        tipo: "atencao",
        errado: "Turn off it.",
        certo: "Turn it off.",
        porque:
          "Com pronome, a palavrinha vai para o fim: turn it off, pick her up, call me back. É a regra mais útil dos phrasal verbs, e quase todo mundo erra no começo.",
      },
      {
        tipo: "frase",
        en: "Let's work it out tomorrow.",
        pt: "Vamos resolver isso amanhã.",
        nota: "Work out é resolver, e o it, por ser pronome, fica no meio.",
      },
      {
        tipo: "escolha",
        pergunta: "Qual frase está certa?",
        opcoes: [
          "I will pick up her at five.",
          "I will pick her up at five.",
          "I will pick her at five up.",
        ],
        certa: 1,
        explica: "Her é pronome, então fica entre o pick e o up: pick her up.",
      },
      {
        tipo: "ferramenta",
        qual: "palavras",
        convite:
          "Quando um phrasal verb aparecer numa frase, guarde a palavra. Em Minhas palavras ela fica junto da frase onde apareceu, e é a frase que lembra que give up é desistir, e não “dar para cima”.",
      },
    ],
  },
];
