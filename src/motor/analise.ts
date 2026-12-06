/**
 * O motor de cores: recebe uma frase em inglês e devolve cada pedaço com a sua
 * função, para a tela pintar.
 *
 * Isso aqui não é um analisador gramatical completo, e a escolha é consciente:
 * um de verdade pesaria megabytes, precisaria de servidor e ainda erraria.
 * O que existe aqui acerta o inglês do dia a dia por três caminhos, nesta ordem:
 *
 *   1. palavras que só podem ser uma coisa (I, because, yesterday, the)
 *   2. o grupo verbal, montado a partir dos verbos de apoio (will have been...)
 *   3. a posição na frase: antes do verbo é quem faz, depois é o que recebe
 *
 * Quando erra, erra de forma inofensiva — pinta de "resto" em vez de inventar.
 * E a frase inteira continua legível, que é o que importa.
 */

import {
  AUXILIARES,
  CONECTORES,
  ESTRUTURAIS,
  INICIOS_DE_TEMPO,
  MARCADORES_DE_TEMPO,
  NEGATIVAS,
  NUCLEOS_DE_TEMPO,
  OBJETO_OU_POSSE,
  PREPOSICOES_DE_TEMPO,
  PRONOMES_OBJETO,
  PRONOMES_SUJEITO,
  SUJEITOS_PUROS,
  type Funcao,
} from "./funcoes";
import { VERBOS } from "./verbos";

export type Peca = {
  /** O texto como aparece na tela, com a maiúscula original. */
  texto: string;
  /** Minúsculo e sem pontuação, para procurar em listas e no dicionário. */
  chave: string;
  funcao: Funcao;
  /** true para vírgulas, pontos e aspas: não recebem cor nem pronúncia. */
  pontuacao?: boolean;
  /** Em um grupo verbal de várias palavras, qual é o verbo principal. */
  nucleo?: boolean;
};

const SO_PONTUACAO = /^[^\p{L}\p{N}]+$/u;

/**
 * Quebra a frase em pedaços.
 *
 * Contração de sujeito com verbo (I'm, he's, we'll) sai separada de propósito:
 * ver "I" azul e "'m" laranja é a forma mais rápida de entender que I'm é I + am.
 * Já a contração negativa (didn't) fica inteira, porque did e not são a mesma ação.
 */
