/**
 * As ferramentas da Ponte.
 *
 * São o que diferencia isto de um curso: funcionam sozinhas, servem para o
 * inglês que aparece na vida da pessoa, e aparecem dentro dos mini cursos na
 * hora de treinar. Por isso ficam no topo da casa — quem já sabe o que quer
 * não deveria ter que atravessar conteúdo para chegar nelas.
 */

export type FerramentaId = "raio-x" | "linha-do-tempo" | "palavras" | "caderno";

export type Ferramenta = {
  id: FerramentaId;
  nome: string;
  /** O que ela faz, em uma frase, sem adjetivo. */
  resumo: string;
  /** Para quando a pessoa está decidindo se clica. */
  quandoUsar: string;
  rota: string;
  /** Já dá para usar, ou está sendo construída. */
  pronta: boolean;
};

export const FERRAMENTAS: Ferramenta[] = [
  {
    id: "raio-x",
    nome: "Raio-X da frase",
    resumo: "Cole qualquer frase em inglês e veja ela aberta por dentro, peça por peça.",
    quandoUsar: "Viu uma frase numa série, num e-mail, numa legenda e não entendeu a estrutura.",
    rota: "/raio-x",
    pronta: true,
  },
  {
    id: "linha-do-tempo",
    nome: "Linha do tempo",
    resumo: "A mesma frase em ontem, agora e amanhã. O que muda acende.",
    quandoUsar: "Travou na hora de mudar o tempo do verbo, ou não sabe o passado de um irregular.",
    rota: "/linha-do-tempo",
    pronta: true,
  },
  {
    id: "palavras",
    nome: "Minhas palavras",
    resumo: "As palavras que você guardou, cada uma dentro da frase onde apareceu.",
    quandoUsar:
      "Quer revisar o que já viu, ou procurar aquela palavra que apareceu semana passada.",
    rota: "/palavras",
    pronta: true,
  },
  {
    id: "caderno",
    nome: "Caderno",
    resumo: "Suas anotações, do seu jeito, com as frases que você quiser guardar junto.",
    quandoUsar:
      "A professora falou alguma coisa, você entendeu uma regra, quer anotar antes de esquecer.",
    rota: "/caderno",
    pronta: true,
  },
];

export function buscarFerramenta(id: FerramentaId): Ferramenta {
  return FERRAMENTAS.find((f) => f.id === id)!;
}
