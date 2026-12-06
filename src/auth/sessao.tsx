import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";

import { supabase, supabaseConfigurado } from "./supabase";

/**
 * Quem está usando a Ponte.
 *
 * A ferramenta inteira funciona sem login — dá para colar uma frase e estudar
 * sem conta nenhuma. O login existe para o progresso sobreviver: o que ela
 * errou ontem precisa voltar hoje, e isso só funciona se o histórico atravessa
 * o celular, o notebook e a troca de navegador.
 */

type Contexto = {
  usuario: User | null;
  sessao: Session | null;
  carregando: boolean;
  /** false quando o Supabase não está configurado neste ambiente. */
  disponivel: boolean;
  entrar: (email: string, senha: string) => Promise<string | null>;
  criarConta: (email: string, senha: string, nome: string) => Promise<string | null>;
  sair: () => Promise<void>;
};

const ContextoSessao = createContext<Contexto | null>(null);

/** Traduz os erros do Supabase, que chegam em inglês e técnicos demais. */
function emPortugues(mensagem: string): string {
  const m = mensagem.toLowerCase();
  if (m.includes("invalid login credentials")) return "E-mail ou senha não conferem.";
  if (m.includes("user already registered")) return "Esse e-mail já tem conta. É só entrar.";
  if (m.includes("password should be at least"))
    return "A senha precisa de pelo menos 6 caracteres.";
  if (m.includes("unable to validate email")) return "Esse e-mail não parece válido.";
  if (m.includes("email not confirmed")) return "Confirme o e-mail pelo link que enviamos.";
  if (m.includes("failed to fetch") || m.includes("network"))
    return "Não deu para falar com o servidor. Confira a internet.";
  return "Alguma coisa deu errado. Tente de novo em instantes.";
}

export function ProvedorSessao({ children }: { children: ReactNode }) {
  const [sessao, setSessao] = useState<Session | null>(null);
  const [carregando, setCarregando] = useState(supabaseConfigurado);

  useEffect(() => {
    if (!supabaseConfigurado) return;
    let valendo = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!valendo) return;
      setSessao(data.session);
      setCarregando(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_evento, nova) => {
      setSessao(nova);
      setCarregando(false);
    });

    return () => {
      valendo = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const valor = useMemo<Contexto>(
    () => ({
      usuario: sessao?.user ?? null,
      sessao,
      carregando,
      disponivel: supabaseConfigurado,
      async entrar(email, senha) {
        const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
        return error ? emPortugues(error.message) : null;
      },
      async criarConta(email, senha, nome) {
        const { error } = await supabase.auth.signUp({
          email,
          password: senha,
          options: { data: { nome } },
        });
        return error ? emPortugues(error.message) : null;
      },
      async sair() {
        await supabase.auth.signOut();
      },
    }),
    [sessao, carregando],
  );

  return <ContextoSessao.Provider value={valor}>{children}</ContextoSessao.Provider>;
}

export function useSessao(): Contexto {
  const contexto = useContext(ContextoSessao);
  if (!contexto) throw new Error("useSessao precisa estar dentro do ProvedorSessao");
  return contexto;
}

/** O primeiro nome de quem está logada, para cumprimentar sem formalidade. */
export function primeiroNome(usuario: User | null): string | null {
  const nome = (usuario?.user_metadata?.nome as string | undefined) ?? "";
  const limpo = nome.trim().split(/\s+/)[0];
  if (limpo) return limpo;
  const email = usuario?.email ?? "";
  return email ? email.split("@")[0] : null;
}
