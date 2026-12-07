/**
 * Os mini cursos — que são os pilares da ponte, vistos de perto.
 *
 * Um pilar é uma estrutura que sustenta quase tudo que se fala em inglês.
 * O mini curso é o caminho para erguer esse pilar: a explicação, o treino com
 * as cores, e a ferramenta onde aquilo continua sendo usado depois.
 *
 * **Cada curso tem a cor da parte da frase que ele mexe.** Isso não é enfeite:
 * antes de entrar, a pessoa já sabe se aquele pilar é sobre quem faz (azul),
 * sobre a ação (laranja), sobre o que recebe (verde), sobre a cola (roxo) ou
 * sobre o tempo (amarelo). E a quantidade de laranja no cardápio ensina
 * sozinha uma verdade do inglês: quase tudo que trava a gente está no verbo.
 *
 * Os níveis existem por um motivo prático: quem chega sem saber nada precisa
 * de UM lugar óbvio para clicar, não de dezoito.
 */

import type { Funcao } from "~/motor/funcoes";
import type { FerramentaId } from "./ferramentas";

export type CursoId =
  // Primeiros passos
  | "quem"
  | "pronomes"
  | "to-be"
  | "artigos"
  | "presente"
  | "sons"
  // Ganhando ritmo
  | "passado"
  | "futuro"
  | "negativa"
  | "pergunta"
  | "there-e"
  | "modais"
  // Solto no mundo
  | "acontecendo"
  | "ainda-conta"
  | "conectores"
  | "lugar-e-tempo"
  | "comparar"
  | "phrasal";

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
      "O chão de tudo: quem faz a ação, os pronomes, o verbo que não traduz, o presente e os sons que a nossa boca não conhece. Depois daqui você monta frases simples e as pessoas entendem.",
  },
  {
    id: "ganhando-ritmo",
    nome: "Ganhando ritmo",
    paraQuem: "Já monto frases, mas travo na hora de mudar o tempo",
    descricao:
      "Sair do presente: contar o que aconteceu, falar do que vem, dizer que não, fazer perguntas e usar os verbos de poder e dever. É aqui que a conversa deixa de ser um bloco só.",
  },
  {
    id: "solto-no-mundo",
    nome: "Solto no mundo",
    paraQuem: "Me viro, mas quero soar natural",
    descricao:
      "Os tempos que o português não tem, a cola entre as ideias, as três preposições que a gente resolve com um “em” só, e os verbos que mudam de sentido quando ganham uma palavrinha atrás.",
  },
];

/** A cor do curso: a função da frase que ele mexe. "ponte" é para o que não é função. */
export type CorDoCurso = Funcao | "ponte";