export function fatiar(frase: string): string[] {
  const pedacos: string[] = [];
  const bruto = frase.trim().match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)*|[^\s\p{L}\p{N}]+/gu) ?? [];

  for (const p of bruto) {
    const m = /^([\p{L}\p{N}]+)(['’](?:m|s|re|ve|ll|d))$/iu.exec(p);
    const negativa = /^[\p{L}]+n['’]t$/iu.test(p);
    if (m && !negativa) {
      pedacos.push(m[1], m[2].replace("’", "'"));
    } else {
      pedacos.push(p.replace("’", "'"));
    }
  }
  return pedacos;
}

/** Tira pontuação das pontas e baixa a caixa: `Don't,` → `don't`. */
function chaveDe(texto: string): string {
  return texto
    .toLowerCase()
    .replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, "")
    .replace("’", "'");
}

/** Sobras de contração que pertencem à ação: 'm, 's, 're, 've, 'll, 'd. */
const SOBRAS_DE_VERBO = new Set(["'m", "'s", "'re", "'ve", "'ll", "'d"]);

function ehVerbo(chave: string): boolean {
  return VERBOS.has(chave) || AUXILIARES.has(chave) || SOBRAS_DE_VERBO.has(chave);
}

function ehApoio(chave: string): boolean {
  return AUXILIARES.has(chave) || NEGATIVAS.has(chave) || SOBRAS_DE_VERBO.has(chave);
}

/** Advérbios que se metem no meio do grupo verbal: "will never forget". */
const ADVERBIOS_NO_MEIO = new Set([
  "never",
  "always",
  "already",
  "just",
  "still",
  "often",
  "usually",
  "sometimes",
  "really",
  "probably",
  "also",
  "only",
  "almost",
  "ever",
  "nearly",
  "certainly",
  "definitely",
]);

/**
 * Expressão de tempo com mais de uma palavra: "every day", "last week",
 * "next month". Devolve quantos pedaços ela ocupa, ou 0 se não for uma.
 */
function tamanhoDaExpressaoDeTempo(chaves: string[], i: number): number {
  if (INICIOS_DE_TEMPO.has(chaves[i])) {
    if (NUCLEOS_DE_TEMPO.has(chaves[i + 1] ?? "")) return 2;
    // "every single day", "last three weeks"
    if (NUCLEOS_DE_TEMPO.has(chaves[i + 2] ?? "")) return 3;
    return 0;
  }

  // "on Mondays", "in the morning", "for ten years": a preposição faz parte do
  // quando. A mesma preposição abre lugar ("at home"), então quem decide é a
  // palavra que vem depois dela, não ela mesma.
  if (PREPOSICOES_DE_TEMPO.has(chaves[i])) {
    for (let k = 1; k <= 3 && i + k < chaves.length; k++) {
      if (NUCLEOS_DE_TEMPO.has(chaves[i + k]) || ehAno(chaves[i + k])) return k + 1;
      // Só pula o que costuma vir no meio: artigo, posse, número ou qualificador.
      const meio = chaves[i + k];
      const pulavel =
        ESTRUTURAIS.has(meio) ||
        /^\d+$/.test(meio) ||
        INICIOS_DE_TEMPO.has(meio) ||
        NUMEROS.has(meio);
      if (!pulavel) return 0;
    }
  }
  return 0;
}

/** Um ano (1998, 2026) é tanto um tempo quanto qualquer "yesterday". */
function ehAno(chave: string): boolean {
  return /^(1[89]|20)\d{2}$/.test(chave);
}

/** Números por extenso, que aparecem em "for ten years", "in two weeks". */
const NUMEROS = new Set([
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "hundred",
  "few",
  "several",
  "many",
  "couple",
]);

/**
 * Analisa a frase e devolve cada pedaço com a sua função.
 * Nunca lança erro: frase vazia devolve lista vazia.
 */
export function analisar(frase: string): Peca[] {
  const textos = fatiar(frase);
  const chaves = textos.map(chaveDe);
  const funcoes: (Funcao | null)[] = new Array(textos.length).fill(null);
  const nucleos = new Set<number>();

  // --- 1. O que só pode ser uma coisa -------------------------------------
  for (let i = 0; i < textos.length; i++) {
    const chave = chaves[i];
    if (!chave || SO_PONTUACAO.test(textos[i])) {
      funcoes[i] = "resto";
      continue;
    }
    // Algumas palavras são conector e preposição de tempo ao mesmo tempo:
    // "since I was a kid" liga duas ideias, "since 2020" diz quando. Quem
    // decide é o que vem depois, então essas ficam para o passo seguinte.
    const podeSerTempo =
      PREPOSICOES_DE_TEMPO.has(chave) && tamanhoDaExpressaoDeTempo(chaves, i) > 0;
    if (CONECTORES.has(chave) && !podeSerTempo) funcoes[i] = "cola";
    else if (MARCADORES_DE_TEMPO.has(chave)) funcoes[i] = "quando";
  }

  // --- 2. Expressões de tempo de várias palavras ---------------------------
  for (let i = 0; i < textos.length; i++) {
    if (funcoes[i]) continue;
    const tamanho = tamanhoDaExpressaoDeTempo(chaves, i);
    if (tamanho) {
      for (let k = i; k < i + tamanho; k++) funcoes[k] = "quando";
      i += tamanho - 1;
    }
  }

  // --- 3. Os grupos verbais ------------------------------------------------
  // Um grupo começa num verbo de apoio ou num verbo conhecido e engole os
  // apoios, as negativas e os advérbios do meio até fechar no verbo principal.
  let i = 0;
  let achouVerbo = false;
  while (i < textos.length) {
    const chave = chaves[i];
    if (funcoes[i] || !chave || !(ehApoio(chave) || VERBOS.has(chave))) {
      i++;
      continue;
    }

    const inicio = i;
    let fim = i;
    let ultimoVerbo = ehApoio(chave) ? -1 : i;

    let j = i + 1;
    while (j < textos.length) {
      const seguinte = chaves[j];
      if (!seguinte || funcoes[j] === "cola" || funcoes[j] === "quando") break;
      if (ehApoio(seguinte) || ADVERBIOS_NO_MEIO.has(seguinte)) {
        fim = j;
        j++;
        continue;
      }
      // "going to study" e "want to learn": o to faz parte da ação.
      if (seguinte === "to" && ehVerbo(chaves[j + 1] ?? "")) {
        fim = j + 1;
        ultimoVerbo = j + 1;
        j += 2;
        continue;
      }
      if (VERBOS.has(seguinte)) {
        fim = j;
        ultimoVerbo = j;
        j++;
        continue;
      }
      break;
    }

    for (let k = inicio; k <= fim; k++) {
      if (!funcoes[k]) funcoes[k] = "acao";
    }
    // Advérbio no meio do grupo é advérbio, não ação: fica no resto.
    for (let k = inicio; k <= fim; k++) {
      if (ADVERBIOS_NO_MEIO.has(chaves[k])) funcoes[k] = "resto";
    }
    nucleos.add(ultimoVerbo === -1 ? fim : ultimoVerbo);
    achouVerbo = true;
    i = fim + 1;
  }

  // --- 4. Quem faz e o que recebe, pela posição ----------------------------
  const primeiroVerbo = funcoes.findIndex((f) => f === "acao");
  for (let k = 0; k < textos.length; k++) {
    if (funcoes[k]) continue;
    const chave = chaves[k];

    // I, he, she, we, they: não existem como objeto em inglês, então são
    // sempre o dono da ação — inclusive na segunda oração, depois do "because".
    if (SUJEITOS_PUROS.has(chave)) {
      funcoes[k] = "quem";
      continue;
    }
    if (PRONOMES_SUJEITO.has(chave) && (!achouVerbo || k < primeiroVerbo)) {
      funcoes[k] = "quem";
      continue;
    }
    // "her homework" é posse (e aí é só o resto); "I called her" é objeto.
    if (OBJETO_OU_POSSE.has(chave)) {
      const seguinte = chaves[k + 1] ?? "";
      const temSubstantivoDepois =
        seguinte !== "" &&
        !ESTRUTURAIS.has(seguinte) &&
        !ehVerbo(seguinte) &&
        !CONECTORES.has(seguinte);
      funcoes[k] = temSubstantivoDepois ? "resto" : "oque";
      continue;
    }
    if (PRONOMES_OBJETO.has(chave)) {
      funcoes[k] = "oque";
      continue;
    }
    if (ESTRUTURAIS.has(chave)) {
      funcoes[k] = "resto";
      continue;
    }
    // Sobrou um substantivo: antes do verbo é quem faz, depois é o que recebe.
    funcoes[k] = achouVerbo && k > primeiroVerbo ? "oque" : "quem";
  }

  return textos.map((texto, k) => ({
    texto,
    chave: chaves[k],
    funcao: funcoes[k] ?? "resto",
    ...(SO_PONTUACAO.test(texto) ? { pontuacao: true } : {}),
    ...(nucleos.has(k) ? { nucleo: true } : {}),
  }));
}

/** As palavras da frase que têm pronúncia (sem a pontuação). */
export function palavrasDe(pecas: Peca[]): string[] {
  return pecas.filter((p) => !p.pontuacao && p.chave).map((p) => p.chave);
}
