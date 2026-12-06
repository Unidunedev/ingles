/**
 * Motor de fonética: de "W AO1 T ER0" para o que aparece na tela.
 *
 * Fonte dos dados: CMU Pronouncing Dictionary (Carnegie Mellon University),
 * licença BSD, uso livre inclusive comercial, pedindo apenas que se cite a origem.
 * O script scripts/gerar-fonetica.mjs transforma o dicionário em arquivos por
 * letra dentro de public/dados/fonetica/, carregados sob demanda.
 *
 * A conversão em si (converter) é uma função pura, sem rede e sem React:
 * é ela que os testes cobrem.
 */

import { ARMADILHAS, SONS, separarTonica, somDaVogalFraca } from "./arpabet";

export type Silaba = {
  /** Como se escreve no alfabeto fonético: wɔː, tɚ… */
  ipa: string;
  /** Como ler agora, com letras que a gente já conhece: uó, der… */
  pt: string;
  /** 1 = sílaba forte, 2 = média, 0 = fraca. */
  forca: number;
  /** Sons desta sílaba que o português não tem. */
  armadilhas: string[];
};

export type Pronuncia = {
  palavra: string;
  /** Transcrição inteira, com o acento ˈ antes da sílaba forte. */
  ipa: string;
  silabas: Silaba[];
  /** Índice da sílaba forte em `silabas` (-1 se a palavra não tiver nenhuma). */
  tonica: number;
  /** Todos os sons-armadilha da palavra, sem repetir. */
  armadilhas: string[];
};

/**
 * Duplas de consoantes que o inglês aceita no começo de uma sílaba.
 * Serve para decidir onde a sílaba quebra: em "secret" (S IY K R AH T) o "KR"
 * é um começo válido, então a quebra cai antes dele — se-cret, não sec-ret.
 */
const COMECOS_VALIDOS = new Set([
  "P L",
  "P R",
  "B L",
  "B R",
  "T R",
  "T W",
  "D R",
  "D W",
  "K L",
  "K R",
  "K W",
  "G L",
  "G R",
  "G W",
  "F L",
  "F R",
  "TH R",
  "TH W",
  "SH R",
  "S L",
  "S P",
  "S T",
  "S K",
  "S M",
  "S N",
  "S W",
  "HH Y",
  "P Y",
  "B Y",
  "K Y",
  "F Y",
  "M Y",
  "V Y",
  "S P L",
  "S P R",
  "S T R",
  "S K R",
  "S K W",
]);

function comecoValido(consoantes: string[]): boolean {
  if (consoantes.length <= 1) return true;
  return COMECOS_VALIDOS.has(consoantes.join(" "));
}

/** Quebra a sequência de sons em sílabas: uma vogal por sílaba. */
function silabar(simbolos: string[]): string[][] {
  const vogais: number[] = [];
  simbolos.forEach((s, i) => {
    if (SONS[separarTonica(s).som]?.vogal) vogais.push(i);
  });
  if (vogais.length === 0) return simbolos.length ? [simbolos] : [];

  const silabas: string[][] = [];
  // Tudo que vem antes da primeira vogal entra na primeira sílaba.
  let inicio = 0;
  for (let v = 0; v < vogais.length; v++) {
    const atual = vogais[v];
    const proxima = vogais[v + 1];
    if (proxima === undefined) {
      // Última sílaba leva o resto da palavra.
      silabas.push(simbolos.slice(inicio));
      break;
    }
    // Consoantes entre esta vogal e a próxima: decidir quantas sobem para a próxima sílaba.
    const meio = simbolos.slice(atual + 1, proxima);
    let quebra = atual + 1 + meio.length;
    for (let k = 0; k <= meio.length; k++) {
      const candidato = meio.slice(k).map((s) => separarTonica(s).som);
      if (comecoValido(candidato)) {
        // Uma sílaba nunca fica sem consoante nenhuma à esquerda da vogal seguinte
        // quando havia consoantes disponíveis: a primeira sobe junto.
        quebra = atual + 1 + k;
        break;
      }
    }
    silabas.push(simbolos.slice(inicio, quebra));
    inicio = quebra;
  }
  return silabas;
}

/**
 * Junta os pedaços de uma sílaba em português.
 *
 * De propósito não encurta nada: "sheep" fica "shiip" e "ship" fica "ship"
 * justamente para a diferença entre os dois aparecer escrita, que é metade
 * da briga de quem fala português.
 */
function arrumarPt(pedacos: string[]): string {
  return pedacos.join("");
}

/**
 * O t que vira d: em inglês americano, t e d entre vogais, quando a sílaba
 * seguinte é fraca, viram um toque rápido de língua — por isso "water" soa
 * "uóder" e "city" soa "círi/cídi", não "uóter" e "cíti".
 *
 * É a diferença entre soar natural e soar robô lendo dicionário, então o
 * dicionário (que escreve sempre T) recebe essa correção antes de virar tela.
 * No ARPAbet esse som tem nome próprio: DX.
 */
