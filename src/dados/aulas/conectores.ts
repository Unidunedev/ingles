import type { Aula } from "./tipos";

/**
 * Costurar ideias.
 *
 * Os conectores são a cola (roxa) entre as frases. Com meia dúzia deles a
 * pessoa já sai do “frase, ponto, frase, ponto” e começa a contar coisas. A
 * aula vai do mais simples (somar e contrastar) até contar uma história em
 * ordem.
 */

export const AULAS_CONECTORES: Aula[] = [
  {
    id: "and-but-so",
    titulo: "and, but, so",
    resumo: "Somar, contrastar e tirar uma consequência.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Três palavras resolvem a maior parte das conversas: and soma, but contrasta e so mostra a consequência. Elas aparecem em roxo, porque não são ação nem dono: são a cola entre duas ideias.",
      },
      {
        tipo: "frase",
        en: "I wanted to go, but I was tired.",
        pt: "Eu queria ir, mas estava cansada.",
      },
      {
        tipo: "frase",
        en: "It was raining, so we stayed home.",
        pt: "Estava chovendo, então ficamos em casa.",
        nota: "So é o “então” de consequência. Antes dele vem o motivo, depois o resultado.",
      },
      {
        tipo: "comparar",
        pt: "Eu estava cansada. Eu fui dormir.",
        en: "I was tired, so I went to bed.",
        licao:
          "Duas frases soltas viram uma só com o so. É o mesmo conteúdo, mas agora a pessoa entende que uma coisa causou a outra.",
      },
      {
        tipo: "atencao",
        errado: "I was tired, so I went to bed, so I slept, so I woke up late.",
        certo: "I was tired, so I went to bed early. But I still woke up late.",
        porque:
          "Conector demais cansa tanto quanto nenhum. Use um por ligação e deixe o ponto final trabalhar também.",
      },
      {
        tipo: "escolha",
        pergunta: "“Ela estudou muito, ___ passou na prova.”",
        opcoes: ["but", "so", "and"],
        certa: 1,
        explica:
          "Passar na prova é consequência de estudar: so. But mostraria uma surpresa (estudou, mas não passou).",
      },
    ],
  },
  {
    id: "because-although",
    titulo: "because e although",
    resumo: "Dar o motivo e dizer “mesmo assim”.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Because traz o motivo, e pode vir no meio ou no começo da frase. Although é o “embora”: as duas coisas são verdade, mesmo parecendo que não combinam.",
      },
      {
        tipo: "frase",
        en: "I'm happy because you are here.",
        pt: "Estou feliz porque você está aqui.",
      },
      {
        tipo: "frase",
        en: "Although it was cold, we went to the beach.",
        pt: "Embora estivesse frio, nós fomos à praia.",
        nota: "Em português o “embora” pede “estivesse”. Em inglês o verbo não muda: it was cold, normal.",
      },
      {
        tipo: "tabela",
        colunas: ["Em português", "Conector", "Exemplo"],
        linhas: [
          ["porque", "because", "I stayed because I was sick."],
          ["embora", "although", "Although he was late, he came."],
          ["mesmo assim", "but ... anyway", "It was expensive, but I bought it anyway."],
          ["por isso", "that's why", "I was sick. That's why I stayed."],
        ],
      },
      {
        tipo: "atencao",
        errado: "Although it was cold, but we went out.",
        certo: "Although it was cold, we went out.",
        porque:
          "Em português dá para dizer “embora... mas” na fala. Em inglês although e but não entram juntos: escolha um dos dois.",
      },
      {
        tipo: "escolha",
        pergunta: "“Eu não fui ___ estava doente.”",
        opcoes: ["although", "because", "so"],
        certa: 1,
        explica: "Estar doente é o motivo de não ter ido: because.",
      },
    ],
  },
  {
    id: "contar-em-ordem",
    titulo: "Contar em ordem",
    resumo: "first, then, after that, finally: o roteiro de qualquer história.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Para contar o seu dia, uma viagem ou uma receita, existe um roteiro pronto: first, then, after that e finally. Com eles, até um vocabulário pequeno vira uma história fácil de seguir.",
      },
      {
        tipo: "frase",
        en: "First, I made coffee. Then I checked my messages.",
        pt: "Primeiro, eu fiz café. Depois, olhei minhas mensagens.",
      },
      {
        tipo: "frase",
        en: "After that, I went to the office. Finally, I came home and slept.",
        pt: "Depois disso, fui para o escritório. Por fim, voltei para casa e dormi.",
      },
      {
        tipo: "tabela",
        colunas: ["Em português", "Conector"],
        linhas: [
          ["primeiro", "first"],
          ["depois, aí", "then"],
          ["depois disso", "after that"],
          ["quando", "when"],
          ["enquanto", "while"],
          ["por fim", "finally"],
        ],
      },
      {
        tipo: "comparar",
        pt: "Quando eu cheguei, ela estava dormindo.",
        en: "When I arrived, she was sleeping.",
        licao:
          "When marca o momento; o -ing mostra o que já estava acontecendo nessa hora. É assim que se monta a cena de uma história.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Primeiro eu tomei banho, depois tomei café.”",
        pecas: ["then", "I", "had breakfast", "First", "I", "took a shower"],
        resposta: ["First", "I", "took a shower", "then", "I", "had breakfast"],
        explica:
          "First abre, then continua. E repare: o “tomei” vira took no banho e had no café da manhã.",
      },
      {
        tipo: "ferramenta",
        qual: "raio-x",
        convite:
          "No Raio-x, escreva três frases sobre o seu dia ligadas com first, then e finally. As peças roxas mostram onde a história se costura.",
      },
    ],
  },
];
