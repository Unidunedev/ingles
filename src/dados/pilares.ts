/**
 * Os pilares da ponte.
 *
 * São as estruturas que sustentam quase tudo que se fala em inglês. A ordem
 * não é obrigatória — isto aqui é ferramenta, não curso — mas é a ordem em que
 * a calibragem sugere, porque cada um se apoia no anterior.
 *
 * Cada pilar guarda: a promessa (o que ela vai conseguir fazer depois dele),
 * a frase que serve de cartão de visita, e o que ele destrava.
 */

export type PilarId =
  | "quem"
  | "to-be"
  | "presente"
  | "passado"
  | "futuro"
  | "negativa"
  | "pergunta"
  | "acontecendo"
  | "ainda-conta"
  | "conectores"
  | "lugar-e-tempo"
  | "sons";

export type Pilar = {
  id: PilarId;
  nome: string;
  /** Uma linha: o que ela consegue fazer depois deste pilar. */
  promessa: string;
  /** A frase que resume o pilar, pintada na tela. */
  exemplo: string;
  exemploPt: string;
  /** Por que isso trava brasileiro, dito sem meia palavra. */
  porQueTrava: string;
  /** Disponível, ou ainda sendo construído. */
  pronto: boolean;
};

export const PILARES: Pilar[] = [
  {
    id: "quem",
    nome: "O dono da ação",
    promessa: "Montar qualquer frase sem esquecer quem está fazendo a coisa.",
    exemplo: "I work and she studies.",
    exemploPt: "Eu trabalho e ela estuda.",
    porQueTrava:
      "Em português a gente diz “estudei” e pronto. Em inglês não existe frase sem dono: o I, o she, o it têm que estar lá, mesmo quando parecem óbvios.",
    pronto: false,
  },
  {
    id: "to-be",
    nome: "O verbo que não traduz",
    promessa: "Usar am, is e are sem travar — e saber quando eles não entram.",
    exemplo: "She is tired because I am late.",
    exemploPt: "Ela está cansada porque eu estou atrasado.",
    porQueTrava:
      "Ser e estar são a mesma palavra lá, e ela aparece onde o português não põe verbo nenhum: “I am hungry” é literalmente “eu sou faminto”.",
    pronto: false,
  },
  {
    id: "presente",
    nome: "O que é sempre verdade",
    promessa: "Falar de rotina e de fato, e lembrar do -s que só o he/she/it leva.",
    exemplo: "He works every day.",
    exemploPt: "Ele trabalha todo dia.",
    porQueTrava:
      "Aquele -s solitário do he/she/it não existe em nenhum outro lugar da língua, e é o erro que mais denuncia quem está começando.",
    pronto: false,
  },
  {
    id: "passado",
    nome: "O que já acabou",
    promessa: "Contar o que aconteceu, com os regulares e os irregulares que importam.",
    exemplo: "I watched a movie yesterday.",
    exemploPt: "Eu assisti a um filme ontem.",
    porQueTrava:
      "O -ed resolve a maioria, mas os cinquenta verbos mais usados do inglês são justamente os irregulares. Não tem jeito: esses se decoram.",
    pronto: false,
  },
  {
    id: "futuro",
    nome: "O que ainda vem",
    promessa: "Falar do futuro de dois jeitos e saber quando cada um soa natural.",
    exemplo: "We will travel tomorrow.",
    exemploPt: "Nós vamos viajar amanhã.",
    porQueTrava:
      "É o tempo mais fácil do inglês e quase ninguém aproveita: o verbo não muda, só entra um will na frente. O que confunde é escolher entre will e going to.",
    pronto: false,
  },
  {
    id: "negativa",
    nome: "Dizer que não",
    promessa: "Negar qualquer frase, em qualquer tempo, sem embaralhar o verbo.",
    exemplo: "I didn't like the movie.",
    exemploPt: "Eu não gostei do filme.",
    porQueTrava:
      "Em português o “não” entra na frente e acabou. Em inglês ele vem com um ajudante, e o ajudante rouba o tempo do verbo: didn't like, não didn't liked.",
    pronto: false,
  },
  {
    id: "pergunta",
    nome: "Virar a frase do avesso",
    promessa: "Perguntar sem medo: do, does, did e as perguntas com what, where, when.",
    exemplo: "Where did you go?",
    exemploPt: "Aonde você foi?",
    porQueTrava:
      "A gente pergunta só mudando a entonação. Eles mudam a ordem das palavras, e sem isso a pergunta não existe.",
    pronto: false,
  },
  {
    id: "acontecendo",
    nome: "O que está acontecendo agora",
    promessa: "Usar o -ing com naturalidade, e parar de usar onde ele não cabe.",
    exemplo: "She is working right now.",
    exemploPt: "Ela está trabalhando agora.",
    porQueTrava:
      "O -ing é parecido com o nosso gerúndio, e é por isso que escorrega: tem verbo que simplesmente não aceita -ing, por mais natural que soe em português.",
    pronto: false,
  },
  {
    id: "ainda-conta",
    nome: "O passado que ainda conta",
    promessa: "Entender o present perfect — o tempo que o português não tem.",
    exemplo: "I have lived here for ten years.",
    exemploPt: "Eu moro aqui há dez anos.",
    porQueTrava:
      "Não existe equivalente em português, então não adianta traduzir: tem que entender a ideia de um passado que ainda está acontecendo ou ainda importa.",
    pronto: false,
  },
  {
    id: "conectores",
    nome: "Costurar ideias",
    promessa: "Sair das frases soltas e começar a falar parágrafos.",
    exemplo: "I wanted to go, but I was tired.",
    exemploPt: "Eu queria ir, mas estava cansada.",
    porQueTrava:
      "Dá para sobreviver sem conectores, e é exatamente isso que faz alguém soar como livro didático em vez de gente conversando.",
    pronto: false,
  },
  {
    id: "lugar-e-tempo",
    nome: "in, on, at",
    promessa: "Acertar as preposições de tempo e lugar sem chutar.",
    exemplo: "I work at home on Mondays in the morning.",
    exemploPt: "Eu trabalho em casa às segundas de manhã.",
    porQueTrava:
      "Três palavrinhas que o português resolve com um “em” só. Não tem lógica perfeita, mas tem padrão — e padrão a gente mostra em tabela colorida.",
    pronto: false,
  },
  {
    id: "sons",
    nome: "Os sons que a gente não tem",
    promessa: "Falar th, o i curto e o r americano sem decorar sotaque errado.",
    exemplo: "I think this ship is cheap.",
    exemploPt: "Eu acho que este navio é barato.",
    porQueTrava:
      "Escrever “uóter” resolve hoje e atrapalha para sempre. Os sons que não existem em português precisam de treino separado, com o par mínimo do lado.",
    pronto: false,
  },
];

export function buscarPilar(id: string): Pilar | undefined {
  return PILARES.find((p) => p.id === id);
}
