/**
 * Tabela de sons do inglês americano.
 *
 * O CMU Pronouncing Dictionary (Carnegie Mellon, licença BSD) escreve cada palavra
 * como uma sequência de sons no alfabeto ARPAbet — "water" vira "W AO1 T ER0".
 * Aqui a gente traduz cada som em três coisas que a usuária vê na tela:
 *
 *   ipa   → o símbolo oficial (/ˈwɔː.tɚ/), que ela aprende a ler só de tanto ver
 *   pt    → como ler agora, com letras que ela já conhece ("uó-der")
 *   nota  → quando o som NÃO existe no português, o aviso que explica a armadilha
 *
 * O respelling em português é uma muleta honesta: serve pra ela falar hoje,
 * e os avisos existem justamente pra ela não achar que "th" é "f" pra sempre.
 */

/** Um som que o português não tem. Vira aviso na tela, com um jeito de treinar. */
export type Armadilha = {
  /** Identificador curto, usado como chave em CSS e em conteúdo. */
  id: string;
  titulo: string;
  /** Explicação curta, em português, do que fazer com a boca. */
  comoFazer: string;
  /** Par mínimo: duas palavras que só diferem nesse som. */
  parMinimo?: [string, string];
};

export const ARMADILHAS: Record<string, Armadilha> = {
  th_surdo: {
    id: "th_surdo",
    titulo: "o th de think",
    comoFazer:
      "Ponta da língua entre os dentes e sopra. Não é 'f' nem 's': se a língua não aparecer, saiu errado.",
    parMinimo: ["think", "sink"],
  },
  th_sonoro: {
    id: "th_sonoro",
    titulo: "o th de this",
    comoFazer:
      "Mesma língua entre os dentes do think, mas agora com voz, vibrando. Não é 'd': 'this' não é 'dis'.",
    parMinimo: ["they", "day"],
  },
  i_curto: {
    id: "i_curto",
    titulo: "o i curto de ship",
    comoFazer:
      "Um i preguiçoso, mais perto do 'e', com a boca relaxada. O i longo de 'sheep' é esticado e sorrindo.",
    parMinimo: ["ship", "sheep"],
  },
  u_curto: {
    id: "u_curto",
    titulo: "o u curto de book",
    comoFazer: "Um u curto e frouxo, quase 'ô'. Nada do u esticado de 'food'.",
    parMinimo: ["full", "fool"],
  },
  schwa: {
    id: "schwa",
    titulo: "o som preguiçoso (ə)",
    comoFazer:
      "O som mais comum do inglês e o mais invisível: toda sílaba fraca vira esse 'ã' murchinho. É ele que dá ritmo à frase.",
  },
  r_americano: {
    id: "r_americano",
    titulo: "o r americano",
    comoFazer:
      "A língua se encolhe pro meio da boca sem encostar em nada. Não é o r de 'carro' nem o de 'porta'.",
  },
  er: {
    id: "er",
    titulo: "o er de her",
    comoFazer: "Vogal e r ao mesmo tempo, com a língua enrolada. Uma só, não duas.",
  },
  ae: {
    id: "ae",
    titulo: "o a de cat",
    comoFazer: "Entre o 'á' e o 'é', com a boca aberta e esticada pros lados. Não é o nosso 'á'.",
    parMinimo: ["cat", "cut"],
  },
  h_soprado: {
    id: "h_soprado",
    titulo: "o h soprado",
    comoFazer: "Só ar saindo, como quem embaça um óculos. Não é o nosso 'r' de 'rato'.",
  },
  ng: {
    id: "ng",
    titulo: "o ng do final",
    comoFazer: "O som morre no fundo da boca. Não termine com 'g' solto: 'sing' não é 'sin-gui'.",
  },
};

/** Como cada som do ARPAbet vira símbolo oficial, leitura em português e aviso. */
type Som = { ipa: string; pt: string; armadilha?: string; vogal?: boolean };

