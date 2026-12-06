import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { Frase } from "~/components/frase";
import { PonteDesenhada } from "~/components/ponte";
import { SeloDaFerramenta, SeloDoCurso } from "~/components/selo";
import { CURSOS, NIVEIS, cursosDoNivel, type Curso } from "~/dados/cursos";
import { buscarFerramenta } from "~/dados/ferramentas";
import { alternarConcluido, estaConcluido, listarConcluidos } from "~/dados/progresso";

export function ListaDeCursos() {
  const [concluidos] = useState(() => listarConcluidos());

  return (
    <main className="pagina">
      <div className="env">
        <p className="kicker">a travessia</p>
        <h1>Os mini cursos</h1>
        <p className="secao-texto">
          Doze pilares, em três níveis. Não existe ordem obrigatória — mas se você está começando
          agora, o caminho de cima para baixo foi pensado para funcionar.
        </p>

        <PonteDesenhada
          total={CURSOS.length}
          prontos={concluidos.length}
          nomes={CURSOS.map((c) => c.nome)}
        />

        {NIVEIS.map((nivel) => (
          <section className="nivel nivel--grande" key={nivel.id}>
            <div className="nivel-topo">
              <h2>{nivel.nome}</h2>
              <p className="nivel-para-quem">“{nivel.paraQuem}”</p>
            </div>
            <p className="nivel-descricao">{nivel.descricao}</p>

            <ul className="lista-cursos">
              {cursosDoNivel(nivel.id).map((curso) => (
                <li key={curso.id}>
                  <Link
                    to="/cursos/$curso"
                    params={{ curso: curso.id }}
                    className={`cartao curso-linha${curso.pronto ? "" : " curso-linha--obra"}`}
                  >
                    <SeloDoCurso curso={curso.id} />
                    <div className="curso-linha-corpo">
                      <h3>{curso.nome}</h3>
                      <p>{curso.promessa}</p>
                      <Frase
                        texto={curso.exemplo}
                        tamanho="pequena"
                        interativa={false}
                        comAudio={false}
                      />
                      <span className="curso-linha-pe">
                        {curso.aulas.length} aulas · {curso.minutos} min · treina na{" "}
                        <b>{buscarFerramenta(curso.ferramenta).nome}</b>
                      </span>
                    </div>
                    {!curso.pronto && <span className="etiqueta-obra">em construção</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}

export function PaginaCurso({ curso }: { curso: Curso | undefined }) {
  if (!curso) {
    return (
      <main className="pagina">
        <div className="env">
          <h1>Esse curso não existe</h1>
          <p className="secao-texto">Talvez o endereço tenha vindo torto.</p>
          <Link to="/cursos" className="botao">
            Ver todos os cursos
          </Link>
        </div>
      </main>
    );
  }

  return <CursoAberto curso={curso} />;
}

function CursoAberto({ curso }: { curso: Curso }) {
  const ferramenta = buscarFerramenta(curso.ferramenta);
  const nivel = NIVEIS.find((n) => n.id === curso.nivel)!;
  const [concluido, setConcluido] = useState(() => estaConcluido(curso.id));

  return (
    <main className="pagina">
      <div className="env">
        <Link to="/cursos" className="voltar">
          ← todos os cursos
        </Link>

        <div className="curso-cabeca">
          <SeloDoCurso curso={curso.id} />
          <div>
            <p className="kicker">
              {nivel.nome} · {curso.aulas.length} aulas · {curso.minutos} min
            </p>
            <h1>{curso.nome}</h1>
            <p className="secao-texto">{curso.promessa}</p>
          </div>
        </div>

        <div className="cartao curso-exemplo">
          <Frase texto={curso.exemplo} traducao={curso.exemploPt} animarEntrada />
        </div>

        <div className="cartao curso-trava">
          <p className="kicker">por que isso trava a gente</p>
          <p>{curso.porQueTrava}</p>
        </div>

        <section className="curso-aulas">
          <h2>O caminho</h2>
          <ol className="lista-aulas">
            {curso.aulas.map((aula, i) => (
              <li key={aula.titulo} className="cartao aula">
                <span className="aula-numero mono">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{aula.titulo}</h3>
                  <p>{aula.resumo}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="cartao curso-ferramenta">
          <SeloDaFerramenta ferramenta={ferramenta.id} />
          <div>
            <p className="kicker">onde você treina isso</p>
            <h2>{ferramenta.nome}</h2>
            <p>{ferramenta.resumo}</p>
            <Link to={ferramenta.rota} className="botao">
              Abrir agora <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* O botão de concluir só aparece quando há conteúdo de verdade: marcar
            como visto um curso que ainda não existe seria enganar o progresso. */}
        {curso.pronto && (
          <div className="cartao curso-fim">
            <div>
              <h2>{concluido ? "Pilar de pé" : "Terminou este?"}</h2>
              <p>
                {concluido
                  ? "Ele está aceso na ponte da página inicial. Pode voltar aqui quando quiser."
                  : "Marcar como visto acende este pilar na ponte da página inicial — e lembra onde você parou."}
              </p>
            </div>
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
        )}

        {!curso.pronto && (
          <div className="cartao curso-obra">
            <h2>As aulas deste pilar ainda estão sendo escritas</h2>
            <p>
              O caminho acima já está definido, e o conteúdo chega nas próximas etapas. Enquanto
              isso, a frase do topo já é sua: toque em qualquer palavra para ver a função, a
              pronúncia e os sons que o português não tem. E a ferramenta deste curso já funciona.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
