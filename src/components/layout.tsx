import { Link } from "@tanstack/react-router";

import { fotoDe, primeiroNome, usuarioDoGithub } from "~/auth/pessoa";
import { useSessao } from "~/auth/sessao";

export function Cabecalho() {
  const { usuario, disponivel, sair } = useSessao();
  const nome = primeiroNome(usuario);
  const github = usuarioDoGithub(usuario);
  const foto = fotoDe(usuario);

  return (
    <>
      {/* Quem navega por teclado atravessaria os seis links do topo em toda
          página. Este atalho aparece na primeira tecla Tab e pula direto para
          o conteúdo — e some para quem usa o mouse. */}
      <a href="#conteudo" className="pular">
        Pular para o conteúdo
      </a>
      <header className="topo-site">
        <div className="env topo-site-env">
          <Link to="/" className="marca">
            <svg viewBox="0 0 44 26" aria-hidden="true" className="marca-svg">
              <path
                d="M3 19 Q22 2 41 19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <line
                x1="1"
                y1="19"
                x2="43"
                y2="19"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <g stroke="currentColor" strokeWidth="1.6" opacity="0.55">
                <line x1="13" y1="19" x2="13" y2="12" />
                <line x1="22" y1="19" x2="22" y2="9" />
                <line x1="31" y1="19" x2="31" y2="12" />
              </g>
              <g fill="currentColor">
                <rect x="11" y="18" width="4" height="7" rx="1" />
                <rect x="20" y="18" width="4" height="7" rx="1" />
                <rect x="29" y="18" width="4" height="7" rx="1" />
              </g>
            </svg>
            <span>
              A Ponte
              <small>inglês da Unidunedev</small>
            </span>
          </Link>

          <nav className="topo-nav">
            <Link to="/cursos">Cursos</Link>
            <Link to="/raio-x">Raio-X</Link>
            <Link to="/linha-do-tempo">Tempo</Link>
            <Link to="/palavras">Palavras</Link>
            <Link to="/caderno">Caderno</Link>
            {/* O link de entrar aparece mesmo sem o Supabase configurado: a página
              de entrar explica a situação, o que é melhor do que sumir com ela. */}
            {usuario && disponivel ? (
              <span className="topo-usuaria">
                {foto && <img className="topo-foto" src={foto} alt="" width="26" height="26" />}
                {nome && <b>{github ? `@${github}` : nome}</b>}
                <button className="topo-sair" onClick={() => void sair()}>
                  sair
                </button>
              </span>
            ) : (
              <Link to="/entrar" className="topo-entrar">
                entrar
              </Link>
            )}
          </nav>
        </div>
      </header>
    </>
  );
}

export function Rodape() {
  return (
    <footer className="rodape-site">
      <div className="env">
        <p>
          <b>A Ponte</b> é uma ferramenta da{" "}
          <a href="https://onboarding.unidunedev.workers.dev">Unidunedev</a>, irmã do{" "}
          <a href="https://estudos.unidunedev.workers.dev">Café de Estudos</a>. Feita pegando na sua
          mão.
        </p>
        <p className="rodape-credito">
          As pronúncias vêm do{" "}
          <a href="https://github.com/cmusphinx/cmudict">CMU Pronouncing Dictionary</a>, da Carnegie
          Mellon University. A voz é a do seu próprio navegador.
        </p>
      </div>
    </footer>
  );
}
