import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";

import { useSessao } from "~/auth/sessao";

/**
 * Entrar na Ponte.
 *
 * A ferramenta funciona sem conta: dá para colar frases e estudar à vontade.
 * A conta existe por um motivo só — para o que ela errou ontem voltar hoje,
 * no celular e no notebook. Então a tela diz isso, em vez de empurrar cadastro.
 */

export function Entrar() {
  const { entrar, criarConta, disponivel, usuario } = useSessao();
  const navegar = useNavigate();
  const [novaConta, setNovaConta] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  if (usuario) {
    return (
      <main className="pagina pagina--estreita">
        <div className="env">
          <h1>Você já está dentro</h1>
          <p className="secao-texto">Seu progresso está sendo guardado.</p>
          <Link to="/" className="botao">
            Ir para a ponte
          </Link>
        </div>
      </main>
    );
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    setAviso(null);
    setEnviando(true);

    const problema = novaConta
      ? await criarConta(email.trim(), senha, nome.trim())
      : await entrar(email.trim(), senha);

    setEnviando(false);
    if (problema) {
      setErro(problema);
      return;
    }
    if (novaConta) {
      setAviso("Conta criada. Se pedirem confirmação, o link está no seu e-mail.");
      return;
    }
    void navegar({ to: "/" });
  }

  return (
    <main className="pagina pagina--estreita">
      <div className="env">
        <p className="kicker">{novaConta ? "criar conta" : "entrar"}</p>
        <h1>{novaConta ? "Sua conta na Ponte" : "Bom te ver de novo"}</h1>
        <p className="secao-texto">
          A Ponte funciona sem conta — pode colar frases e estudar à vontade. A conta serve para uma
          coisa só: o que você errou ontem voltar hoje, no celular e no computador.
        </p>

        {!disponivel && (
          <div className="cartao aviso aviso--atencao">
            <b>O login ainda não está ligado neste ambiente.</b>
            <p>
              Falta preencher as variáveis do Supabase. Veja o <code>README.md</code> — a parte de
              configuração. O resto da ferramenta funciona normalmente.
            </p>
          </div>
        )}

        <form className="cartao formulario" onSubmit={(e) => void enviar(e)}>
          {novaConta && (
            <label>
              Como te chamamos
              <input
                type="text"
                value={nome}
                autoComplete="given-name"
                placeholder="seu primeiro nome"
                onChange={(e) => setNome(e.target.value)}
              />
            </label>
          )}

          <label>
            E-mail
            <input
              type="email"
              required
              value={email}
              autoComplete="email"
              placeholder="voce@exemplo.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              required
              minLength={6}
              value={senha}
              autoComplete={novaConta ? "new-password" : "current-password"}
              placeholder="pelo menos 6 caracteres"
              onChange={(e) => setSenha(e.target.value)}
            />
          </label>

          {erro && <p className="formulario-erro">{erro}</p>}
          {aviso && <p className="formulario-aviso">{aviso}</p>}

          <button className="botao" type="submit" disabled={enviando || !disponivel}>
            {enviando ? "um instante…" : novaConta ? "Criar conta" : "Entrar"}
          </button>

          <button
            type="button"
            className="formulario-troca"
            onClick={() => {
              setNovaConta((v) => !v);
              setErro(null);
              setAviso(null);
            }}
          >
            {novaConta ? "Já tenho conta" : "Ainda não tenho conta"}
          </button>
        </form>
      </div>
    </main>
  );
}
