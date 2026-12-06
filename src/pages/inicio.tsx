import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { Frase, Legenda } from "~/components/frase";
import { PonteDesenhada } from "~/components/ponte";
import { SeloDaFerramenta, SeloDoCurso } from "~/components/selo";
import { CURSOS, NIVEIS, PRIMEIRO_CURSO, cursosDoNivel } from "~/dados/cursos";
import { FERRAMENTAS } from "~/dados/ferramentas";
import { primeiroNome } from "~/auth/pessoa";
import { useSessao } from "~/auth/sessao";

/**
 * A entrada da Ponte, com dois caminhos que não se atrapalham.
 *
 * Quem nunca estudou chega aqui sem saber o que clicar — e para essa pessoa
 * existe UM botão grande e óbvio, que leva ao primeiro mini curso. Quem já
 * sabe o que quer não deveria atravessar conteúdo nenhum para chegar nas
 * ferramentas, então elas ficam logo abaixo, visíveis de cara.
 *
 * O resto da página é vitrine: as cores em ação, a ponte com os pilares e os
 * três níveis. Quem rolar até o fim já entendeu o site inteiro.
 */

const VITRINE = [
  { en: "I drink coffee every morning.", pt: "Eu bebo café toda manhã." },
  {
    en: "She didn't go to work because she was sick.",
    pt: "Ela não foi trabalhar porque estava doente.",
  },
  {
    en: "We will travel tomorrow, but I need to pack today.",
    pt: "Nós vamos viajar amanhã, mas eu preciso arrumar as malas hoje.",
  },
  { en: "He has lived here for ten years.", pt: "Ele mora aqui há dez anos." },
];

export function Inicio() {
  const { usuario } = useSessao();
  const nome = primeiroNome(usuario);
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setAtual((i) => (i + 1) % VITRINE.length), 7000);
    return () => clearInterval(t);
  }, []);

  const prontos = CURSOS.filter((c) => c.pronto).length;

  return (
    <main>
      {/* ------------------------------------------------- o alto da página */}
      <section className="hero noite">
        <div className="env">
          <p className="kicker hero-kicker">a ponte · unidunedev</p>
          <h1>
            {nome ? `Bom te ver, ${nome}.` : "Inglês visto por dentro."}
            <br />
            <span className="hero-eco">Cada pedaço tem uma cor.</span>
          </h1>
          <p className="hero-texto">
            A cor diz a função, e a função é a mesma em toda frase do inglês — para sempre. Depois
            de duas semanas, o olho acha o verbo antes da cabeça entender a frase.
          </p>

          <div className="hero-frase">
            <Frase
              key={VITRINE[atual].en}
              texto={VITRINE[atual].en}
              traducao={VITRINE[atual].pt}
              noite
              animarEntrada
            />
          </div>

          <div className="hero-bolinhas" role="tablist" aria-label="Trocar a frase de exemplo">
            {VITRINE.map((f, i) => (
              <button
                key={f.en}
                role="tab"
                aria-selected={i === atual}
                aria-label={`Frase ${i + 1}`}
                className={i === atual ? "bolinha bolinha--ativa" : "bolinha"}
                onClick={() => setAtual(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------- caminho 1: nunca estudei inglês */}
      <section className="porta porta--iniciante">
        <div className="env porta-env">
          <div className="porta-texto">
            <p className="kicker">é sua primeira vez aqui?</p>
            <h2>Comece pelo começo</h2>
            <p>
              Não precisa escolher nada. O primeiro curso leva {PRIMEIRO_CURSO.minutos} minutos e
              resolve o erro número um de quem está começando. Depois dele você já monta frases que
              as pessoas entendem.
            </p>
            <Link
              to="/cursos/$curso"
              params={{ curso: PRIMEIRO_CURSO.id }}
              className="botao botao--grande"
            >
              Começar por “{PRIMEIRO_CURSO.nome}” <span aria-hidden="true">→</span>
            </Link>
            <p className="porta-pe">
              Sem cadastro, sem instalar nada. Dá para fechar no meio e voltar depois.
            </p>
          </div>
          <div className="porta-selo">
            <SeloDoCurso curso={PRIMEIRO_CURSO.id} />
          </div>
        </div>
      </section>

      {/* ------------------------------- caminho 2: já sei o que estou procurando */}
      <section className="secao secao--ferramentas">
        <div className="env">
          <p className="kicker">já sabe o que quer?</p>
          <h2>As ferramentas</h2>
          <p className="secao-texto">
            Funcionam sozinhas, sem aula e sem ordem. São elas que fazem disto uma ferramenta e não
            um curso — e elas reaparecem dentro dos mini cursos na hora de treinar.
          </p>

          <ul className="grade-ferramentas">
            {FERRAMENTAS.map((f) => (
              <li key={f.id}>
                <Link to={f.rota} className="cartao cartao-ferramenta">
                  <SeloDaFerramenta ferramenta={f.id} />
                  <div className="cartao-ferramenta-texto">
                    <h3>{f.nome}</h3>
                    <p>{f.resumo}</p>
                    <small>{f.quandoUsar}</small>
                  </div>
                  <span className="cartao-seta" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------- as cores */}
      <section className="secao">
        <div className="env">
          <p className="kicker">a regra que nunca muda</p>
          <h2>Seis cores, e pronto</h2>
          <p className="secao-texto">
            É o mesmo truque que faz a gente ler código colorido sem pensar. O resto da frase —
            artigos, preposições — fica na cor normal do texto: importa para soar certo, mas não
            muda a estrutura.
          </p>
          <Legenda />
        </div>
      </section>

      {/* ------------------------------------------------- os mini cursos */}
      <section className="secao secao--destaque">
        <div className="env">
          <p className="kicker">a travessia</p>
          <h2>Os mini cursos</h2>
          <p className="secao-texto">
            Doze pilares, do chão ao avançado. Cada um explica, mostra por que aquilo trava quem
            fala português, e termina com você treinando numa das ferramentas.
          </p>

          <PonteDesenhada
            total={CURSOS.length}
            prontos={prontos}
            nomes={CURSOS.map((c) => c.nome)}
          />

          {NIVEIS.map((nivel) => (
            <div className="nivel" key={nivel.id}>
              <div className="nivel-topo">
                <h3>{nivel.nome}</h3>
                <p className="nivel-para-quem">“{nivel.paraQuem}”</p>
              </div>
              <ul className="grade-cursos">
                {cursosDoNivel(nivel.id).map((curso) => (
                  <li key={curso.id}>
                    <Link
                      to="/cursos/$curso"
                      params={{ curso: curso.id }}
                      className={`cartao cartao-curso${curso.pronto ? "" : " cartao-curso--obra"}`}
                    >
                      <SeloDoCurso curso={curso.id} />
                      <h4>{curso.nome}</h4>
                      <p>{curso.promessa}</p>
                      <span className="cartao-curso-pe">
                        {curso.aulas.length} aulas · {curso.minutos} min
                      </span>
                      {!curso.pronto && <span className="etiqueta-obra">em construção</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <Link to="/cursos" className="botao botao--calmo ver-todos">
            Ver os três níveis em detalhe
          </Link>
        </div>
      </section>
    </main>
  );
}
