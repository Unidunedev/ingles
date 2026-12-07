import type { Aula } from "./tipos";

/**
 * Os sons que a gente não tem.
 *
 * Esta aula existe para ser dada cedo, e isso é uma decisão: sotaque errado
 * fossiliza. É muito mais barato tratar o th e o i curto no primeiro mês do
 * que no quinto ano, quando a boca já decorou o caminho errado.
 */

export const AULAS_SONS: Aula[] = [
  {
    id: "o-th",
    titulo: "O th que assusta",
    resumo: "Dois sons, uma língua entre os dentes.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "O th não existe em português, e a gente resolve isso trocando por f, s ou d — o que gera think virando “fink” e this virando “dis”. A diferença é pequena no ouvido e grande na hora de ser entendido.",
      },
      {
        tipo: "texto",
        texto:
          "O movimento é um só: a ponta da língua encosta de leve entre os dentes, e o ar passa. Se a língua não aparecer, o som saiu errado.",
      },
      {
        tipo: "tabela",
        titulo: "São dois th",
        colunas: ["Som", "Como fazer", "Palavras"],
        linhas: [
          ["th de think", "língua entre os dentes, só ar", "think, three, thanks, both"],
          ["th de this", "mesma língua, agora com voz", "this, that, they, mother"],
        ],
        nota: "Toque nas palavras do Raio-X para ouvir as duas versões lado a lado. A diferença é a voz, não a língua.",
      },
      {
        tipo: "frase",
        en: "I think this is the third thing.",
        pt: "Eu acho que esta é a terceira coisa.",
        nota: "Quatro th na mesma frase, dos dois tipos. Ouça devagar e repita olhando no espelho.",
      },
      {
        tipo: "atencao",
        errado: "fri (three) · dis (this)",
        certo: "three · this",
        porque:
          "Trocar th por f ou d funciona na maioria das conversas, mas cria pares perigosos: think e sink, thought e fought, they e day. É o tipo de erro que a pessoa carrega por anos sem ninguém corrigir.",
      },
    ],
  },
  {
    id: "ship-ou-sheep",
    titulo: "ship ou sheep",
    resumo: "O i curto e o i longo, e por que isso dá vergonha.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "O português tem um i só. O inglês tem dois, e eles separam palavras completamente diferentes. É o par que mais causa situação constrangedora.",
      },
      {
        tipo: "tabela",
        colunas: ["i curto", "i longo", "Nada a ver um com o outro"],
        linhas: [
          ["ship (navio)", "sheep (ovelha)", ""],
          ["live (morar)", "leave (sair)", ""],
          ["bit (pedacinho)", "beat (bater)", ""],
          ["fill (encher)", "feel (sentir)", ""],
        ],
      },
      {
        tipo: "texto",
        texto:
          "O i longo é o nosso i de sempre, esticado e com a boca sorrindo. O i curto é mais relaxado e mais curto, quase um “e” — e é esse que a gente não tem.",
      },
      {
        tipo: "frase",
        en: "I live here, but I leave at six.",
        pt: "Eu moro aqui, mas eu saio às seis.",
        nota: "Ouça devagar: live tem o i curto e relaxado; leave tem o i esticado.",
      },
      {
        tipo: "escolha",
        pergunta: "Qual delas tem o i longo, esticado?",
        opcoes: ["ship", "sheep", "sit"],
        certa: 1,
        explica:
          "Sheep. A regra que ajuda na leitura: quando vêm duas vogais juntas (ee, ea), o som costuma ser longo.",
      },
    ],
  },
  {
    id: "o-som-preguicoso",
    titulo: "O som preguiçoso",
    resumo: "O som mais comum do inglês, e o mais invisível.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Este não é um som difícil de fazer — é um som difícil de perceber. Em inglês, toda sílaba fraca desaba num “ã” murchinho, independente de qual vogal está escrita ali.",
      },
      {
        tipo: "tabela",
        colunas: ["Escrito", "Soa como", "A vogal fraca"],
        linhas: [
          ["about", "ebáut", "o a vira ã"],
          ["problem", "próblem", "o e some quase todo"],
          ["banana", "benéne", "dois a viram ã"],
          ["computer", "kempiúder", "o o vira ã"],
        ],
      },
      {
        tipo: "texto",
        texto:
          "É esse apagamento que dá o ritmo do inglês. Quem pronuncia todas as vogais com a mesma força soa como robô lendo dicionário — mesmo falando tudo certo.",
      },
      {
        tipo: "frase",
        en: "The problem is about the computer.",
        pt: "O problema é sobre o computador.",
        nota: "Toque em cada palavra e veja a sílaba forte marcada. Tudo que está fora dela é candidato a virar o som preguiçoso.",
      },
      {
        tipo: "atencao",
        errado: "KOM-PU-TÉR, com as três sílabas fortes",
        certo: "kem-PIÚ-dãr, com força só na segunda",
        porque:
          "Errar a sílaba forte atrapalha mais do que errar um som. Em inglês, a força da sílaba é o que o ouvido do outro usa para reconhecer a palavra.",
      },
    ],
  },
  {
    id: "consoante-no-fim",
    titulo: "Consoante no fim",
    resumo: "Por que hot dog não é “hóti dógui”.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Em português quase toda palavra termina em vogal, então a gente cola um “i” ou um “e” no fim das palavras inglesas sem perceber. É o traço de sotaque mais fácil de corrigir — e o mais rápido de notar.",
      },
      {
        tipo: "tabela",
        colunas: ["A gente fala", "É só", "Termina em"],
        linhas: [
          ["áski", "asked", "k + t, sem vogal"],
          ["hóti dógui", "hot dog", "t e g secos"],
          ["fésti", "fast", "s + t juntos"],
          ["uóki", "walked", "k + t de novo"],
        ],
      },
      {
        tipo: "texto",
        texto:
          "O jeito de treinar é prender o som: fale a palavra e pare a boca no lugar, sem deixar a vogal escapar. No começo parece que a palavra ficou incompleta — é exatamente assim que deve soar.",
      },
      {
        tipo: "frase",
        en: "I asked and he walked fast.",
        pt: "Eu perguntei e ele andou rápido.",
        nota: "Três terminações secas na mesma frase. Ouça devagar e repare que não tem vogal nenhuma no fim.",
      },
      {
        tipo: "monte",
        pergunta: "Monte uma frase com três terminações secas: “Ele trabalhou rápido e perguntou.”",
        pecas: ["asked", "and", "He", "fast", "worked"],
        resposta: ["He", "worked", "fast", "and", "asked"],
        explica:
          "worked, fast e asked: todas terminam em consoante. Fale em voz alta e segure cada final.",
      },
      {
        tipo: "ferramenta",
        qual: "raio-x",
        convite:
          "Toque em qualquer palavra do Raio-X: quando ela tiver um som que o português não tem, aparece o aviso com o que fazer com a boca e um par de palavras para ouvir a diferença.",
      },
    ],
  },
];
