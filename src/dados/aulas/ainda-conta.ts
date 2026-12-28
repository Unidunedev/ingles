import type { Aula } from "./tipos";

/**
 * O passado que ainda conta.
 *
 * O present perfect não tem tradução, e é por isso que trava. A aula não tenta
 * traduzir: ensina a ideia (um passado que encosta no agora) e as quatro
 * situações em que ela aparece. A última aula é a fronteira com o passado
 * simples, que é onde quase todo mundo erra.
 */

export const AULAS_AINDA_CONTA: Aula[] = [
  {
    id: "have-mais-participio",
    titulo: "have + o particípio",
    resumo: "Como se monta o tempo que o português não tem.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "O present perfect fala de um passado que ainda encosta no agora: começou antes e continua, ou aconteceu e ainda importa. A montagem é have (has para he, she e it) mais o particípio do verbo.",
      },
      {
        tipo: "frase",
        en: "I have lived here for ten years.",
        pt: "Eu moro aqui há dez anos.",
        nota: "Repare na tradução: em português a frase está no presente. É porque a pessoa ainda mora lá — o inglês mostra o caminho inteiro, desde o começo até agora.",
      },
      {
        tipo: "tabela",
        titulo: "O particípio",
        colunas: ["Verbo", "Passado", "Particípio"],
        linhas: [
          ["work (regular)", "worked", "worked"],
          ["go", "went", "gone"],
          ["see", "saw", "seen"],
          ["eat", "ate", "eaten"],
          ["be", "was / were", "been"],
          ["do", "did", "done"],
        ],
        nota: "Nos regulares, o particípio é igual ao passado: -ed. Nos irregulares é uma terceira forma, que a Linha do tempo mostra.",
      },
      {
        tipo: "frase",
        en: "She has finished her homework.",
        pt: "Ela terminou a lição de casa.",
        nota: "Ela terminou, e isso importa agora: a lição está pronta.",
      },
      {
        tipo: "escolha",
        pergunta: "Qual frase está montada certo?",
        opcoes: ["He have seen that movie.", "He has saw that movie.", "He has seen that movie."],
        certa: 2,
        explica:
          "He pede has, e depois vem o particípio: seen. Saw é o passado simples, e não entra aqui.",
      },
    ],
  },
  {
    id: "ha-dez-anos",
    titulo: "Há dez anos, desde 2020",
    resumo: "for e since: o que começou lá atrás e ainda não acabou.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "O uso mais comum é o do que começou no passado e continua até hoje. Em português a gente usa o presente (“moro aqui há dez anos”); em inglês, o present perfect com for ou since.",
      },
      {
        tipo: "tabela",
        colunas: ["Quer dizer", "Use", "Exemplo"],
        linhas: [
          ["há quanto tempo", "for", "for two years, for a long time"],
          ["desde quando", "since", "since 2020, since Monday"],
        ],
        nota: "For mede a duração; since marca o ponto de partida.",
      },
      {
        tipo: "comparar",
        pt: "Eu conheço ela desde a escola.",
        en: "I have known her since school.",
        licao:
          "“I know her since school” é a tradução ao pé da letra, e está errada. Se começou lá atrás e continua, o inglês pede have known.",
      },
      {
        tipo: "atencao",
        errado: "I work here for five years.",
        certo: "I have worked here for five years.",
        porque:
          "Com o presente simples, a frase perde a ligação entre o começo e o agora. O for pede o present perfect quando a coisa ainda está acontecendo.",
      },
      {
        tipo: "frase",
        en: "We have been friends since 2015.",
        pt: "Nós somos amigos desde 2015.",
      },
      {
        tipo: "escolha",
        pergunta: "“Ela estuda inglês há três meses.” Como fica?",
        opcoes: [
          "She studies English for three months.",
          "She has studied English for three months.",
          "She studied English since three months.",
        ],
        certa: 1,
        explica: "Começou há três meses e continua: has studied, com for, que mede a duração.",
      },
    ],
  },
  {
    id: "ja-ainda-nao-nunca",
    titulo: "Já, ainda não, nunca",
    resumo: "already, yet, ever e never: a vida inteira até agora.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "O segundo uso é o das experiências e das coisas que já aconteceram (ou não) até hoje, sem dizer quando. É o território de already, yet, ever e never.",
      },
      {
        tipo: "tabela",
        colunas: ["Em português", "Palavra", "Exemplo"],
        linhas: [
          ["já (afirmando)", "already", "I have already eaten."],
          ["ainda não", "not ... yet", "She hasn't called yet."],
          ["já (perguntando)", "ever / yet", "Have you ever been to Paris?"],
          ["nunca", "never", "I have never seen snow."],
        ],
        nota: "Yet costuma ir para o fim da frase. Already, ever e never ficam entre o have e o particípio.",
      },
      {
        tipo: "frase",
        en: "Have you ever been to Japan?",
        pt: "Você já foi ao Japão?",
        nota: "Ever é “alguma vez na vida”. A resposta pode ser “Yes, I have” ou “No, never”.",
      },
      {
        tipo: "frase",
        en: "I have never tried sushi.",
        pt: "Eu nunca experimentei sushi.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Ela ainda não chegou.”",
        pecas: ["yet", "arrived", "hasn't", "She"],
        resposta: ["She", "hasn't", "arrived", "yet"],
        explica: "Hasn't para she, particípio arrived, e o yet no fim fechando o “ainda não”.",
      },
    ],
  },
  {
    id: "ontem-ou-ate-hoje",
    titulo: "Ontem ou até hoje?",
    resumo: "A fronteira com o passado simples, que é onde quase todo mundo erra.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "A pergunta que resolve: dá para dizer quando foi? Se a frase tem um momento fechado no passado (yesterday, last year, in 2019, two days ago), o present perfect não entra. Ele só vale quando o tempo ainda está aberto até agora.",
      },
      {
        tipo: "comparar",
        pt: "Eu perdi minhas chaves. Eu perdi minhas chaves ontem.",
        en: "I have lost my keys. I lost my keys yesterday.",
        licao:
          "Na primeira, o que importa é que elas continuam perdidas. Na segunda, o yesterday fecha a porta, e o passado simples volta: lost.",
      },
      {
        tipo: "atencao",
        errado: "I have seen her yesterday.",
        certo: "I saw her yesterday.",
        porque:
          "Yesterday marca um momento que já acabou. O present perfect não convive com tempo fechado. Com yesterday, last week ou ago, use sempre o passado simples.",
      },
      {
        tipo: "tabela",
        colunas: ["Tempo da frase", "Use", "Exemplo"],
        linhas: [
          ["fechado (yesterday, ago, in 2019)", "passado simples", "I visited Rome in 2019."],
          ["aberto (ever, never, for, since)", "present perfect", "I have visited Rome twice."],
          ["sem tempo, mas o resultado importa", "present perfect", "She has broken her leg."],
        ],
      },
      {
        tipo: "escolha",
        pergunta: "Qual frase está certa?",
        opcoes: [
          "We have moved to Recife last year.",
          "We moved to Recife last year.",
          "We have move to Recife last year.",
        ],
        certa: 1,
        explica: "Last year é um tempo fechado: passado simples, moved.",
      },
      {
        tipo: "ferramenta",
        qual: "linha-do-tempo",
        convite:
          "Na Linha do tempo, escolha live e compare a linha “ontem” com a linha “já aconteceu, ainda conta”. Na primeira a história acabou; na segunda ela chega até o agora.",
      },
    ],
  },
];
