import { useState } from "react";

import { Frase, Legenda } from "~/components/frase";
import { analisar } from "~/motor/analise";
import { FUNCOES, type Funcao } from "~/motor/funcoes";

/**
 * O raio-X: cola uma frase em inglês e ela abre.
 *
 * É a tela que faz da Ponte uma ferramenta e não um curso: serve para o inglês
 * que aparece na vida dela — na série, no e-mail, na legenda —, não só para as
 * frases que a gente escolheu.
 */

const SUGESTOES = [
  "I've been working here since 2020.",
  "If I had known, I would have told you.",
  "She doesn't like coffee, but she drinks it anyway.",
  "What are you going to do tomorrow?",
];

export function RaioX() {
  const [rascunho, setRascunho] = useState("");
  const [frase, setFrase] = useState("");

  const pecas = frase ? analisar(frase) : [];
  const usadas = [...new Set(pecas.filter((p) => !p.pontuacao).map((p) => p.funcao))] as Funcao[];

  function abrir(texto: string) {
    const limpo = texto.trim();
    if (!limpo) return;
    setRascunho(limpo);
    setFrase(limpo);
  }

  return (
    <main className="pagina">
      <div className="env">
        <p className="kicker">raio-x</p>
        <h1>Cole uma frase em inglês</h1>
        <p className="secao-texto">
          Qualquer uma. A Ponte separa os pedaços, pinta cada um pela função e dá a pronúncia
          palavra por palavra, com a sílaba forte marcada. Toque em qualquer peça.
        </p>

        <form
          className="raiox-form"
          onSubmit={(e) => {
            e.preventDefault();
            abrir(rascunho);
          }}
        >
          <label className="so-leitor" htmlFor="frase-crua">
            Frase em inglês
          </label>
          <textarea
            id="frase-crua"
            className="raiox-campo"
            lang="en"
            rows={2}
            value={rascunho}
            placeholder="I have been studying English for two years."
            onChange={(e) => setRascunho(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                abrir(rascunho);
              }
            }}
          />
          <button className="botao" type="submit">
            Abrir a frase
          </button>
        </form>

        {!frase && (
          <div className="raiox-sugestoes">
            <p className="raiox-sugestoes-titulo">Ou comece por uma destas:</p>
            <div className="raiox-chips">
              {SUGESTOES.map((s) => (
                <button key={s} className="chip" lang="en" onClick={() => abrir(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {frase && (
          <div className="raiox-resultado cartao">
            <Frase texto={frase} animarEntrada />
            <div className="raiox-legenda">
              <Legenda funcoes={usadas} />
            </div>
            <ul className="raiox-explicacoes">
              {usadas.map((f) => (
                <li key={f} style={{ "--cor": `var(--f-${f})` } as React.CSSProperties}>
                  <b>{FUNCOES[f].nome}</b>
                  <span>{FUNCOES[f].explica}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
