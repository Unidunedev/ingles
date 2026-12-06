/**
 * Quais pilares já estão de pé.
 *
 * Mesma regra das palavras e do caderno: funciona sem conta, no navegador, e
 * sobe para o Supabase quando existe sessão. Quem está experimentando não
 * deveria perder o que fez só porque não criou login.
 *
 * O progresso tem um trabalho visual importante: é ele que acende os pilares
 * da ponte na home. Uma ponte que nunca sai do zero não é um gráfico, é um
 * lembrete de que você não avançou — e isso é o contrário do que a ferramenta
 * quer fazer com a pessoa.
 */

import { obterSupabase, supabaseConfigurado, usuarioAtual } from "~/auth/supabase";
import { CURSOS, type CursoId } from "./cursos";

const CHAVE = "ponte:concluidos";

function ler(): CursoId[] {
  try {
    const cru = localStorage.getItem(CHAVE);
    if (!cru) return [];
    const lista = JSON.parse(cru) as string[];
    // Filtra ids que não existem mais, para um curso renomeado não virar fantasma.
    return lista.filter((id): id is CursoId => CURSOS.some((c) => c.id === id));
  } catch {
    return [];
  }
}

function escrever(lista: CursoId[]): void {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  } catch {
    // Navegação privada, cota cheia: o estudo continua, só não fica guardado.
  }
}

export function listarConcluidos(): CursoId[] {
  return ler();
}

export function estaConcluido(id: CursoId): boolean {
  return ler().includes(id);
}

/** Marca ou desmarca um curso, devolvendo a lista nova. */
export function alternarConcluido(id: CursoId): CursoId[] {
  const atuais = ler();
  const lista = atuais.includes(id) ? atuais.filter((c) => c !== id) : [...atuais, id];
  escrever(lista);
  void subir(lista);
  return lista;
}

/**
 * Manda a lista para o Supabase, em silêncio.
 * Se falhar, o navegador continua sabendo — e é o navegador que a tela lê.
 */
async function subir(lista: CursoId[]): Promise<void> {
  const usuario = await usuarioAtual();
  if (!usuario) return;
  try {
    const supabase = await obterSupabase();
    await supabase
      .from("perfis")
      .update({ pilares_firmes: lista, calibrado_em: new Date().toISOString() })
      .eq("id", usuario);
  } catch {
    // Sem barulho: ver o parágrafo acima.
  }
}

/**
 * Junta o que está guardado aqui com o que está na nuvem.
 * Na dúvida, soma: ninguém perde um pilar por trocar de aparelho.
 */
export async function juntarComANuvem(): Promise<CursoId[]> {
  const locais = ler();
  if (!supabaseConfigurado) return locais;
  const usuario = await usuarioAtual();
  if (!usuario) return locais;

  try {
    const supabase = await obterSupabase();
    const { data, error } = await supabase
      .from("perfis")
      .select("pilares_firmes")
      .eq("id", usuario)
      .maybeSingle();
    if (error || !data?.pilares_firmes) return locais;

    const daNuvem = (data.pilares_firmes as string[]).filter((id): id is CursoId =>
      CURSOS.some((c) => c.id === id),
    );
    const juntos = [...new Set([...locais, ...daNuvem])];
    escrever(juntos);
    return juntos;
  } catch {
    return locais;
  }
}
