/**
 * Os mini cursos — que são os pilares da ponte, vistos de perto.
 *
 * Um pilar é uma estrutura que sustenta quase tudo que se fala em inglês.
 * O mini curso é o caminho para erguer esse pilar: a explicação, a ferramenta
 * que treina aquilo, e o que fazer depois.
 *
 * Os níveis existem por um motivo prático: quem chega sem saber nada precisa
 * de UM lugar óbvio para clicar, não de doze. Quem já sabe pula direto para
 * as ferramentas, que ficam no topo da casa.
 */

import type { FerramentaId } from "./ferramentas";

export type CursoId =
  | "quem"
  | "to-be"
  | "presente"
  | "sons"
  | "passado"
  | "futuro"
  | "negativa"
  | "pergunta"
  | "acontecendo"
  | "ainda-conta"
  | "conectores"
  | "lugar-e-tempo";

export type NivelId = "primeiros-passos" | "ganhando-ritmo" | "solto-no-mundo";

export type Nivel = {
  id: NivelId;
  nome: string;
  /** Para quem é este nível, em uma frase direta. */
  paraQuem: string;
  descricao: string;
};

export const NIVEIS: Nivel[] = [
  {
    id: "primeiros-passos",
    nome: "Primeiros passos",
    paraQuem: "Nunca estudei inglês, ou tentei e não foi",
    descricao:
      "O chão de tudo: quem faz a ação, o verbo que não traduz, o presente e os sons que a nossa boca não conhece. Depois daqui você monta frases simples e as pessoas entendem.",
  },
  {
    id: "ganhando-ritmo",
    nome: "Ganhando ritmo",
    paraQuem: "Já monto frases, mas travo na hora de mudar o tempo",
    descricao:
      "Sair do presente: contar o que aconteceu, falar do que vem, dizer que não e fazer perguntas. É aqui que a conversa deixa de ser um bloco só.",
  },
  {
    id: "solto-no-mundo",
    nome: "Solto no mundo",
    paraQuem: "Me viro, mas quero soar natural",
    descricao:
      "Os tempos que o português não tem, a cola entre as ideias e as três preposições que a gente resolve com um “em” só. É o que separa falar certo de falar bonito.",
  },
];

export type Aula = {
  titulo: string;
  /** Uma frase sobre o que ela entende nessa aula. */
  resumo: string;
};

export type Curso = {
  id: CursoId;
  nivel: NivelId;
  nome: string;
  /** Uma linha: o que ela consegue fazer depois. */
  promessa: string;
  /** A frase que resume o curso, pintada na tela. */
  exemplo: string;
  exemploPt: string;
  /** Por que isso trava brasileiro, dito sem meia palavra. */
  porQueTrava: string;
  /** Quanto tempo leva, de verdade. */
  minutos: number;
  aulas: Aula[];
  /** A ferramenta que esse curso usa para treinar. */
  ferramenta: FerramentaId;
  pronto: boolean;
};

