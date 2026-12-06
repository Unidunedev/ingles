import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";

import { obterSupabase, supabaseConfigurado, talvezTenhaSessao } from "./supabase";

/**
 * Quem está usando a Ponte.
 *
 * A ferramenta inteira funciona sem login — dá para colar uma frase, guardar
 * palavras e estudar sem conta nenhuma. A conta existe para o progresso
 * sobreviver: o que ela errou ontem precisa voltar hoje, e isso só funciona
 * se o histórico atravessa o celular, o notebook e a troca de navegador.
 *
 * E existem duas portas, de propósito:
 *
 *   GitHub — a porta de quem é da Unidunedev. Lá as pessoas já se identificam
 *   pelo @usuário do GitHub, então pedir uma senha nova é pedir trabalho por
 *   nada. Um clique e pronto, sem senha para esquecer.
 *
 *   E-mail — a porta de quem não é da área e só quer aprender inglês. Travar
 *   tudo no GitHub excluiria exatamente quem a ferramenta mais quer atender.
 */

type Contexto = {
  usuario: User | null;
  sessao: Session | null;
  carregando: boolean;
  /** false quando o Supabase não está configurado neste ambiente. */
  disponivel: boolean;
  /** true quando o link por e-mail está ligado (precisa de SMTP configurado). */
  linkMagicoLigado: boolean;
  entrarComGithub: () => Promise<string | null>;
  entrar: (email: string, senha: string) => Promise<string | null>;
  criarConta: (email: string, senha: string, nome: string) => Promise<string | null>;
  pedirLink: (email: string) => Promise<string | null>;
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
  if (m.includes("provider is not enabled"))
    return "O login com GitHub ainda não foi ligado neste projeto. Veja o README.";
  if (m.includes("rate limit") || m.includes("too many"))
    return "Muitas tentativas seguidas. Espere um minutinho e tente de novo.";
  if (m.includes("error sending") || m.includes("smtp"))
    return "Não deu para enviar o e-mail. Entre com senha ou com o GitHub por enquanto.";
  if (m.includes("failed to fetch") || m.includes("network"))
    return "Não deu para falar com o servidor. Confira a internet.";
  return "Alguma coisa deu errado. Tente de novo em instantes.";
}

/** O link por e-mail depende de um servidor de e-mail configurado (ver README). */
const LINK_MAGICO = import.meta.env.VITE_LINK_MAGICO === "on";

export function ProvedorSessao({ children }: { children: ReactNode }) {
  const [sessao, setSessao] = useState<Session | null>(null);
  // Sem indício de sessão, não há o que carregar nem o que esperar.
  const [carregando, setCarregando] = useState(() => supabaseConfigurado && talvezTenhaSessao());

  /**
   * Quem nunca entrou não tem escutador de sessão ligado — e não precisa.
   * Mas no instante em que a pessoa tenta entrar pela primeira vez, ele passa
   * a fazer falta: sem ele, o login por e-mail daria certo no servidor e a
   * tela continuaria mostrando "entrar". Então o primeiro login acorda o
   * escutador, e daí em diante tudo funciona como se ele sempre tivesse estado lá.
   */
  const [acordado, setAcordado] = useState(false);

  useEffect(() => {
    if (!supabaseConfigurado || (!talvezTenhaSessao() && !acordado)) return;
    let valendo = true;
    let desinscrever: (() => void) | null = null;

    // A biblioteca chega aqui, de carona: é o primeiro momento em que ela
    // realmente faz falta.
    void obterSupabase().then(async (supabase) => {
      if (!valendo) return;

      const { data } = await supabase.auth.getSession();
      if (!valendo) return;
      setSessao(data.session);
      setCarregando(false);

      const { data: assinatura } = supabase.auth.onAuthStateChange((_evento, nova) => {
        setSessao(nova);
        setCarregando(false);
      });
      desinscrever = () => assinatura.subscription.unsubscribe();
    });

    return () => {
      valendo = false;
      desinscrever?.();
    };
  }, [acordado]);

  const valor = useMemo<Contexto>(
    () => ({
      usuario: sessao?.user ?? null,
      sessao,
      carregando,
      disponivel: supabaseConfigurado,
      linkMagicoLigado: LINK_MAGICO,

      async entrarComGithub() {
        setAcordado(true);
        const supabase = await obterSupabase();
        const { error } = await supabase.auth.signInWithOAuth({
          provider: "github",
          options: { redirectTo: window.location.origin },
        });
        return error ? emPortugues(error.message) : null;
      },

      async entrar(email, senha) {
        setAcordado(true);
        const supabase = await obterSupabase();
        const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
        return error ? emPortugues(error.message) : null;
      },

      async criarConta(email, senha, nome) {
        setAcordado(true);
        const supabase = await obterSupabase();
        const { error } = await supabase.auth.signUp({
          email,
          password: senha,
          options: { data: { nome } },
        });
        return error ? emPortugues(error.message) : null;
      },

      async pedirLink(email) {
        setAcordado(true);
        const supabase = await obterSupabase();
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: window.location.origin },
        });
        return error ? emPortugues(error.message) : null;
      },

      async sair() {
        const supabase = await obterSupabase();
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
