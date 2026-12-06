/**
 * O conjugador: a mesma frase andando no tempo.
 *
 * Esta é a peça que faz a Linha do Tempo funcionar. Ela recebe quem faz, o
 * verbo e o complemento, e devolve a frase montada em cada tempo — junto com
 * a informação mais importante de todas: **o que exatamente mudou**.
 *
 * Porque a lição do inglês é essa, e ninguém diz com todas as letras: entre
 * "I watch" e "I will watch" o verbo nem se mexeu. Só entrou uma palavra na
 * frente. Quando a usuária vê a peça que acende, ela aprende a regra sem a
 * gente precisar dar o nome dela.
 */

import { IRREGULARES, gerundio, passadoRegular, terceiraPessoa } from "./verbos";

export type SujeitoId = "I" | "you" | "he" | "she" | "it" | "we" | "they";

export const SUJEITOS: { id: SujeitoId; en: string; pt: string }[] = [
  { id: "I", en: "I", pt: "eu" },
  { id: "you", en: "You", pt: "você" },
  { id: "he", en: "He", pt: "ele" },
  { id: "she", en: "She", pt: "ela" },
  { id: "it", en: "It", pt: "isso" },
  { id: "we", en: "We", pt: "nós" },
  { id: "they", en: "They", pt: "eles" },
];

/** he, she e it são os únicos que mexem no verbo no presente. */
function terceiraPessoaDoSingular(sujeito: SujeitoId): boolean {
  return sujeito === "he" || sujeito === "she" || sujeito === "it";
}

/** A forma de "to be" que combina com cada sujeito, em cada tempo. */
function to_be(sujeito: SujeitoId, passado: boolean): string {
  if (passado) return sujeito === "I" || terceiraPessoaDoSingular(sujeito) ? "was" : "were";
  if (sujeito === "I") return "am";
  return terceiraPessoaDoSingular(sujeito) ? "is" : "are";
}

export type TempoId = "passado" | "presente" | "futuro" | "acontecendo" | "ainda-conta";

export type Tempo = {
  id: TempoId;
  /** O nome que a usuária vê. Nome de gramática fica na letra miúda. */
  nome: string;
  /** Como a gramática chama isso, para quem for procurar em outro lugar. */
  nomeTecnico: string;
  /** Onde fica no trilho do tempo: -1 atrás, 0 agora, 1 à frente. */
  posicao: number;
  /** A regra, em uma frase. */
  regra: string;
};

export const TEMPOS: Tempo[] = [
  {
    id: "passado",
    nome: "ontem",
    nomeTecnico: "simple past",
    posicao: -1,
    regra:
      "O verbo ganha -ed… quando é regular. Os cinquenta verbos mais usados do inglês são justamente os irregulares, e esses se decoram um a um.",
  },
  {
    id: "ainda-conta",
    nome: "já aconteceu, ainda conta",
    nomeTecnico: "present perfect",
    posicao: -0.4,
    regra:
      "Começou no passado e ainda importa agora. O português não tem esse tempo, então não adianta traduzir: entra have (ou has) mais o particípio.",
  },
  {
    id: "presente",
    nome: "sempre",
    nomeTecnico: "simple present",
    posicao: 0,
    regra:
      "Rotina e fato. O verbo fica como está no dicionário — menos com he, she e it, que ganham um -s solitário que não existe em nenhum outro lugar da língua.",
  },
  {
    id: "acontecendo",
    nome: "agora, neste instante",
    nomeTecnico: "present continuous",
    posicao: 0.4,
    regra:
      "Está acontecendo enquanto a gente fala. Entra o to be mais o verbo com -ing. Repare: o verbo principal não muda com o sujeito, quem muda é o to be.",
  },
  {
    id: "futuro",
    nome: "amanhã",
    nomeTecnico: "simple future",
    posicao: 1,
    regra:
      "O tempo mais fácil do inglês, e quase ninguém aproveita: o verbo não muda nada. Entra will na frente e o verbo fica cru, igual para todo mundo.",
  },
];

export function buscarTempo(id: TempoId): Tempo {
  return TEMPOS.find((t) => t.id === id)!;
}

/** Um pedaço da frase montada, já sabendo se mudou em relação ao presente. */
export type PedacoConjugado = { texto: string; mudou: boolean };