export type Curso = {
  id: CursoId;
  nivel: NivelId;
  nome: string;
  cor: CorDoCurso;
  /** Uma linha: o que ela consegue fazer depois. */
  promessa: string;
  /** A frase que resume o curso, pintada na tela. */
  exemplo: string;
  exemploPt: string;
  /** Por que isso trava brasileiro, dito sem meia palavra. */
  porQueTrava: string;
  /** Quanto tempo leva, de verdade. */
  minutos: number;
  /** Quantas aulas — o conteúdo mora em dados/aulas/. */
  aulas: number;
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
    cor: "quem",
    promessa: "Montar qualquer frase sem esquecer quem está fazendo a coisa.",
    exemplo: "I work and she studies.",
    exemploPt: "Eu trabalho e ela estuda.",
    porQueTrava:
      "Em português a gente diz “estudei” e pronto. Em inglês não existe frase sem dono: o I, o she, o it têm que estar lá, mesmo quando parecem óbvios. Esquecer disso é o erro número um de quem está começando.",
    minutos: 12,
    aulas: 3,
    ferramenta: "raio-x",
    pronto: true,
  },
  {
    id: "pronomes",
    nivel: "primeiros-passos",
    nome: "Eu, me, meu",
    cor: "quem",
    promessa: "Parar de trocar I com me, e he com his, sem ter que pensar.",
    exemplo: "She gave me her book, and I gave her mine.",
    exemploPt: "Ela me deu o livro dela, e eu dei o meu para ela.",
    porQueTrava:
      "São três famílias de palavras parecidíssimas — I/me/my, he/him/his, they/them/their — e o português embaralha todas elas de outro jeito. A boa notícia é que a posição na frase decide tudo: antes do verbo é uma família, depois é outra, colado num substantivo é a terceira.",
    minutos: 15,
    aulas: 4,
    ferramenta: "raio-x",
    pronto: true,
  },
  {
    id: "to-be",
    nivel: "primeiros-passos",
    nome: "O verbo que não traduz",
    cor: "acao",
    promessa: "Usar am, is e are sem travar — e saber quando eles não entram.",
    exemplo: "She is tired because I am late.",
    exemploPt: "Ela está cansada porque eu estou atrasado.",
    porQueTrava:
      "Ser e estar são a mesma palavra lá, e ela aparece onde o português não põe verbo nenhum: “I am hungry” é, ao pé da letra, “eu sou faminto”. Depois que isso cai a ficha, metade das frases do dia a dia se abre.",
    minutos: 16,
    aulas: 4,
    ferramenta: "linha-do-tempo",
    pronto: true,
  },
  {
    id: "artigos",
    nivel: "primeiros-passos",
    nome: "Um, uma, o, a",
    cor: "oque",
    promessa: "Saber quando entra a, quando entra the, e quando não entra nada.",
    exemplo: "I bought a book. The book was about dogs.",
    exemploPt: "Comprei um livro. O livro era sobre cachorros.",
    porQueTrava:
      "O inglês tem uma regra que o português não tem: quando a coisa é nova na conversa, usa-se a; quando já se falou dela, the. E tem o caso que mais pega: falando de algo em geral, no plural, não entra artigo nenhum — “I like dogs”, nunca “I like the dogs”.",
    minutos: 14,
    aulas: 3,
    ferramenta: "raio-x",
    pronto: true,
  },
  {
    id: "presente",
    nivel: "primeiros-passos",
    nome: "O que é sempre verdade",
    cor: "acao",
    promessa: "Falar de rotina e de fato, e lembrar do -s que só o he/she/it leva.",
    exemplo: "He works every day.",
    exemploPt: "Ele trabalha todo dia.",
    porQueTrava:
      "Aquele -s solitário do he/she/it não existe em nenhum outro lugar da língua, e é o erro que mais denuncia quem está começando. A boa notícia: é uma regra só, e ela nunca muda.",
    minutos: 14,
    aulas: 3,
    ferramenta: "linha-do-tempo",
    pronto: true,
  },
  {
    id: "sons",
    nivel: "primeiros-passos",
    nome: "Os sons que a gente não tem",
    cor: "ponte",
    promessa: "Falar th, o i curto e o r americano sem decorar sotaque errado.",
    exemplo: "I think this ship is cheap.",
    exemploPt: "Eu acho que este navio é barato.",
    porQueTrava:
      "Escrever “uóter” resolve hoje e atrapalha para sempre. Alguns sons do inglês simplesmente não existem na nossa boca, e se ninguém avisa, a pessoa decora o jeito errado e não tira mais. Melhor tratar isso no primeiro mês do que no quinto ano.",
    minutos: 18,
    aulas: 4,
    ferramenta: "raio-x",
    pronto: true,
  },

  // ---------------------------------------------------------- ganhando ritmo
  {
    id: "passado",
    nivel: "ganhando-ritmo",
    nome: "O que já acabou",
    cor: "acao",
    promessa: "Contar o que aconteceu, com os regulares e os irregulares que importam.",
    exemplo: "I watched a movie yesterday.",
    exemploPt: "Eu assisti a um filme ontem.",
    porQueTrava:
      "O -ed resolve a maioria, mas os cinquenta verbos mais usados do inglês são justamente os irregulares. Não tem jeito: esses se decoram. A ferramenta mostra qual é qual na hora.",
    minutos: 20,
    aulas: 3,
    ferramenta: "linha-do-tempo",
    pronto: false,
  },
  {
    id: "futuro",
    nivel: "ganhando-ritmo",
    nome: "O que ainda vem",
    cor: "acao",
    promessa: "Falar do futuro de dois jeitos e saber quando cada um soa natural.",
    exemplo: "We will travel tomorrow.",
    exemploPt: "Nós vamos viajar amanhã.",
    porQueTrava:
      "É o tempo mais fácil do inglês e quase ninguém aproveita: o verbo não muda, só entra um will na frente. O que confunde mesmo é escolher entre will e going to — e aí tem uma regra simples que ninguém conta.",
    minutos: 13,
    aulas: 3,
    ferramenta: "linha-do-tempo",
    pronto: false,
  },
  {
    id: "negativa",
    nivel: "ganhando-ritmo",
    nome: "Dizer que não",
    cor: "acao",
    promessa: "Negar qualquer frase, em qualquer tempo, sem embaralhar o verbo.",
    exemplo: "I didn't like the movie.",
    exemploPt: "Eu não gostei do filme.",
    porQueTrava:
      "Em português o “não” entra na frente e acabou. Em inglês ele vem com um ajudante, e o ajudante rouba o tempo do verbo: é didn't like, nunca didn't liked. Quem entende essa troca para de errar para sempre.",
    minutos: 16,
    aulas: 3,
    ferramenta: "raio-x",
    pronto: false,
  },
  {
    id: "pergunta",
    nivel: "ganhando-ritmo",
    nome: "Virar a frase do avesso",
    cor: "acao",
    promessa: "Perguntar sem medo: do, does, did e as perguntas com what, where, when.",
    exemplo: "Where did you go?",
    exemploPt: "Aonde você foi?",
    porQueTrava:
      "A gente pergunta só mudando a entonação. Eles mudam a ordem das palavras, e sem isso a pergunta não existe. É uma ginástica nova, e ela fica automática mais rápido do que parece.",
    minutos: 18,
    aulas: 3,
    ferramenta: "raio-x",
    pronto: false,
  },
  {
    id: "there-e",
    nivel: "ganhando-ritmo",
    nome: "Tem alguma coisa aí",
    cor: "quem",
    promessa: "Dizer que existe, que tem, que havia — sem usar o verbo errado.",
    exemplo: "There are three cats in the garden.",
    exemploPt: "Tem três gatos no jardim.",
    porQueTrava:
      "Nosso “tem” vira have na cabeça da gente, e sai “has three cats in the garden”, que não quer dizer nada. O inglês usa uma construção própria para existência, e ela não se parece com nada que a gente tenha.",
    minutos: 12,
    aulas: 3,
    ferramenta: "raio-x",
    pronto: false,
  },
  {
    id: "modais",
    nivel: "ganhando-ritmo",
    nome: "Posso, devo, consigo",
    cor: "acao",
    promessa: "Usar can, should, must e might para pedir, sugerir e supor.",
    exemplo: "You should rest. I can help you tomorrow.",
    exemploPt: "Você deveria descansar. Eu posso te ajudar amanhã.",
    porQueTrava:
      "São fáceis de usar — não mudam com o sujeito e deixam o verbo cru — mas difíceis de escolher. A diferença entre must e should é a diferença entre mandar e sugerir, e trocar um pelo outro muda bastante o que a pessoa ouve.",
    minutos: 17,
    aulas: 3,
    ferramenta: "linha-do-tempo",
    pronto: false,
  },

  // ---------------------------------------------------------- solto no mundo
  {
    id: "acontecendo",
    nivel: "solto-no-mundo",
    nome: "O que está acontecendo agora",
    cor: "acao",
    promessa: "Usar o -ing com naturalidade, e parar de usar onde ele não cabe.",
    exemplo: "She is working right now.",
    exemploPt: "Ela está trabalhando agora.",
    porQueTrava:
      "O -ing é parecido com o nosso gerúndio, e é por isso que escorrega: tem verbo que simplesmente não aceita -ing, por mais natural que soe em português. “I am wanting” não existe.",
    minutos: 15,
    aulas: 3,
    ferramenta: "linha-do-tempo",
    pronto: false,
  },
  {
    id: "ainda-conta",
    nivel: "solto-no-mundo",
    nome: "O passado que ainda conta",
    cor: "acao",
    promessa: "Entender o present perfect — o tempo que o português não tem.",
    exemplo: "I have lived here for ten years.",
    exemploPt: "Eu moro aqui há dez anos.",
    porQueTrava:
      "Não existe equivalente em português, então traduzir não resolve: tem que entender a ideia de um passado que ainda está acontecendo ou ainda importa. É o tempo que mais trava gente de nível intermediário.",
    minutos: 22,
    aulas: 4,
    ferramenta: "linha-do-tempo",
    pronto: false,
  },
  {
    id: "conectores",
    nivel: "solto-no-mundo",
    nome: "Costurar ideias",
    cor: "cola",
    promessa: "Sair das frases soltas e começar a falar parágrafos.",
    exemplo: "I wanted to go, but I was tired.",
    exemploPt: "Eu queria ir, mas estava cansada.",
    porQueTrava:
      "Dá para sobreviver sem conectores, e é exatamente isso que faz alguém soar como livro didático em vez de gente conversando. São poucas palavras e um ganho enorme.",
    minutos: 14,
    aulas: 3,
    ferramenta: "raio-x",
    pronto: false,
  },
  {
    id: "lugar-e-tempo",
    nivel: "solto-no-mundo",
    nome: "in, on, at",
    cor: "quando",
    promessa: "Acertar as preposições de tempo e lugar sem chutar.",
    exemplo: "I work at home on Mondays in the morning.",
    exemploPt: "Eu trabalho em casa às segundas de manhã.",
    porQueTrava:
      "Três palavrinhas que o português resolve com um “em” só. Não tem lógica perfeita, mas tem um padrão visual que funciona: dentro, em cima, no ponto exato. Depois de ver desenhado, não desenxerga mais.",
    minutos: 17,
    aulas: 3,
    ferramenta: "raio-x",
    pronto: false,
  },
  {
    id: "comparar",
    nivel: "solto-no-mundo",
    nome: "Maior, melhor, o melhor de todos",
    cor: "oque",
    promessa: "Comparar duas coisas e eleger a campeã, sem dobrar a regra.",
    exemplo: "This one is cheaper, but that one is more beautiful.",
    exemploPt: "Este é mais barato, mas aquele é mais bonito.",
    porQueTrava:
      "Tem duas formas de comparar e a escolha depende do tamanho da palavra: curta ganha -er, comprida pede more. Errar aí gera o clássico “more cheaper”, que soa como “mais mais barato”.",
    minutos: 15,
    aulas: 3,
    ferramenta: "raio-x",
    pronto: false,
  },
  {
    id: "phrasal",
    nivel: "solto-no-mundo",
    nome: "Os verbos que mudam de sentido",
    cor: "acao",
    promessa: "Entender por que give up não tem nada a ver com dar.",
    exemplo: "I gave up. Let's work it out tomorrow.",
    exemploPt: "Eu desisti. Vamos resolver isso amanhã.",
    porQueTrava:
      "São verbos comuns que, com uma palavrinha atrás, viram outra coisa completamente. Não dá para traduzir pedaço por pedaço, e é por isso que a pessoa entende cada palavra de uma frase e mesmo assim não entende a frase.",
    minutos: 20,
    aulas: 3,
    ferramenta: "palavras",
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

/** O curso seguinte na travessia, para o fim de cada aula ter para onde apontar. */
export function proximoCurso(id: CursoId): Curso | undefined {
  const i = CURSOS.findIndex((c) => c.id === id);
  return i >= 0 ? CURSOS[i + 1] : undefined;
}
