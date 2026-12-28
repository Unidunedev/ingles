/**
 * As cores da Ponte.
 *
 * Cada pedaço de uma frase em inglês recebe uma função, e a função sempre tem a
 * mesma cor — em toda tela, em toda frase, para sempre. É isso que faz o olho
 * aprender a estrutura antes da cabeça entender a regra, do mesmo jeito que a
 * gente lê código colorido sem pensar.
 *
 * O "resto" (artigos, preposições) fica na cor normal do texto, não apagado:
 * ele importa, só não muda a estrutura da frase.
 */

export type Funcao = "quem" | "acao" | "oque" | "cola" | "quando" | "resto";

export const FUNCOES: Record<Funcao, { nome: string; curto: string; explica: string }> = {
  quem: {
    nome: "quem faz",
    curto: "quem",
    explica:
      "O dono da ação. Em inglês ele quase nunca pode sumir: a gente diz “estudei”, eles precisam dizer “I studied”.",
  },
  acao: {
    nome: "a ação",
    curto: "ação",
    explica:
      "O coração da frase, e o único pedaço que muda de forma quando o tempo muda. Quando a ação tem duas ou três palavras (will go, didn't like), elas são uma coisa só.",
  },
  oque: {
    nome: "o quê / onde",
    curto: "o quê",
    explica:
      "Quem recebe a ação, ou o lugar dela. Em inglês vem logo depois do verbo, quase sempre.",
  },
  cola: {
    nome: "a cola",
    curto: "cola",
    explica:
      "Liga duas ideias: and, but, because, so, when. É o que separa falar por frases soltas de falar de verdade.",
  },
  quando: {
    nome: "quando",
    curto: "quando",
    explica:
      "O tempo dito por fora: yesterday, every day, tomorrow. É a pista que avisa qual forma do verbo usar.",
  },
  resto: {
    nome: "o resto",
    curto: "resto",
    explica:
      "Artigos e preposições (the, a, to, in). Importam para a frase soar certa, mas não mudam a estrutura.",
  },
};

/**
 * Pronomes que em inglês só existem como dono da ação — não há "me gosto"
 * nem nada parecido. Por isso são sempre "quem", em qualquer posição da
 * frase: numa segunda oração ("…because she was tired") o she continua sujeito.
 */
export const SUJEITOS_PUROS = new Set(["i", "he", "she", "we", "they", "who"]);

/** Sujeitos que também podem aparecer depois do verbo: aí decide a posição. */
export const PRONOMES_SUJEITO = new Set([
  ...SUJEITOS_PUROS,
  "you",
  "it",
  "nobody",
  "everybody",
  "somebody",
  "everyone",
  "someone",
  "nothing",
  "everything",
  "something",
  "this",
  "that",
  "these",
  "those",
]);

/** Pronomes que só aparecem depois do verbo. */
export const PRONOMES_OBJETO = new Set([
  "me",
  "him",
  "her",
  "us",
  "them",
  "myself",
  "yourself",
  "himself",
  "herself",
  "ourselves",
  "themselves",
  "itself",
]);

/**
 * Palavras que são pronome objeto e possessivo ao mesmo tempo.
 * "I called her" (objeto) contra "her homework" (possessivo, e aí é só o resto).
 * Quem decide é se vem um substantivo logo depois.
 */
export const OBJETO_OU_POSSE = new Set(["her", "his", "its"]);

/** Verbos de apoio: sozinhos ou grudados num verbo principal, são sempre a ação. */
export const AUXILIARES = new Set([
  "am",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "do",
  "does",
  "did",
  "have",
  "has",
  "had",
  "will",
  "would",
  "can",
  "could",
  "shall",
  "should",
  "may",
  "might",
  "must",
  "going", // em "going to"
]);

/** Negativas e contrações que fazem parte da ação. */
export const NEGATIVAS = new Set([
  "not",
  "n't",
  "don't",
  "doesn't",
  "didn't",
  "won't",
  "wouldn't",
  "can't",
  "cannot",
  "couldn't",
  "shouldn't",
  "isn't",
  "aren't",
  "wasn't",
  "weren't",
  "haven't",
  "hasn't",
  "hadn't",
  "mustn't",
  "shan't",
  "ain't",
]);

/** Conectores: a cola entre ideias. */
export const CONECTORES = new Set([
  "and",
  "but",
  "or",
  "so",
  "because",
  "although",
  "though",
  "while",
  "when",
  "if",
  "unless",
  "until",
  "since",
  "after",
  "before",
  "as",
  "whereas",
  "however",
  "therefore",
  "then",
  "also",
  "besides",
  "yet",
  "nor",
  "either",
  "neither",
]);

/** Marcadores de tempo: a pista que diz qual forma do verbo usar. */
export const MARCADORES_DE_TEMPO = new Set([
  "yesterday",
  "today",
  "tomorrow",
  "now",
  "tonight",
  "soon",
  "later",
  "already",
  "still",
  "yet",
  "ago",
  "always",
  "never",
  "often",
  "sometimes",
  "usually",
  "rarely",
  "seldom",
  "daily",
  "weekly",
  "monthly",
  "yearly",
  "recently",
  "lately",
  "once",
  "twice",
  "nowadays",
  "currently",
]);

/** Começos de expressão de tempo com mais de uma palavra: "every day", "last week". */
export const INICIOS_DE_TEMPO = new Set(["every", "last", "next", "this", "these", "all"]);
export const NUCLEOS_DE_TEMPO = new Set([
  "o'clock",
  "noon",
  "midnight",
  "day",
  "days",
  "week",
  "weeks",
  "month",
  "months",
  "year",
  "years",
  "morning",
  "mornings",
  "afternoon",
  "afternoons",
  "evening",
  "evenings",
  "night",
  "nights",
  "weekend",
  "weekends",
  "time",
  "times",
  "hour",
  "hours",
  "minute",
  "minutes",
  "second",
  "seconds",
  "summer",
  "winter",
  "spring",
  "fall",
  "autumn",
  "monday",
  "mondays",
  "tuesday",
  "tuesdays",
  "wednesday",
  "wednesdays",
  "thursday",
  "thursdays",
  "friday",
  "fridays",
  "saturday",
  "saturdays",
  "sunday",
  "sundays",
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
  "christmas",
  "birthday",
]);

/**
 * Preposições que podem abrir uma expressão de tempo: "on Mondays",
 * "in the morning", "for ten years". A mesma preposição abre lugar também
 * ("at home"), então quem decide é a palavra que vem depois.
 */
export const PREPOSICOES_DE_TEMPO = new Set([
  "in",
  "on",
  "at",
  "during",
  "since",
  "until",
  "for",
  "within",
]);

/** Artigos, preposições e companhia: o resto. */
export const ESTRUTURAIS = new Set([
  "the",
  "a",
  "an",
  "to",
  "of",
  "in",
  "on",
  "at",
  "for",
  "with",
  "from",
  "by",
  "about",
  "into",
  "over",
  "under",
  "between",
  "through",
  "during",
  "without",
  "within",
  "across",
  "behind",
  "up",
  "down",
  "out",
  "off",
  "than",
  "very",
  "really",
  "just",
  "only",
  "too",
  "my",
  "your",
  "his",
  "its",
  "our",
  "their",
]);