export const CURSOS: Curso[] = [
  // ---------------------------------------------------------- primeiros passos
  {
    id: "quem",
    nivel: "primeiros-passos",
    nome: "O dono da ação",
    promessa: "Montar qualquer frase sem esquecer quem está fazendo a coisa.",
    exemplo: "I work and she studies.",
    exemploPt: "Eu trabalho e ela estuda.",
    porQueTrava:
      "Em português a gente diz “estudei” e pronto. Em inglês não existe frase sem dono: o I, o she, o it têm que estar lá, mesmo quando parecem óbvios. Esquecer disso é o erro número um de quem está começando.",
    minutos: 12,
    ferramenta: "raio-x",
    aulas: [
      { titulo: "A frase tem dono", resumo: "Por que o sujeito não pode sumir em inglês." },
      { titulo: "Os sete donos", resumo: "I, you, he, she, it, we, they — e quando usar cada um." },
      {
        titulo: "O it que não se traduz",
        resumo: "O sujeito que existe só para a frase ficar de pé.",
      },
    ],
    pronto: false,
  },
  {
    id: "to-be",
    nivel: "primeiros-passos",
    nome: "O verbo que não traduz",
    promessa: "Usar am, is e are sem travar — e saber quando eles não entram.",
    exemplo: "She is tired because I am late.",
    exemploPt: "Ela está cansada porque eu estou atrasado.",
    porQueTrava:
      "Ser e estar são a mesma palavra lá, e ela aparece onde o português não põe verbo nenhum: “I am hungry” é, ao pé da letra, “eu sou faminto”. Depois que isso cai a ficha, metade das frases do dia a dia se abre.",
    minutos: 15,
    ferramenta: "linha-do-tempo",
    aulas: [
      { titulo: "Ser e estar viram um só", resumo: "O mesmo verbo para as duas coisas." },
      { titulo: "am, is, are", resumo: "Qual forma vai com qual dono." },
      { titulo: "Onde o português não põe verbo", resumo: "I am hungry, I am 30, I am cold." },
      { titulo: "O to be no passado", resumo: "was e were, e só isso." },
    ],
    pronto: false,
  },
  {
    id: "presente",
    nivel: "primeiros-passos",
    nome: "O que é sempre verdade",
    promessa: "Falar de rotina e de fato, e lembrar do -s que só o he/she/it leva.",
    exemplo: "He works every day.",
    exemploPt: "Ele trabalha todo dia.",
    porQueTrava:
      "Aquele -s solitário do he/she/it não existe em nenhum outro lugar da língua, e é o erro que mais denuncia quem está começando. A boa notícia: é uma regra só, e ela nunca muda.",
    minutos: 14,
    ferramenta: "linha-do-tempo",
    aulas: [
      {
        titulo: "O verbo cru",
        resumo: "Na maioria das vezes, o verbo fica como está no dicionário.",
      },
      {
        titulo: "O -s do he, she e it",
        resumo: "A exceção que vale para três donos e mais ninguém.",
      },
      { titulo: "watches, studies, goes", resumo: "Quando o -s vira -es ou -ies." },
    ],
    pronto: false,
  },
  {
    id: "sons",
    nivel: "primeiros-passos",
    nome: "Os sons que a gente não tem",
    promessa: "Falar th, o i curto e o r americano sem decorar sotaque errado.",
    exemplo: "I think this ship is cheap.",
    exemploPt: "Eu acho que este navio é barato.",
    porQueTrava:
      "Escrever “uóter” resolve hoje e atrapalha para sempre. Alguns sons do inglês simplesmente não existem na nossa boca, e se ninguém avisa, a pessoa decora o jeito errado e não tira mais. Melhor tratar isso no primeiro mês do que no quinto ano.",
    minutos: 18,
    ferramenta: "raio-x",
    aulas: [
      { titulo: "O th que assusta", resumo: "Dois sons, uma língua entre os dentes." },
      { titulo: "ship ou sheep", resumo: "O i curto e o i longo, e por que isso dá vergonha." },
      { titulo: "O som preguiçoso", resumo: "O som mais comum do inglês, e o mais invisível." },
      { titulo: "Consoante no fim", resumo: "Por que hot dog não é “hóti dógui”." },
    ],
    pronto: false,
  },

  // ---------------------------------------------------------- ganhando ritmo
  {
    id: "passado",
    nivel: "ganhando-ritmo",
    nome: "O que já acabou",
    promessa: "Contar o que aconteceu, com os regulares e os irregulares que importam.",
    exemplo: "I watched a movie yesterday.",
    exemploPt: "Eu assisti a um filme ontem.",
    porQueTrava:
      "O -ed resolve a maioria, mas os cinquenta verbos mais usados do inglês são justamente os irregulares. Não tem jeito: esses se decoram. A ferramenta mostra qual é qual na hora.",
    minutos: 20,
    ferramenta: "linha-do-tempo",
    aulas: [
      { titulo: "O -ed e suas manhas", resumo: "studied, stopped, liked: as regras de escrita." },
      { titulo: "Os irregulares que valem a pena", resumo: "Os vinte que aparecem todo dia." },
      { titulo: "O passado não muda com o dono", resumo: "Uma forma só para todo mundo." },
    ],
    pronto: false,
  },
  {
    id: "futuro",
    nivel: "ganhando-ritmo",
    nome: "O que ainda vem",
    promessa: "Falar do futuro de dois jeitos e saber quando cada um soa natural.",
    exemplo: "We will travel tomorrow.",
    exemploPt: "Nós vamos viajar amanhã.",
    porQueTrava:
      "É o tempo mais fácil do inglês e quase ninguém aproveita: o verbo não muda, só entra um will na frente. O que confunde mesmo é escolher entre will e going to — e aí tem uma regra simples que ninguém conta.",
    minutos: 13,
    ferramenta: "linha-do-tempo",
    aulas: [
      { titulo: "O will e o verbo cru", resumo: "O tempo que não mexe no verbo." },
      { titulo: "going to", resumo: "Quando o plano já estava de pé." },
      {
        titulo: "O futuro que usa o presente",
        resumo: "“My flight leaves at six” e por que isso funciona.",
      },
    ],
    pronto: false,
  },
  {
    id: "negativa",
    nivel: "ganhando-ritmo",
    nome: "Dizer que não",
    promessa: "Negar qualquer frase, em qualquer tempo, sem embaralhar o verbo.",
    exemplo: "I didn't like the movie.",
    exemploPt: "Eu não gostei do filme.",
    porQueTrava:
      "Em português o “não” entra na frente e acabou. Em inglês ele vem com um ajudante, e o ajudante rouba o tempo do verbo: é didn't like, nunca didn't liked. Quem entende essa troca para de errar para sempre.",
    minutos: 16,
    ferramenta: "raio-x",
    aulas: [
      { titulo: "O ajudante entra em campo", resumo: "don't, doesn't, didn't." },
      { titulo: "O ajudante rouba o tempo", resumo: "Por que o verbo volta a ser cru." },
      { titulo: "O to be nega sozinho", resumo: "isn't, aren't, wasn't: sem ajudante." },
    ],
    pronto: false,
  },
  {
    id: "pergunta",
    nivel: "ganhando-ritmo",
    nome: "Virar a frase do avesso",
    promessa: "Perguntar sem medo: do, does, did e as perguntas com what, where, when.",
    exemplo: "Where did you go?",
    exemploPt: "Aonde você foi?",
    porQueTrava:
      "A gente pergunta só mudando a entonação: “você foi?”. Eles mudam a ordem das palavras, e sem isso a pergunta não existe. É uma ginástica nova, e ela fica automática mais rápido do que parece.",
    minutos: 18,
    ferramenta: "raio-x",
    aulas: [
      { titulo: "A frase de ponta-cabeça", resumo: "O ajudante vai para a frente." },
      { titulo: "As perguntas com what e where", resumo: "A palavra da dúvida abre a frase." },
      { titulo: "Perguntar sem ajudante", resumo: "Com o to be e com os modais." },
    ],
    pronto: false,
  },

  // ---------------------------------------------------------- solto no mundo
  {
    id: "acontecendo",
    nivel: "solto-no-mundo",
    nome: "O que está acontecendo agora",
    promessa: "Usar o -ing com naturalidade, e parar de usar onde ele não cabe.",
    exemplo: "She is working right now.",
    exemploPt: "Ela está trabalhando agora.",
    porQueTrava:
      "O -ing é parecido com o nosso gerúndio, e é por isso que escorrega: tem verbo que simplesmente não aceita -ing, por mais natural que soe em português. “I am wanting” não existe.",
    minutos: 15,
    ferramenta: "linha-do-tempo",
    aulas: [
      { titulo: "to be mais -ing", resumo: "Quem muda com o dono é o to be, não o verbo." },
      { titulo: "Os verbos que não aceitam -ing", resumo: "want, know, like e os outros." },
      {
        titulo: "Agora e por enquanto",
        resumo: "O -ing que fala de uma fase, não de um instante.",
      },
    ],
    pronto: false,
  },
  {
    id: "ainda-conta",
    nivel: "solto-no-mundo",
    nome: "O passado que ainda conta",
    promessa: "Entender o present perfect — o tempo que o português não tem.",
    exemplo: "I have lived here for ten years.",
    exemploPt: "Eu moro aqui há dez anos.",
    porQueTrava:
      "Não existe equivalente em português, então traduzir não resolve: tem que entender a ideia de um passado que ainda está acontecendo ou ainda importa. É o tempo que mais trava gente de nível intermediário.",
    minutos: 22,
    ferramenta: "linha-do-tempo",
    aulas: [
      { titulo: "O passado que encosta no agora", resumo: "A ideia, antes da regra." },
      { titulo: "have, has e o particípio", resumo: "A terceira coluna dos irregulares." },
      { titulo: "for e since", resumo: "Quanto tempo, e desde quando." },
      { titulo: "Quando NÃO usar", resumo: "Se a frase diz quando aconteceu, é passado simples." },
    ],
    pronto: false,
  },
  {
    id: "conectores",
    nivel: "solto-no-mundo",
    nome: "Costurar ideias",
    promessa: "Sair das frases soltas e começar a falar parágrafos.",
    exemplo: "I wanted to go, but I was tired.",
    exemploPt: "Eu queria ir, mas estava cansada.",
    porQueTrava:
      "Dá para sobreviver sem conectores, e é exatamente isso que faz alguém soar como livro didático em vez de gente conversando. São poucas palavras e um ganho enorme.",
    minutos: 14,
    ferramenta: "raio-x",
    aulas: [
      { titulo: "and, but, so, because", resumo: "Os quatro que resolvem quase tudo." },
      { titulo: "when, if, while", resumo: "Ligar no tempo e na condição." },
      { titulo: "Começar a frase pelo conector", resumo: "O que muda na vírgula." },
    ],
    pronto: false,
  },
  {
    id: "lugar-e-tempo",
    nivel: "solto-no-mundo",
    nome: "in, on, at",
    promessa: "Acertar as preposições de tempo e lugar sem chutar.",
    exemplo: "I work at home on Mondays in the morning.",
    exemploPt: "Eu trabalho em casa às segundas de manhã.",
    porQueTrava:
      "Três palavrinhas que o português resolve com um “em” só. Não tem lógica perfeita, mas tem um padrão visual que funciona: dentro, em cima, no ponto exato. Depois de ver desenhado, não desenxerga mais.",
    minutos: 17,
    ferramenta: "raio-x",
    aulas: [
      { titulo: "Dentro, em cima, no ponto", resumo: "O desenho que organiza as três." },
      { titulo: "No tempo", resumo: "in 2026, on Monday, at six o'clock." },
      { titulo: "No lugar", resumo: "in the box, on the table, at the door." },
    ],
    pronto: false,
  },
];

export function buscarCurso(id: string): Curso | undefined {
  return CURSOS.find((c) => c.id === id);
}

export function cursosDoNivel(nivel: NivelId): Curso[] {
  return CURSOS.filter((c) => c.nivel === nivel);
}

/** O curso por onde quem nunca estudou deve começar. */
export const PRIMEIRO_CURSO = CURSOS[0];

/**
 * O primeiro curso que já tem conteúdo de verdade.
 *
 * A home usa isto para decidir o que oferecer a quem chega sem saber nada:
 * enquanto nenhum curso estiver pronto, mandar a pessoa para uma página que
 * diz "em construção" é pior do que mandá-la para uma ferramenta que funciona.
 * Quando o primeiro curso ficar pronto, a porta volta sozinha ao lugar certo.
 */
export function primeiroCursoPronto(): Curso | undefined {
  return CURSOS.find((c) => c.pronto);
}
