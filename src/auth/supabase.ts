import { createClient } from "@supabase/supabase-js";

/**
 * Cliente do Supabase.
 *
 * A chave aqui é pública de propósito: quem protege os dados é o RLS lá no
 * banco, onde cada linha só é visível para o dono dela. Nunca use a chave
 * secreta (service_role) num arquivo que vai para o navegador.
 */

const url = import.meta.env.VITE_SUPABASE_URL;
const chave = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/** false quando o .env (ou as variáveis do Cloudflare) não foram preenchidos. */
export const supabaseConfigurado = Boolean(url && chave);

if (!supabaseConfigurado) {
  // O site continua de pé: só o progresso e o login ficam indisponíveis.
  console.warn(
    "[supabase] Faltam VITE_SUPABASE_URL e/ou VITE_SUPABASE_PUBLISHABLE_KEY. " +
      "Copie .env.example para .env e preencha. Sem isso, a Ponte funciona sem salvar progresso.",
  );
}

export const supabase = createClient(
  url || "https://configure-o-env.supabase.co",
  chave || "chave-ausente",
  { auth: { persistSession: true, autoRefreshToken: true } },
);
