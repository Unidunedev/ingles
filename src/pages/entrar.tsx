import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";

import { useSessao } from "~/auth/sessao";

/**
 * Entrar na Ponte — por duas portas.
 *
 * A pergunta que deu origem a esta tela foi boa: precisa mesmo de senha?
 * Para quem é da Unidunedev, não. Essas pessoas já se identificam pelo
 * @usuário do GitHub em todo canto da organização, e um clique resolve.
 *
 * Mas travar tudo no GitHub excluiria quem não é da área e só quer aprender
 * inglês — e essa pessoa é justamente o público principal da ferramenta.
 * Então a porta do e-mail fica logo ao lado, sem hierarquia de importância.
 *
 * E as duas portas continuam sendo opcionais: a terceira saída desta tela é
 * seguir sem conta nenhuma, que é o padrão de quem está só experimentando.
 */

type Porta = "escolher" | "email";

export function Entrar() {
  const { entrarComGithub, entrar, criarConta, pedirLink, disponivel, linkMagicoLigado, usuario } =
    useSessao();
  const navegar = useNavigate();

  const [porta, setPorta] = useState<Porta>("escolher");
  const [novaConta, setNovaConta] = useState(false);
  const [porLink, setPorLink] = useState(linkMagicoLigado);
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

  async function comGithub() {
    setErro(null);
    setEnviando(true);
    const problema = await entrarComGithub();
    setEnviando(false);
    if (problema) setErro(problema);
    // Dando certo, o navegador sai daqui para o GitHub e volta já logado.
  }

  async function comEmail(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    setAviso(null);
    setEnviando(true);

    const problema = porLink
      ? await pedirLink(email.trim())
      : novaConta
        ? await criarConta(email.trim(), senha, nome.trim())
        : await entrar(email.trim(), senha);

    setEnviando(false);
    if (problema) {
      setErro(problema);
      return;
    }
    if (porLink) {
      setAviso("Pronto. Abra o seu e-mail e clique no link que acabamos de mandar.");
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
        <p className="kicker">entrar</p>
        <h1>{porta === "escolher" ? "Como você prefere entrar?" : "Entrar com e-mail"}</h1>
        <p className="secao-texto">
          A Ponte funciona sem conta — pode colar frases, guardar palavras e estudar à vontade. A
          conta serve para uma coisa só: o que você viu hoje estar aí amanhã, no celular e no
          computador.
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

        {porta === "escolher" ? (
          <div className="portas-entrada">
            <button
              className="porta-entrada porta-entrada--github"
              onClick={() => void comGithub()}
              disabled={enviando || !disponivel}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="porta-icone">
                <path
                  fill="currentColor"
                  d="M12 .5a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.2c-3.34.72-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.1-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z"
                />
              </svg>
              <span className="porta-entrada-texto">
                <b>Entrar com GitHub</b>
                <small>
                  Sem senha, um clique. É como você já se identifica na Unidunedev — e o seu
                  @usuário vem junto.
                </small>
              </span>
            </button>

            <button
              className="porta-entrada"
              onClick={() => setPorta("email")}
              disabled={!disponivel}
            >
              <span className="porta-icone porta-icone--texto" aria-hidden="true">
                ✉
              </span>
              <span className="porta-entrada-texto">
                <b>Entrar com e-mail</b>
                <small>
                  Para quem não tem conta no GitHub — e não precisa ter para aprender inglês.
                </small>
              </span>
            </button>

            {erro && <p className="formulario-erro">{erro}</p>}

            <p className="sem-conta">
              Ou <Link to="/">siga sem conta</Link>. Tudo funciona igual; o que você guardar fica só
              neste navegador.
            </p>
          </div>
        ) : (
          <form className="cartao formulario" onSubmit={(e) => void comEmail(e)}>
            {novaConta && !porLink && (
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

            {!porLink && (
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
            )}

            {erro && <p className="formulario-erro">{erro}</p>}
            {aviso && <p className="formulario-aviso">{aviso}</p>}

            <button className="botao" type="submit" disabled={enviando || !disponivel}>
              {enviando
                ? "um instante…"
                : porLink
                  ? "Receber o link"
                  : novaConta
                    ? "Criar conta"
                    : "Entrar"}
            </button>

            <div className="formulario-saidas">
              {linkMagicoLigado && (
                <button
                  type="button"
                  className="formulario-troca"
                  onClick={() => setPorLink((v) => !v)}
                >
                  {porLink ? "Prefiro usar senha" : "Prefiro receber um link no e-mail"}
                </button>
              )}
              {!porLink && (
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
              )}
              <button
                type="button"
                className="formulario-troca"
                onClick={() => setPorta("escolher")}
              >
                ← voltar
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