export type FraseNoTempo = {
  tempo: TempoId;
  pedacos: PedacoConjugado[];
  /** A frase inteira, para o áudio e para o motor de cores. */
  texto: string;
};

const IRREGULAR = new Map(
  IRREGULARES.map(([base, passado, participio]) => [base, { passado, participio }]),
);

/** O passado de um verbo: o irregular se tiver, senão a regra do -ed. */
export function passadoDe(base: string): string {
  return IRREGULAR.get(base)?.passado ?? passadoRegular(base);
}

/** O particípio: o que vai depois de have. */
export function participioDe(base: string): string {
  return IRREGULAR.get(base)?.participio ?? passadoRegular(base);
}

export function ehIrregular(base: string): boolean {
  return IRREGULAR.has(base);
}

/**
 * Monta a frase num tempo.
 *
 * `complemento` entra inteiro, sem ser tocado — ele não muda com o tempo, e é
 * justamente isso que a ferramenta quer mostrar.
 */
export function conjugar(
  sujeito: SujeitoId,
  verbo: string,
  complemento: string,
  tempo: TempoId,
): FraseNoTempo {
  const base = verbo.trim().toLowerCase();
  const quem = SUJEITOS.find((s) => s.id === sujeito)!.en;
  const extras = complemento.trim();

  // O verbo "to be" é o único que não segue nenhuma das regras: ele tem forma
  // própria em cada pessoa e em cada tempo. Por isso sai pela porta de serviço.
  const ehToBe = base === "be";

  let pedacos: PedacoConjugado[];

  switch (tempo) {
    case "presente":
      pedacos = ehToBe
        ? [{ texto: to_be(sujeito, false), mudou: false }]
        : [
            {
              texto: terceiraPessoaDoSingular(sujeito) ? terceiraPessoa(base) : base,
              mudou: false,
            },
          ];
      break;

    case "passado":
      pedacos = ehToBe
        ? [{ texto: to_be(sujeito, true), mudou: true }]
        : [{ texto: passadoDe(base), mudou: true }];
      break;

    case "futuro":
      // O verbo volta a ser cru: quem carrega o futuro é o will.
      pedacos = [
        { texto: "will", mudou: true },
        { texto: ehToBe ? "be" : base, mudou: false },
      ];
      break;

    case "acontecendo":
      pedacos = [
        { texto: to_be(sujeito, false), mudou: true },
        { texto: gerundio(ehToBe ? "be" : base), mudou: true },
      ];
      break;

    case "ainda-conta":
      pedacos = [
        { texto: terceiraPessoaDoSingular(sujeito) ? "has" : "have", mudou: true },
        { texto: participioDe(ehToBe ? "be" : base), mudou: true },
      ];
      break;
  }

  const todos: PedacoConjugado[] = [
    { texto: quem, mudou: false },
    ...pedacos,
    ...(extras ? [{ texto: extras, mudou: false }] : []),
  ];

  return {
    tempo,
    pedacos: todos,
    texto: todos.map((p) => p.texto).join(" ") + ".",
  };
}

/** A mesma frase nos cinco tempos, na ordem do trilho. */
export function linhaDoTempo(
  sujeito: SujeitoId,
  verbo: string,
  complemento: string,
): FraseNoTempo[] {
  return TEMPOS.map((t) => conjugar(sujeito, verbo, complemento, t.id));
}

/**
 * Frases prontas para quem abriu a ferramenta e não sabe o que digitar.
 * São situações de vida real, não "the cat is on the table".
 */
export const EXEMPLOS: { sujeito: SujeitoId; verbo: string; complemento: string; pt: string }[] = [
  { sujeito: "I", verbo: "work", complemento: "from home", pt: "trabalhar de casa" },
  { sujeito: "she", verbo: "study", complemento: "English", pt: "estudar inglês" },
  { sujeito: "we", verbo: "travel", complemento: "to Portugal", pt: "viajar para Portugal" },
  { sujeito: "he", verbo: "eat", complemento: "at the restaurant", pt: "comer no restaurante" },
  { sujeito: "they", verbo: "go", complemento: "to the gym", pt: "ir à academia" },
  { sujeito: "I", verbo: "be", complemento: "tired", pt: "estar cansada" },
];
