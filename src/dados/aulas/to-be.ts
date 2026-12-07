import type { Aula } from "./tipos";

/**
 * O verbo que não traduz.
 *
 * O to be é o verbo mais usado do inglês e o que mais confunde, por dois
 * motivos que a gente trata separados aqui: ele junta ser e estar numa palavra
 * só, e ele aparece em frases onde o português não usa verbo nenhum.
 */

export const AULAS_TO_BE: Aula[] = [
  {
    id: "ser-e-estar",
    titulo: "Ser e estar viram um só",
    resumo: "O mesmo verbo para as duas coisas.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Em português, “eu sou cansado” e “eu estou cansado” querem dizer coisas bem diferentes. Em inglês, as duas frases começam igual — e quem resolve a diferença é o contexto, não o verbo.",
      },
      {
        tipo: "comparar",
        pt: "Eu sou brasileiro. / Eu estou cansado.",
        en: "I am Brazilian. / I am tired.",
        licao:
          "O mesmo am nas duas. Isso assusta no começo e vira alívio depois: é um verbo a menos para escolher.",
      },
      {
        tipo: "texto",
        texto:
          "Então não tente traduzir “é” ou “está” separadamente. Pense assim: quando a frase liga alguém a uma característica, a um lugar ou a um estado, o verbo é o to be.",
      },
      {
        tipo: "frase",
        en: "She is at home.",
        pt: "Ela está em casa.",
      },
      {
        tipo: "frase",
        en: "The coffee is cold.",
        pt: "O café está frio.",
        nota: "Mesma estrutura: uma coisa, o to be, e a característica dela.",
      },
      {
        tipo: "escolha",
        pergunta: "Como se diz “Nós somos amigos”?",
        opcoes: ["We are friends.", "We is friends.", "We friends."],
        certa: 0,
        explica:
          "We pede are. E repare na terceira opção: sem o verbo a frase não existe, mesmo que a ideia esteja clara.",
      },
    ],
  },
  {
    id: "am-is-are",
    titulo: "am, is, are",
    resumo: "Qual forma vai com qual dono.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "São três formas, e a escolha depende só de quem é o dono da ação. Não tem exceção, não tem caso especial: essa tabela resolve o presente inteiro.",
      },
      {
        tipo: "tabela",
        colunas: ["Dono", "Forma", "Exemplo"],
        linhas: [
          ["I", "am", "I am here"],
          ["he, she, it", "is", "She is here"],
          ["you, we, they", "are", "They are here"],
        ],
        nota: "I é o único que fica sozinho com uma forma só dele. Vale decorar esse primeiro.",
      },
      {
        tipo: "texto",
        texto:
          "Na fala, essas formas quase sempre aparecem grudadas no dono. É por isso que no Raio-X elas aparecem separadas: ver I e 'm em cores diferentes mostra que I'm é I + am, e não uma palavra nova.",
      },
      {
        tipo: "frase",
        en: "I'm ready and she's already here.",
        pt: "Estou pronto e ela já está aqui.",
        nota: "Toque nas peças: 'm e 's estão laranja porque são o verbo, mesmo coladas no dono.",
      },
      {
        tipo: "atencao",
        errado: "He are my brother.",
        certo: "He is my brother.",
        porque:
          "He, she e it sempre pedem is. É o mesmo grupo que leva o -s solitário no presente dos outros verbos — vale guardar esses três juntos na memória.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Vocês são muito gentis.”",
        pecas: ["very", "are", "You", "kind"],
        resposta: ["You", "are", "very", "kind"],
        explica: "You leva are, tanto para uma pessoa quanto para várias.",
      },
    ],
  },
  {
    id: "onde-nao-tem-verbo",
    titulo: "Onde o português não põe verbo",
    resumo: "I am hungry, I am 30, I am cold.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Esta é a parte que surpreende. Tem um monte de situação em que a gente usa “estar com” ou “ter”, e o inglês usa o to be com um adjetivo.",
      },
      {
        tipo: "comparar",
        pt: "Estou com fome.",
        en: "I am hungry.",
        licao:
          "Ao pé da letra seria “eu sou faminto”. Não traduza a estrutura — guarde a frase inteira como um bloco só.",
      },
      {
        tipo: "tabela",
        titulo: "As que mais aparecem",
        colunas: ["Português", "Inglês"],
        linhas: [
          ["estou com fome", "I am hungry"],
          ["estou com sede", "I am thirsty"],
          ["estou com frio", "I am cold"],
          ["estou com medo", "I am afraid"],
          ["estou com pressa", "I am in a hurry"],
          ["tenho 30 anos", "I am 30 years old"],
          ["estou certo", "I am right"],
        ],
      },
      {
        tipo: "atencao",
        errado: "I have 30 years.",
        certo: "I am 30 years old.",
        porque:
          "Idade em inglês é uma característica, não uma posse. Este é provavelmente o erro mais conhecido de brasileiro falando inglês — e some no dia em que a pessoa guarda a frase pronta.",
      },
      {
        tipo: "escolha",
        pergunta: "“Ela está com sede.” Como fica?",
        opcoes: ["She has thirsty.", "She is thirsty.", "She has thirst."],
        certa: 1,
        explica: "To be mais adjetivo. O mesmo padrão de hungry, cold e afraid.",
      },
    ],
  },
  {
    id: "to-be-no-passado",
    titulo: "O to be no passado",
    resumo: "was e were, e só isso.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "O passado do to be tem duas formas apenas, e a divisão é quase a mesma do presente — só que mais simples.",
      },
      {
        tipo: "tabela",
        colunas: ["Dono", "Presente", "Passado"],
        linhas: [
          ["I", "am", "was"],
          ["he, she, it", "is", "was"],
          ["you, we, they", "are", "were"],
        ],
        nota: "Quem usava am ou is vai para was. Quem usava are vai para were. Duas formas resolvem tudo.",
      },
      {
        tipo: "frase",
        en: "I was tired yesterday, but they were fine.",
        pt: "Eu estava cansado ontem, mas eles estavam bem.",
      },
      {
        tipo: "comparar",
        pt: "Era um bom filme.",
        en: "It was a good movie.",
        licao:
          "De novo o it de mentirinha fazendo o papel de dono — e o was cobrindo tanto “era” quanto “estava”.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Nós estávamos em casa.”",
        pecas: ["home", "We", "at", "were"],
        resposta: ["We", "were", "at", "home"],
        explica: "We usa are no presente, então usa were no passado.",
      },
      {
        tipo: "ferramenta",
        qual: "linha-do-tempo",
        convite:
          "Abra a Linha do tempo, escolha o verbo be e vá trocando o dono. É a forma mais rápida de ver as formas todas sem decorar tabela.",
      },
    ],
  },
];
