import type { Aula } from "./tipos";

/**
 * O dono da ação — o primeiro pilar de todos.
 *
 * Esta é a aula que mais gente precisa e quase ninguém recebe. Em português o
 * sujeito some o tempo todo e ninguém estranha; em inglês ele é obrigatório, e
 * a pessoa passa meses construindo frases pela metade sem entender por que
 * soam erradas.
 */

export const AULAS_QUEM: Aula[] = [
  {
    id: "a-frase-tem-dono",
    titulo: "A frase tem dono",
    resumo: "Por que o sujeito não pode sumir em inglês.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Em português, a gente conta quem está falando pela terminação do verbo. “Estudei” já diz que fui eu. “Estudamos” já diz que foi a gente. O verbo carrega essa informação sozinho.",
      },
      {
        tipo: "texto",
        texto:
          "O inglês não tem isso. O verbo é quase sempre o mesmo, então quem precisa dizer de quem a gente está falando é uma palavra separada — e ela não pode faltar nunca.",
      },
      {
        tipo: "comparar",
        pt: "Trabalho de casa.",
        en: "I work from home.",
        licao:
          "Olhe a peça azul: ela não tinha equivalente em português. O “eu” estava escondido dentro de “trabalho”, e em inglês ele precisa aparecer inteiro.",
      },
      {
        tipo: "frase",
        en: "I work and she studies.",
        pt: "Eu trabalho e ela estuda.",
        nota: "Duas ações, dois donos. Cada oração tem o seu, mesmo quando é a mesma frase.",
      },
      {
        tipo: "atencao",
        errado: "Am a teacher.",
        certo: "I am a teacher.",
        porque:
          "Sem a peça azul, a frase fica sem dono — e para quem está ouvindo, ela simplesmente não começou. É o erro mais comum de quem fala português, e some assim que a pessoa começa a enxergar a cor.",
      },
      {
        tipo: "escolha",
        pergunta: "Qual frase está completa?",
        opcoes: ["Like coffee.", "I like coffee.", "Like I coffee."],
        certa: 1,
        explica:
          "A ação (like) precisa de um dono na frente. Em português “gosto de café” se vira sozinho; em inglês, não.",
      },
    ],
  },
  {
    id: "os-sete-donos",
    titulo: "Os sete donos",
    resumo: "I, you, he, she, it, we, they — e quando usar cada um.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "São sete palavras, e elas dão conta de tudo. Repare que o inglês não tem “tu” e “você” separados, nem “nós” e “a gente”: é tudo you e we.",
      },
      {
        tipo: "tabela",
        colunas: ["Inglês", "Português", "Quando"],
        linhas: [
          ["I", "eu", "sempre com letra maiúscula, no meio da frase também"],
          ["you", "você, vocês, tu", "uma pessoa ou várias — é a mesma palavra"],
          ["he", "ele", "um homem"],
          ["she", "ela", "uma mulher"],
          ["it", "ele, ela, isso", "coisa, animal, lugar, clima"],
          ["we", "nós, a gente", "eu mais alguém"],
          ["they", "eles, elas", "mais de um, pessoas ou coisas"],
        ],
        nota: "O I maiúsculo não é escolha de estilo: escrever “i am” está errado em qualquer lugar da frase.",
      },
      {
        tipo: "comparar",
        pt: "Vocês estão atrasados.",
        en: "You are late.",
        licao:
          "O mesmo you serve para uma pessoa e para um grupo. Quem está ouvindo entende pelo contexto — e isso é uma preocupação a menos.",
      },
      {
        tipo: "escolha",
        pergunta: "Falando da sua mãe e do seu pai juntos, qual palavra entra?",
        opcoes: ["we", "they", "you"],
        certa: 1,
        explica:
          "They — mais de uma pessoa, e você não está incluída. Se você estivesse junto, seria we.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Nós moramos no Brasil.”",
        pecas: ["in", "live", "We", "Brazil"],
        resposta: ["We", "live", "in", "Brazil"],
        explica:
          "Dono, ação, e depois o resto. Essa ordem é quase sempre a mesma em inglês, e é por isso que a cor ajuda: você aprende a forma antes da regra.",
      },
    ],
  },
  {
    id: "o-it",
    titulo: "O it que não se traduz",
    resumo: "O dono que existe só para a frase ficar de pé.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Aqui está a parte que parece estranha no começo: às vezes a frase não tem dono nenhum de verdade, e o inglês inventa um. Esse dono de mentirinha é o it.",
      },
      {
        tipo: "comparar",
        pt: "Está chovendo.",
        en: "It is raining.",
        licao:
          "Quem está chovendo? Ninguém. Mas a frase precisa de alguém no lugar azul, então entra o it. Ele não se traduz — está ali só para a estrutura existir.",
      },
      {
        tipo: "frase",
        en: "It is cold today.",
        pt: "Está frio hoje.",
        nota: "Clima, hora, distância e temperatura usam sempre esse it que não quer dizer nada.",
      },
      {
        tipo: "texto",
        texto:
          "O it também é o dono normal de qualquer coisa que não seja gente: um livro, um carro, o cachorro do vizinho. Para o inglês, coisa não é “ele” nem “ela” — é it.",
      },
      {
        tipo: "atencao",
        errado: "Is raining.",
        certo: "It is raining.",
        porque:
          "Mesma história da primeira aula: sem a peça azul, a frase não começou. Só que aqui é ainda mais difícil de lembrar, porque em português realmente não tem ninguém ali.",
      },
      {
        tipo: "escolha",
        pergunta: "Como se diz “são seis horas”?",
        opcoes: ["Are six o'clock.", "It is six o'clock.", "They are six o'clock."],
        certa: 1,
        explica:
          "Hora usa o it de mentirinha, igual ao clima. E repare: em inglês é singular — it is —, mesmo com “seis horas” sendo plural em português.",
      },
      {
        tipo: "ferramenta",
        qual: "raio-x",
        convite:
          "Pegue uma frase em inglês de qualquer lugar — uma legenda, um e-mail — e cole no Raio-X. Procure a peça azul: ela vai estar lá, em toda frase.",
      },
    ],
  },
];
