import type { User } from "@supabase/supabase-js";

/**
 * Como a Ponte se refere a quem está usando ela.
 *
 * Mora fora de sessao.tsx porque são funções puras: não dependem de React,
 * dá para testar sem montar nada, e assim o arquivo da sessão exporta só o
 * provedor e o hook.
 */

/** O @usuário do GitHub, quando a pessoa entrou por lá. */
export function usuarioDoGithub(usuario: User | null): string | null {
  const meta = usuario?.user_metadata ?? {};
  const login = (meta.user_name ?? meta.preferred_username) as string | undefined;
  return login?.trim() || null;
}

/** A foto do GitHub, quando existe. */
export function fotoDe(usuario: User | null): string | null {
  const url = usuario?.user_metadata?.avatar_url as string | undefined;
  return url?.trim() || null;
}

/**
 * Como chamar a pessoa.
 *
 * Quem entrou pelo GitHub é chamada pelo @usuário, que é como a Unidunedev já
 * se refere a ela. Quem entrou por e-mail, pelo primeiro nome. E se nada
 * disso existir, pelo começo do e-mail — melhor do que "usuário".
 */
export function primeiroNome(usuario: User | null): string | null {
  const meta = usuario?.user_metadata ?? {};
  const nome = ((meta.nome ?? meta.full_name ?? meta.name) as string | undefined) ?? "";
  const limpo = nome.trim().split(/\s+/)[0];
  if (limpo) return limpo;

  const login = usuarioDoGithub(usuario);
  if (login) return login;

  const email = usuario?.email ?? "";
  return email ? email.split("@")[0] : null;
}
