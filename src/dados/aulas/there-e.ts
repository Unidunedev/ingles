import type { Aula } from "./tipos";

/**
 * Tem alguma coisa aí.
 *
 * O nosso “tem” faz dois trabalhos: posse (eu tenho um carro) e existência
 * (tem um carro na rua). O inglês separa os dois, e o brasileiro usa have para
 * os dois. A aula inteira é para separar essas duas gavetas.
 */

export const AULAS_THERE_E: Aula[] = [
  {
    id: "there-is-there-are",
    titulo: "there is e there are",
    resumo: "O jeito do inglês de dizer que uma coisa existe.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Quando a gente diz “tem um gato no jardim”, ninguém é dono do gato: a frase só conta que ele está lá. Para isso o inglês tem uma construção própria: there is para uma coisa, there are para várias.",
      },
      {
        tipo: "frase",
        en: "There is a cat in the garden.",
        pt: "Tem um gato no jardim.",
      },
      {
        tipo: "frase",
        en: "There are three cats in the garden.",
        pt: "Tem três gatos no jardim.",
        nota: "Quem decide entre is e are é o que vem depois: um gato, is; três gatos, are.",
      },
      {
        tipo: "comparar",
        pt: "Tem uma farmácia perto daqui.",
        en: "There is a pharmacy near here.",
        licao:
          "Ninguém “tem” a farmácia. Ela existe ali. Quando o “tem” quer dizer “existe”, ele vira there is.",
      },
      {
        tipo: "atencao",
        errado: "Has a pharmacy near here.",
        certo: "There is a pharmacy near here.",
        porque:
          "Has é posse: alguém tem alguma coisa. Sem dono na frase, has não significa nada para quem ouve. Pergunte: alguém é dono disso? Se não, é there is.",
      },
      {
        tipo: "escolha",
        pergunta: "“Tem muitas pessoas aqui.” Como fica?",
        opcoes: [
          "There is many people here.",
          "There are many people here.",
          "Have many people here.",
        ],
        certa: 1,
        explica: "People é plural, então there are. E have ficaria sem dono, o que não funciona.",
      },
    ],
  },
  {
    id: "there-was-there-were",
    titulo: "there was e there were",
    resumo: "O “tinha” e o “havia” de quem conta uma história.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "No passado, a construção é a mesma: só o verbo muda. There was para uma coisa, there were para várias. É o nosso “tinha” ou “havia” das histórias.",
      },
      {
        tipo: "frase",
        en: "There was a big tree in front of my house.",
        pt: "Tinha uma árvore grande na frente da minha casa.",
      },
      {
        tipo: "frase",
        en: "There were a lot of people at the concert.",
        pt: "Tinha muita gente no show.",
        nota: "“A lot of people” é plural, então were.",
      },
      {
        tipo: "tabela",
        colunas: ["Tempo", "Uma coisa", "Várias coisas"],
        linhas: [
          ["presente", "there is", "there are"],
          ["passado", "there was", "there were"],
          ["futuro", "there will be", "there will be"],
        ],
        nota: "No futuro a diferença some: there will be serve para uma ou para várias.",
      },
      {
        tipo: "comparar",
        pt: "Eu tinha um cachorro. Tinha um cachorro na rua.",
        en: "I had a dog. There was a dog in the street.",
        licao:
          "Duas frases com o mesmo “tinha”. Na primeira, o cachorro era seu: had. Na segunda, só existia ali: there was.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Tinha dois carros na garagem.”",
        pecas: ["in the garage", "two cars", "There", "were"],
        resposta: ["There", "were", "two cars", "in the garage"],
        explica: "Dois carros é plural, e no passado: there were.",
      },
    ],
  },
  {
    id: "is-there-any",
    titulo: "Tem? Não tem.",
    resumo: "Perguntar e negar com there, e quando entram some e any.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Como there is já tem o to be, perguntar e negar seguem a regra que você já conhece: o is vai para a frente na pergunta, e o not entra depois dele na negativa.",
      },
      {
        tipo: "frase",
        en: "Is there a bathroom here?",
        pt: "Tem banheiro aqui?",
      },
      {
        tipo: "frase",
        en: "There isn't any milk in the fridge.",
        pt: "Não tem leite na geladeira.",
      },
      {
        tipo: "tabela",
        colunas: ["Quando", "Palavra", "Exemplo"],
        linhas: [
          ["afirmando", "some", "There is some bread."],
          ["negando", "any", "There isn't any bread."],
          ["perguntando", "any", "Is there any bread?"],
        ],
        nota: "Some e any aparecem com coisas que não se contam (leite, pão, água) e com plurais. É o nosso “um pouco de” ou “algum”, que muitas vezes nem traduzimos.",
      },
      {
        tipo: "escolha",
        pergunta: "Você chega num hotel e quer saber se tem wi-fi.",
        opcoes: ["Has wi-fi here?", "Is there wi-fi here?", "There is wi-fi here?"],
        certa: 1,
        explica:
          "Pergunta com there: o is vai para a frente. A terceira opção se entende, mas é afirmação com tom de pergunta.",
      },
      {
        tipo: "ferramenta",
        qual: "raio-x",
        convite:
          "No Raio-x, escreva “There are two books on the table” e “I have two books”. Compare quem fica azul: no there, a frase não tem um dono de verdade.",
      },
    ],
  },
];
