import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * O cliente do Supabase, carregado só quando alguém precisa dele.
 *
 * A biblioteca pesa uns 57 KB comprimidos — quase um terço de tudo que o site
 * baixa na primeira abertura. E a Ponte funciona inteira sem ela: o Raio-X, a
 * Linha do tempo, as palavras e o caderno vivem no navegador. Então ela chega
 * de carona, na primeira vez que alguma tela realmente fala com o servidor.
 *
 * Na prática isso significa que quem abre o site no 4G para ver uma frase não
 * paga pelo peso de um sistema de login que talvez nunca use.
 *
 * A chave aqui é pública de propósito: quem protege os dados é o RLS lá no
 * banco, onde cada linha só existe para a dona dela. Nunca use a chave
 * secreta (service_role) num arquivo que vai para o navegador.
 */

const url = import.meta.env.VITE_SUPABASE_URL;
const chave = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/** false quando o .env (ou as variáveis do Cloudflare) não foram preenchidos. */
export const supabaseConfigurado = Boolean(url && chave);

if (!supabaseConfigurado) {
  // O site continua de pé: só o login e o progresso na nuvem ficam indisponíveis.
  console.warn(
    "[supabase] Faltam VITE_SUPABASE_URL e/ou VITE_SUPABASE_PUBLISHABLE_KEY. " +
      "Copie .env.example para .env e preencha. Sem isso, a Ponte funciona sem salvar progresso.",
  );
}

/**
 * Existe chance de haver uma sessão para recuperar?
 *
 * O Supabase guarda a sessão no localStorage, numa chave que começa com "sb-".
 * Se não há nenhuma — e a URL também não está voltando de um login — então não
 * há nada para recuperar, e baixar a biblioteca seria baixar 57 KB para
 * descobrir que a pessoa não tem conta.
 *
 * Na prática: quem chega pela primeira vez nunca paga por esse peso. Quem já
 * entrou uma vez paga, e aí faz sentido.
 */
export function talvezTenhaSessao(): boolean {
  if (!supabaseConfigurado || typeof window === "undefined") return false;

  // Voltando do GitHub, o token vem na própria URL e precisa ser processado.
  const { hash, search } = window.location;
  if (hash.includes("access_token") || hash.includes("error") || search.includes("code=")) {
    return true;
  }

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const chave = localStorage.key(i);
      if (chave?.startsWith("sb-") && chave.endsWith("-auth-token")) return true;
    }
  } catch {
    // localStorage bloqueado: na dúvida, carrega — melhor pesar do que perder a sessão.
    return true;
  }
  return false;
}

let promessa: Promise<SupabaseClient> | null = null;

/**
 * Devolve o cliente, baixando a biblioteca na primeira chamada.
 * As chamadas seguintes recebem o mesmo cliente, sem baixar de novo.
 */
export function obterSupabase(): Promise<SupabaseClient> {
  promessa ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(url || "https://configure-o-env.supabase.co", chave || "chave-ausente", {
      auth: { persistSession: true, autoRefreshToken: true },
    }),
  );
  return promessa;
}

/**
 * O usuário logado agora, ou null — o atalho que as telas de dados usam antes
 * de tentar ler ou escrever qualquer coisa na nuvem.
 */
export async function usuarioAtual(): Promise<string | null> {
  if (!supabaseConfigurado) return null;
  try {
    const supabase = await obterSupabase();
    const { data } = await supabase.auth.getSession();
    return data.session?.user?.id ?? null;
  } catch {
    return null;
  }
}
