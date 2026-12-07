/**
 * O formato de uma aula.
 *
 * Uma aula aqui não é um texto com exemplos no meio — é uma sequência de
 * blocos, e quase todo bloco usa as cores. Isso é de propósito: o site inteiro
 * ensina pela cor, e seria estranho a aula ser o único lugar onde ela some.
 *
 * Os tipos de bloco saíram do que realmente acontece quando alguém aprende:
 *
 *   texto     — a explicação, curta
 *   frase     — uma frase pintada, para tocar e ouvir
 *   comparar  — o português de um lado, o inglês do outro, e a lição no meio;
 *               é o bloco que mais ensina, porque o erro quase sempre nasce de
 *               traduzir a estrutura e não a ideia
 *   tabela    — quando a regra é uma grade (am/is/are, I/me/my)
 *   atencao   — o erro comum, escrito errado e depois certo, com o porquê
 *   escolha   — treino de uma pergunta com alternativas
 *   monte     — treino de montar a frase com as peças coloridas
 *   ferramenta— o convite para abrir a ferramenta e continuar ali
 */

import type { CorDoCurso } from "../cursos";
import type { FerramentaId } from "../ferramentas";

export type Bloco =
  | { tipo: "texto"; texto: string }
  | { tipo: "frase"; en: string; pt: string; nota?: string }
  | { tipo: "comparar"; pt: string; en: string; licao: string }
  | { tipo: "tabela"; titulo?: string; colunas: string[]; linhas: string[][]; nota?: string }
  | { tipo: "atencao"; errado: string; certo: string; porque: string }
  | {
      tipo: "escolha";
      pergunta: string;
      /** A frase com ___ no lugar do que falta, pintada com a resposta dentro. */
      molde?: string;
      opcoes: string[];
      certa: number;
      explica: string;
    }
  | {
      tipo: "monte";
      pergunta: string;
      /** As peças embaralhadas que a pessoa clica em ordem. */
      pecas: string[];
      /** A ordem certa. */
      resposta: string[];
      explica: string;
    }
  | { tipo: "ferramenta"; qual: FerramentaId; convite: string };

export type Aula = {
  id: string;
  titulo: string;
  /** Uma frase sobre o que ela entende nesta aula. */
  resumo: string;
  blocos: Bloco[];
};

export type ConteudoDoCurso = {
  cor: CorDoCurso;
  aulas: Aula[];
};

/** Só os blocos que pedem resposta — usado para contar o treino de uma aula. */
export function ehTreino(bloco: Bloco): boolean {
  return bloco.tipo === "escolha" || bloco.tipo === "monte";
}