export const SONS: Record<string, Som> = {
  // Vogais
  AA: { ipa: "ɑ", pt: "á", vogal: true },
  AE: { ipa: "æ", pt: "é", armadilha: "ae", vogal: true },
  AH: { ipa: "ʌ", pt: "â", vogal: true },
  AO: { ipa: "ɔ", pt: "ó", vogal: true },
  AW: { ipa: "aʊ", pt: "áu", vogal: true },
  AY: { ipa: "aɪ", pt: "ái", vogal: true },
  EH: { ipa: "ɛ", pt: "é", vogal: true },
  ER: { ipa: "ɝ", pt: "ãr", armadilha: "er", vogal: true },
  EY: { ipa: "eɪ", pt: "êi", vogal: true },
  IH: { ipa: "ɪ", pt: "i", armadilha: "i_curto", vogal: true },
  IY: { ipa: "i", pt: "ii", vogal: true },
  OW: { ipa: "oʊ", pt: "ôu", vogal: true },
  OY: { ipa: "ɔɪ", pt: "ói", vogal: true },
  UH: { ipa: "ʊ", pt: "u", armadilha: "u_curto", vogal: true },
  UW: { ipa: "u", pt: "uu", vogal: true },

  // Consoantes
  B: { ipa: "b", pt: "b" },
  CH: { ipa: "tʃ", pt: "tch" },
  D: { ipa: "d", pt: "d" },
  // O toque rápido: o t de "water" na boca de um americano. Ver aplicarToqueRapido.
  DX: { ipa: "ɾ", pt: "d" },
  DH: { ipa: "ð", pt: "dh", armadilha: "th_sonoro" },
  F: { ipa: "f", pt: "f" },
  G: { ipa: "ɡ", pt: "g" },
  HH: { ipa: "h", pt: "h", armadilha: "h_soprado" },
  JH: { ipa: "dʒ", pt: "dj" },
  K: { ipa: "k", pt: "k" },
  L: { ipa: "l", pt: "l" },
  M: { ipa: "m", pt: "m" },
  N: { ipa: "n", pt: "n" },
  NG: { ipa: "ŋ", pt: "ng", armadilha: "ng" },
  P: { ipa: "p", pt: "p" },
  R: { ipa: "ɹ", pt: "r", armadilha: "r_americano" },
  S: { ipa: "s", pt: "s" },
  SH: { ipa: "ʃ", pt: "sh" },
  T: { ipa: "t", pt: "t" },
  TH: { ipa: "θ", pt: "th", armadilha: "th_surdo" },
  V: { ipa: "v", pt: "v" },
  W: { ipa: "w", pt: "u" },
  Y: { ipa: "j", pt: "i" },
  Z: { ipa: "z", pt: "z" },
  ZH: { ipa: "ʒ", pt: "j" },
};

/**
 * Separa o som do número de tonicidade que o CMUdict cola nas vogais.
 * "AO1" → { som: "AO", forca: 1 }. Consoantes não têm número: forca = -1.
 *
 * forca 1 = sílaba forte (a que a usuária precisa acertar),
 * forca 2 = sílaba média, forca 0 = sílaba fraca (onde mora o som preguiçoso).
 */
export function separarTonica(simbolo: string): { som: string; forca: number } {
  const m = /^([A-Z]+)([012])?$/.exec(simbolo);
  if (!m) return { som: simbolo, forca: -1 };
  return { som: m[1], forca: m[2] === undefined ? -1 : Number(m[2]) };
}

/**
 * Vogal fraca (forca 0) vira o som preguiçoso ə, que é o que de fato se ouve.
 * É por isso que "about" soa "ebáut" e não "a-báut": o CMUdict escreve AH0 ali.
 */
export function somDaVogalFraca(som: string, forca: number): Som {
  const base = SONS[som];
  if (!base?.vogal || forca !== 0) return base;
  // IH0 e IY0 continuam soando como i fraco; o resto desaba para o schwa.
  if (som === "IH" || som === "IY") return { ipa: "ɪ", pt: "i", vogal: true };
  if (som === "ER") return { ipa: "ɚ", pt: "ãr", armadilha: "er", vogal: true };
  if (som === "OW" || som === "UW" || som === "UH") return base;
  return { ipa: "ə", pt: "e", armadilha: "schwa", vogal: true };
}
