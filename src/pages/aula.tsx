import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { BlocoDaAula } from "~/components/blocos";
import { SeloDoCurso } from "~/components/selo";
import { aulasDoCurso, buscarAula } from "~/dados/aulas";
import { buscarCurso, proximoCurso, type Curso } from "~/dados/cursos";
import { alternarConcluido, estaConcluido } from "~/dados/progresso";

/**
 * Uma aula.
 *
 * A página inteira herda a cor do curso, então a pessoa atravessa o conteúdo
 * dentro da cor da parte da frase que está aprendendo — e sai sabendo, sem
 * ninguém ter dito, que aquele pilar é sobre o verbo ou sobre quem faz.
 */

export function PaginaAula({ cursoId, aulaId }: { cursoId: string; aulaId: string }) {
  const curso = buscarCurso(cursoId);
  const aula = curso ? buscarAula(curso.id, aulaId) : undefined;

  // Toda aula começa do topo, mesmo vindo de um link no fim da anterior.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [cursoId, aulaId]);

  if (!curso || !aula) {
    return (
      <main className="pagina pagina--estreita">
        <div className="env">
          <h1>Essa aula não existe</h1>
          <Link to="/cursos" className="botao">
            Ver os cursos
          </Link>
        </div>
      </main>
    );
  }

  const lista = aulasDoCurso(curso.id);
  const indice = lista.findIndex((a) => a.id === aula.id);
  const proxima = lista[indice + 1];
  const ultima = indice === lista.length - 1;

  return (
    <main
      className="pagina pagina-aula"
      style={{ "--cor": `var(--f-${curso.cor})` } as React.CSSProperties}
    >
      <div className="env">
        <Link to="/cursos/$curso" params={{ curso: curso.id }} className="voltar">
          ← {curso.nome}
        </Link>

        <div className="aula-cabeca">
          <p className="kicker">
            aula {indice + 1} de {lista.length}
          </p>
          <h1>{aula.titulo}</h1>
          <p className="aula-resumo">{aula.resumo}</p>
        </div>

        {/* A barrinha de progresso dentro do curso, na cor dele. */}
        <div className="aula-trilha" aria-hidden="true">
          {lista.map((a, i) => (
            <span
              key={a.id}
              className={i <= indice ? "aula-passo aula-passo--feito" : "aula-passo"}
            />
          ))}
        </div>

        <div className="aula-blocos">
          {aula.blocos.map((bloco, i) => (
            <BlocoDaAula key={i} bloco={bloco} />
          ))}
        </div>

        <FimDaAula
          curso={curso}
          proxima={proxima?.id}
          tituloProxima={proxima?.titulo}
          ultima={ultima}
        />
      </div>
    </main>
  );
}

function FimDaAula({
  curso,
  proxima,
  tituloProxima,
  ultima,
}: {
  curso: Curso;
  proxima?: string;
  tituloProxima?: string;
  ultima: boolean;
}) {
  const [concluido, setConcluido] = useState(() => estaConcluido(curso.id));
  const seguinte = proximoCurso(curso.id);

  if (!ultima && proxima) {
    return (
      <nav className="aula-fim">
        <Link
          to="/cursos/$curso/$aula"
          params={{ curso: curso.id, aula: proxima }}
          className="botao botao--grande"
        >
          Próxima aula: {tituloProxima} <span aria-hidden="true">→</span>
        </Link>
      </nav>
    );
  }

  return (
    <div className="aula-fim aula-fim--ultima cartao">
      <div>
        <p className="kicker">fim do pilar</p>
        <h2>{concluido ? "Pilar de pé" : `Você terminou “${curso.nome}”`}</h2>
        <p>
          {concluido
            ? "Ele está aceso na ponte da página inicial."
            : "Marque como visto para acender este pilar na ponte da página inicial."}
        </p>
        <button
          className={concluido ? "botao botao--calmo" : "botao"}
          onClick={() => {
            const lista = alternarConcluido(curso.id);
            setConcluido(lista.includes(curso.id));
          }}
          aria-pressed={concluido}
        >
          {concluido ? "✓ pilar erguido" : "Marcar como visto"}
        </button>
      </div>

      {seguinte && (
        <div className="aula-proximo-curso">
          <p className="kicker">o próximo pilar</p>
          <Link to="/cursos/$curso" params={{ curso: seguinte.id }} className="proximo-curso">
            <SeloDoCurso curso={seguinte.id} />
            <span>
              <b>{seguinte.nome}</b>
              <small>{seguinte.promessa}</small>
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