function aplicarToqueRapido(simbolos: string[]): string[] {
  return simbolos.map((simbolo, i) => {
    const { som } = separarTonica(simbolo);
    if (som !== "T" && som !== "D") return simbolo;

    const anterior = i > 0 ? separarTonica(simbolos[i - 1]) : null;
    const seguinte = i + 1 < simbolos.length ? separarTonica(simbolos[i + 1]) : null;
    if (!anterior || !seguinte) return simbolo;

    const depoisDeVogal = SONS[anterior.som]?.vogal || anterior.som === "R";
    const antesDeVogalFraca = SONS[seguinte.som]?.vogal && seguinte.forca === 0;
    return depoisDeVogal && antesDeVogalFraca ? "DX" : simbolo;
  });
}

/**
 * Converte a transcrição do CMUdict na pronúncia que a tela mostra.
 * Entrada: "W AO1 T ER0". Saída: sílabas, IPA com acento e os avisos de som.
 */
export function converter(palavra: string, arpabet: string): Pronuncia {
  const simbolos = aplicarToqueRapido(arpabet.trim().split(/\s+/).filter(Boolean));
  const silabas: Silaba[] = silabar(simbolos).map((grupo) => {
    const ipa: string[] = [];
    const pt: string[] = [];
    const armadilhas: string[] = [];
    let forca = -1;

    grupo.forEach((simbolo, i) => {
      const { som, forca: f } = separarTonica(simbolo);
      if (f >= 0 && (forca === -1 || f > 0)) forca = Math.max(forca, f);
      const dados = somDaVogalFraca(som, f) ?? SONS[som];
      if (!dados) return;

      ipa.push(dados.ipa);

      // O ng seguido de k ou g já vem com a consoante escrita: "think" é "think",
      // não "thingk". E aí não é a armadilha do ng final — essa é a de "sing".
      const seguinte = i + 1 < grupo.length ? separarTonica(grupo[i + 1]).som : null;
      const ngAntesDeConsoante = som === "NG" && (seguinte === "K" || seguinte === "G");
      pt.push(ngAntesDeConsoante ? "n" : dados.pt);

      const aviso = ngAntesDeConsoante ? undefined : dados.armadilha;
      if (aviso && !armadilhas.includes(aviso)) armadilhas.push(aviso);
    });
    return { ipa: ipa.join(""), pt: arrumarPt(pt), forca, armadilhas };
  });

  const tonica = silabas.findIndex((s) => s.forca === 1);
  const marca = (s: Silaba, i: number) => (i === tonica ? "ˈ" : s.forca === 2 ? "ˌ" : "");
  const ipa = silabas.map((s, i) => marca(s, i) + s.ipa).join(silabas.length > 1 ? "." : "");

  const armadilhas: string[] = [];
  for (const s of silabas) {
    for (const a of s.armadilhas) if (!armadilhas.includes(a)) armadilhas.push(a);
  }

  return { palavra, ipa, silabas, tonica, armadilhas };
}

/** Como a usuária lê a palavra em voz alta, com a sílaba forte em maiúsculas. */
export function leituraEmPortugues(p: Pronuncia): string {
  return p.silabas
    .map((s, i) => (i === p.tonica && p.silabas.length > 1 ? s.pt.toUpperCase() : s.pt))
    .join("-");
}

export function armadilhaDe(id: string) {
  return ARMADILHAS[id];
}

// ---------------------------------------------------------------------------
// Busca sob demanda: cada letra inicial é um arquivo só, baixado na primeira
// vez que uma palavra daquela letra aparece, e guardado em memória depois.
// ---------------------------------------------------------------------------

type Shard = Record<string, string>;
const cache = new Map<string, Shard | null>();
const carregando = new Map<string, Promise<Shard | null>>();

/** Tira pontuação e deixa minúscula: `Don't!` → `don't`. */
export function normalizar(palavra: string): string {
  return palavra
    .toLowerCase()
    .replace(/[“”"«»„‟]/g, "")
    .replace(/[^a-z'.-]/g, "")
    .replace(/^[-'.]+|[-'.]+$/g, "");
}

function arquivoDe(palavra: string): string {
  const letra = palavra[0];
  return letra >= "a" && letra <= "z" ? letra : "outros";
}

async function carregarShard(nome: string): Promise<Shard | null> {
  if (cache.has(nome)) return cache.get(nome)!;
  if (carregando.has(nome)) return carregando.get(nome)!;

  const promessa = fetch(`/dados/fonetica/${nome}.json`)
    .then((r) => (r.ok ? (r.json() as Promise<Shard>) : null))
    .catch(() => null)
    .then((dados) => {
      cache.set(nome, dados);
      carregando.delete(nome);
      return dados;
    });

  carregando.set(nome, promessa);
  return promessa;
}

/** A pronúncia de uma palavra, ou null quando ela não está no dicionário. */
export async function pronunciar(palavra: string): Promise<Pronuncia | null> {
  const limpa = normalizar(palavra);
  if (!limpa) return null;
  const shard = await carregarShard(arquivoDe(limpa));
  const arpabet = shard?.[limpa];
  return arpabet ? converter(limpa, arpabet) : null;
}

/** Pronúncia de uma frase inteira de uma vez, na ordem das palavras. */
export async function pronunciarFrase(palavras: string[]): Promise<(Pronuncia | null)[]> {
  return Promise.all(palavras.map(pronunciar));
}
