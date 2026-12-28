/**
 * O conteúdo das aulas, por curso.
 *
 * Cada curso tem o seu arquivo — um arquivo só com todas as aulas ficaria
 * impossível de editar, e esta é a parte do projeto que mais vai mudar com o
 * tempo, conforme a gente descobre o que funciona e o que não.
 *
 * Um curso sem arquivo aqui aparece como "em construção" no site, e isso é
 * automático: não existe lugar para esquecer de atualizar.
 */

import type { CursoId } from "../cursos";
import { AULAS_ACONTECENDO } from "./acontecendo";
import { AULAS_AINDA_CONTA } from "./ainda-conta";
import { AULAS_ARTIGOS } from "./artigos";
import { AULAS_COMPARAR } from "./comparar";
import { AULAS_CONECTORES } from "./conectores";
import { AULAS_FUTURO } from "./futuro";
import { AULAS_LUGAR_E_TEMPO } from "./lugar-e-tempo";
import { AULAS_MODAIS } from "./modais";
import { AULAS_NEGATIVA } from "./negativa";
import { AULAS_PASSADO } from "./passado";
import { AULAS_PERGUNTA } from "./pergunta";
import { AULAS_PHRASAL } from "./phrasal";
import { AULAS_PRESENTE } from "./presente";
import { AULAS_PRONOMES } from "./pronomes";
import { AULAS_QUEM } from "./quem";
import { AULAS_SONS } from "./sons";
import { AULAS_THERE_E } from "./there-e";
import { AULAS_TO_BE } from "./to-be";
import type { Aula } from "./tipos";

const CONTEUDO: Partial<Record<CursoId, Aula[]>> = {
  quem: AULAS_QUEM,
  pronomes: AULAS_PRONOMES,
  "to-be": AULAS_TO_BE,
  artigos: AULAS_ARTIGOS,
  presente: AULAS_PRESENTE,
  sons: AULAS_SONS,
  passado: AULAS_PASSADO,
  futuro: AULAS_FUTURO,
  negativa: AULAS_NEGATIVA,
  pergunta: AULAS_PERGUNTA,
  "there-e": AULAS_THERE_E,
  modais: AULAS_MODAIS,
  acontecendo: AULAS_ACONTECENDO,
  "ainda-conta": AULAS_AINDA_CONTA,
  conectores: AULAS_CONECTORES,
  "lugar-e-tempo": AULAS_LUGAR_E_TEMPO,
  comparar: AULAS_COMPARAR,
  phrasal: AULAS_PHRASAL,
};

export function aulasDoCurso(id: CursoId): Aula[] {
  return CONTEUDO[id] ?? [];
}

export function buscarAula(curso: CursoId, aula: string): Aula | undefined {
  return aulasDoCurso(curso).find((a) => a.id === aula);
}

/** A aula seguinte do mesmo curso, para o rodapé saber para onde apontar. */
export function proximaAula(curso: CursoId, aula: string): Aula | undefined {
  const lista = aulasDoCurso(curso);
  const i = lista.findIndex((a) => a.id === aula);
  return i >= 0 ? lista[i + 1] : undefined;
}

export type { Aula, Bloco } from "./tipos";
