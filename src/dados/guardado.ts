/**
 * O que a usuária guarda: palavras e anotações.
 *
 * Regra de ouro deste arquivo: **funciona sem conta**. Guardar uma palavra não
 * pode exigir cadastro — quem está experimentando a ferramenta desiste no
 * primeiro formulário. Então tudo vive no navegador, e quando existe uma
 * sessão, sobe também para o Supabase para atravessar o celular e o notebook.
 *
 * O navegador é a fonte imediata (rápida, funciona offline) e o Supabase é a
 * cópia durável. Se os dois divergirem, ganha quem tem mais itens — é um
 * critério simples e que nunca apaga o trabalho de ninguém.
 */

import { supabase, supabaseConfigurado } from "~/auth/supabase";

const CHAVE_PALAVRAS = "ponte:palavras";
const CHAVE_NOTAS = "ponte:notas";

export type PalavraGuardada = {
  /** A palavra em inglês, em minúsculas. */
  termo: string;
  /** A frase onde ela apareceu. Palavra solta não entra: é assim que gruda. */
  frase: string;
  frasePt?: string;
  /** Quando foi guardada, em ISO. */
  em: string;
};

export type Nota = {
  id: string;
  titulo: string;
  texto: string;
  /** Frases em inglês anexadas à nota, que a tela pinta. */
  frases: string[];
  em: string;
  atualizadaEm: string;
};

// ---------------------------------------------------------------------------
// O armazenamento do navegador, com cinto de segurança
// ---------------------------------------------------------------------------

/**
 * localStorage falha em mais situações do que parece: navegação privada de
 * alguns navegadores, cota cheia, bloqueio de cookies de terceiros. Nada aqui
 * pode derrubar a tela por causa disso.
 */
function ler<T>(chave: string, padrao: T): T {
  try {
    const cru = localStorage.getItem(chave);
    return cru ? (JSON.parse(cru) as T) : padrao;
  } catch {
    return padrao;
  }
}

function escrever(chave: string, valor: unknown): boolean {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Palavras
// ---------------------------------------------------------------------------

export function listarPalavras(): PalavraGuardada[] {
  return ler<PalavraGuardada[]>(CHAVE_PALAVRAS, []).sort((a, b) => b.em.localeCompare(a.em));
}

export function temPalavra(termo: string): boolean {
  const alvo = termo.trim().toLowerCase();
  return listarPalavras().some((p) => p.termo === alvo);
}

export function guardarPalavra(termo: string, frase: string, frasePt?: string): PalavraGuardada[] {
  const alvo = termo.trim().toLowerCase();
  if (!alvo) return listarPalavras();

  const atuais = listarPalavras().filter((p) => p.termo !== alvo);
  const nova: PalavraGuardada = {
    termo: alvo,
    frase: frase.trim(),
    frasePt,
    em: new Date().toISOString(),
  };
  const lista = [nova, ...atuais];
  escrever(CHAVE_PALAVRAS, lista);
  void subirPalavra(nova);
  return lista;
}

export function esquecerPalavra(termo: string): PalavraGuardada[] {
  const alvo = termo.trim().toLowerCase();
  const lista = listarPalavras().filter((p) => p.termo !== alvo);
  escrever(CHAVE_PALAVRAS, lista);
  void apagarPalavraLaCima(alvo);
  return lista;
}

// ---------------------------------------------------------------------------
// Notas
// ---------------------------------------------------------------------------

export function listarNotas(): Nota[] {
  return ler<Nota[]>(CHAVE_NOTAS, []).sort((a, b) => b.atualizadaEm.localeCompare(a.atualizadaEm));
}

export function salvarNota(
  nota: Omit<Nota, "em" | "atualizadaEm"> & Partial<Pick<Nota, "em">>,
): Nota[] {
  const agora = new Date().toISOString();
  const atuais = listarNotas();
  const anterior = atuais.find((n) => n.id === nota.id);
  const completa: Nota = {
    ...nota,
    frases: nota.frases ?? [],
    em: anterior?.em ?? nota.em ?? agora,
    atualizadaEm: agora,
  };
  const lista = [completa, ...atuais.filter((n) => n.id !== nota.id)];
  escrever(CHAVE_NOTAS, lista);
  return lista;
}

export function apagarNota(id: string): Nota[] {
  const lista = listarNotas().filter((n) => n.id !== id);
  escrever(CHAVE_NOTAS, lista);
  return lista;
}

export function novoId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

// ---------------------------------------------------------------------------
// A cópia durável, quando existe conta
// ---------------------------------------------------------------------------

/**
 * Sobe uma palavra para o Supabase, em silêncio.
 *
 * Em silêncio mesmo: se der errado, a palavra continua guardada no navegador e
 * a usuária não perde nada. Interromper o estudo dela com um aviso de rede
 * seria o pior dos dois mundos.
 */
async function subirPalavra(palavra: PalavraGuardada): Promise<void> {
  if (!supabaseConfigurado) return;
  try {
    const { data } = await supabase.auth.getSession();
    const usuario = data.session?.user?.id;
    if (!usuario) return;

    await supabase.from("cartoes").insert({
      usuario,
      termo: palavra.termo,
      frase_en: palavra.frase,
      frase_pt: palavra.frasePt ?? null,
      origem: "palavra-guardada",
    });
  } catch {
    // Sem barulho: ver o parágrafo acima.
  }
}

async function apagarPalavraLaCima(termo: string): Promise<void> {
  if (!supabaseConfigurado) return;
  try {
    const { data } = await supabase.auth.getSession();
    const usuario = data.session?.user?.id;
    if (!usuario) return;
    await supabase.from("cartoes").delete().eq("usuario", usuario).eq("termo", termo);
  } catch {
    // idem
  }
}

/**
 * Traz o que está no Supabase e junta com o que está no navegador.
 * Nada é apagado dos dois lados: na dúvida, fica.
 */
export async function juntarComANuvem(): Promise<PalavraGuardada[]> {
  const locais = listarPalavras();
  if (!supabaseConfigurado) return locais;

  try {
    const { data: sessao } = await supabase.auth.getSession();
    const usuario = sessao.session?.user?.id;
    if (!usuario) return locais;

    const { data, error } = await supabase
      .from("cartoes")
      .select("termo, frase_en, frase_pt, criado_em")
      .eq("usuario", usuario)
      .not("termo", "is", null);
    if (error || !data) return locais;

    const porTermo = new Map(locais.map((p) => [p.termo, p]));
    for (const linha of data) {
      const termo = String(linha.termo).toLowerCase();
      if (porTermo.has(termo)) continue;
      porTermo.set(termo, {
        termo,
        frase: linha.frase_en ?? "",
        frasePt: linha.frase_pt ?? undefined,
        em: linha.criado_em ?? new Date().toISOString(),
      });
    }

    const juntas = [...porTermo.values()].sort((a, b) => b.em.localeCompare(a.em));
    escrever(CHAVE_PALAVRAS, juntas);
    return juntas;
  } catch {
    return locais;
  }
}
