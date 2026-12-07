import type { Aula } from "./tipos";

/**
 * Um, uma, o, a.
 *
 * Artigo parece detalhe e não é: usar the onde não cabe é o que faz uma frase
 * correta soar estrangeira. A regra central (novo = a, já conhecido = the) não
 * existe em português, e por isso precisa ser dita com todas as letras.
 */

export const AULAS_ARTIGOS: Aula[] = [
  {
    id: "novo-ou-conhecido",
    titulo: "Novo ou já conhecido",
    resumo: "A regra que o português não tem.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Em inglês, a escolha entre a e the não é sobre masculino ou feminino — isso não existe lá. É sobre uma coisa só: quem está ouvindo já sabe de qual você está falando?",
      },
      {
        tipo: "frase",
        en: "I bought a book. The book was about dogs.",
        pt: "Comprei um livro. O livro era sobre cachorros.",
        nota: "Na primeira vez, o livro é novo na conversa: a book. Na segunda, já se sabe qual: the book.",
      },
      {
        tipo: "texto",
        texto:
          "Então a apresenta; the aponta para algo que já está na mesa. É o mesmo movimento que a gente faz em português, só que lá ele é obrigatório e consciente.",
      },
      {
        tipo: "tabela",
        colunas: ["Situação", "Artigo", "Exemplo"],
        linhas: [
          ["primeira vez que se fala", "a / an", "I saw a dog"],
          ["já se falou dele", "the", "The dog was big"],
          ["só existe um no mundo", "the", "the sun, the internet"],
          ["os dois sabem qual é", "the", "Close the door"],
        ],
      },
      {
        tipo: "escolha",
        pergunta: "“Tem um carro na frente de casa. O carro é azul.” Como ficam os artigos?",
        opcoes: ["a … a", "the … the", "a … the"],
        certa: 2,
        explica:
          "O carro aparece pela primeira vez (a car) e depois já é conhecido (the car). Essa dupla é o padrão de quase toda conversa.",
      },
    ],
  },
  {
    id: "a-ou-an",
    titulo: "a ou an",
    resumo: "Depende do som, não da letra.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "A escolha entre a e an existe para a frase não travar na boca. Antes de som de vogal, usa-se an; antes de som de consoante, a.",
      },
      {
        tipo: "frase",
        en: "I need an apple and a banana.",
        pt: "Preciso de uma maçã e de uma banana.",
      },
      {
        tipo: "texto",
        texto:
          "A pegadinha é que a regra olha para o SOM, não para a letra. Por isso existe a university (que começa com som de “iu”) e an hour (onde o h é mudo e a palavra começa com som de “au”).",
      },
      {
        tipo: "tabela",
        colunas: ["Escrito com", "Soa como", "Artigo"],
        linhas: [
          ["university", "iunivérsiti", "a university"],
          ["hour", "áuar", "an hour"],
          ["umbrella", "ambrela", "an umbrella"],
          ["European", "iuropian", "a European"],
        ],
        nota: "Na dúvida, fale a palavra em voz alta. Se a boca abre numa vogal, é an.",
      },
      {
        tipo: "atencao",
        errado: "I am a engineer.",
        certo: "I am an engineer.",
        porque:
          "Engineer começa com som de vogal. E aproveite para guardar a frase inteira: em inglês, profissão sempre vem com artigo — “I am engineer” não existe.",
      },
      {
        tipo: "escolha",
        pergunta: "Qual está certo?",
        opcoes: ["an hotel", "a hotel", "an university"],
        certa: 1,
        explica:
          "O h de hotel é pronunciado, então o som é de consoante: a hotel. Já university soa com “i” inicial, que é som de consoante também.",
      },
    ],
  },
  {
    id: "quando-nao-tem-artigo",
    titulo: "Quando não entra nada",
    resumo: "I like dogs — e por que “the dogs” muda o sentido.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Este é o caso que mais pega quem fala português. Para falar de algo em geral — cachorros, café, música — o inglês não usa artigo nenhum.",
      },
      {
        tipo: "comparar",
        pt: "Eu gosto de cachorros.",
        en: "I like dogs.",
        licao:
          "Sem artigo. Se você disser “I like the dogs”, quem ouve entende “eu gosto daqueles cachorros ali” — e vai olhar em volta procurando quais.",
      },
      {
        tipo: "tabela",
        colunas: ["Sem artigo", "Com the", "A diferença"],
        linhas: [
          ["I like music", "I like the music", "música em geral / esta música aqui"],
          ["Coffee is expensive", "The coffee is cold", "café como coisa / este café"],
          ["Cats sleep a lot", "The cats are hungry", "gatos no geral / estes gatos"],
        ],
      },
      {
        tipo: "texto",
        texto:
          "A mesma regra vale para nomes de lugares, de pessoas, de refeições e de dias: Brazil, Maria, breakfast, Monday. Nenhum deles leva artigo.",
      },
      {
        tipo: "atencao",
        errado: "I go to the work every day.",
        certo: "I go to work every day.",
        porque:
          "Work aqui não é um lugar específico, é a ideia de trabalhar. O mesmo vale para go to school, go home e go to bed — todos sem artigo.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Crianças adoram chocolate.”",
        pecas: ["chocolate", "love", "Children"],
        resposta: ["Children", "love", "chocolate"],
        explica:
          "Crianças em geral e chocolate em geral: nenhum dos dois leva artigo. Em português a gente diria “as crianças”, e é justamente esse “as” que não atravessa.",
      },
      {
        tipo: "ferramenta",
        qual: "raio-x",
        convite:
          "No Raio-X, os artigos ficam na cor normal do texto. Isso é de propósito: eles importam para soar certo, mas não mudam a estrutura da frase. Cole uma frase e repare como a estrutura continua legível sem eles.",
      },
    ],
  },
];
