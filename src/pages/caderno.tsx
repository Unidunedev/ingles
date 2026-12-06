import { useState } from "react";

import { Frase } from "~/components/frase";
import { SeloDaFerramenta } from "~/components/selo";
import { apagarNota, listarNotas, novoId, salvarNota, type Nota } from "~/dados/guardado";

/**
 * O caderno.
 *
 * Anotação é coisa pessoal, então aqui não tem modelo nem campo obrigatório:
 * é texto livre. A única coisa a mais é poder pendurar frases em inglês na
 * nota — e essas a Ponte pinta, que é o motivo de a nota morar aqui e não no
 * bloco de notas do celular.
 */

export function Caderno() {
  const [notas, setNotas] = useState<Nota[]>(() => listarNotas());
  const [editando, setEditando] = useState<Nota | null>(null);

  function comecarNova() {
    setEditando({
      id: novoId(),
      titulo: "",
      texto: "",
      frases: [],
      em: new Date().toISOString(),
      atualizadaEm: new Date().toISOString(),
    });
  }

  function guardar(nota: Nota) {
    setNotas(salvarNota(nota));
    setEditando(null);
  }

  return (
    <main className="pagina">
      <div className="env">
        <div className="pagina-topo-ferramenta">
          <SeloDaFerramenta ferramenta="caderno" />
          <div>
            <p className="kicker">ferramenta</p>
            <h1>Caderno</h1>
          </div>
        </div>

        <p className="secao-texto">
          Suas anotações, do seu jeito. A diferença para um bloco de notas comum: as frases em
          inglês que você pendurar aqui saem pintadas, e dá para tocar em cada palavra.
        </p>

        {!editando && (
          <button className="botao" onClick={comecarNova}>
            <span aria-hidden="true">＋</span> Nova anotação
          </button>
        )}

        {editando && (
          <EditorDeNota nota={editando} aoGuardar={guardar} aoCancelar={() => setEditando(null)} />
        )}

        {notas.length === 0 && !editando && (
          <div className="cartao vazio">
            <h2>O caderno está limpo</h2>
            <p>
              Anote o que a aula explicou, a regra que você finalmente entendeu, a frase que o
              colega falou. Cole as frases em inglês junto: elas vêm coloridas.
            </p>
          </div>
        )}

        <ul className="lista-notas">
          {notas.map((n) => (
            <li key={n.id} className="cartao nota">
              <div className="nota-cabeca">
                <h2>{n.titulo || "Sem título"}</h2>
                <div className="nota-acoes">
                  <button className="botao-som" onClick={() => setEditando(n)}>
                    editar
                  </button>
                  <button className="esquecer" onClick={() => setNotas(apagarNota(n.id))}>
                    apagar
                  </button>
                </div>
              </div>
              {n.texto && <p className="nota-texto">{n.texto}</p>}
              {n.frases.length > 0 && (
                <div className="nota-frases">
                  {n.frases.map((f, i) => (
                    <Frase key={i} texto={f} tamanho="pequena" comAudio={false} />
                  ))}
                </div>
              )}
              <p className="nota-data">
                {new Date(n.atualizadaEm).toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "long",
                })}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

function EditorDeNota({
  nota,
  aoGuardar,
  aoCancelar,
}: {
  nota: Nota;
  aoGuardar: (n: Nota) => void;
  aoCancelar: () => void;
}) {
  const [titulo, setTitulo] = useState(nota.titulo);
  const [texto, setTexto] = useState(nota.texto);
  const [frases, setFrases] = useState<string[]>(nota.frases);
  const [nova, setNova] = useState("");

  function pendurarFrase() {
    const limpa = nova.trim();
    if (!limpa) return;
    setFrases((f) => [...f, limpa]);
    setNova("");
  }

  return (
    <form
      className="cartao editor-nota"
      onSubmit={(e) => {
        e.preventDefault();
        aoGuardar({ ...nota, titulo: titulo.trim(), texto: texto.trim(), frases });
      }}
    >
      <label>
        Título
        <input
          value={titulo}
          placeholder="o que você entendeu hoje"
          onChange={(e) => setTitulo(e.target.value)}
        />
      </label>

      <label>
        Anotação
        <textarea
          rows={5}
          value={texto}
          placeholder="escreva do seu jeito…"
          onChange={(e) => setTexto(e.target.value)}
        />
      </label>

      <div className="pendurar">
        <label htmlFor="frase-nota">Pendurar uma frase em inglês</label>
        <div className="pendurar-linha">
          <input
            id="frase-nota"
            lang="en"
            value={nova}
            placeholder="I have been studying for two years."
            onChange={(e) => setNova(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                pendurarFrase();
              }
            }}
          />
          <button type="button" className="botao botao--calmo" onClick={pendurarFrase}>
            pendurar
          </button>
        </div>
      </div>

      {frases.length > 0 && (
        <div className="nota-frases">
          {frases.map((f, i) => (
            <div key={i} className="frase-pendurada">
              <Frase texto={f} tamanho="pequena" comAudio={false} interativa={false} />
              <button
                type="button"
                className="esquecer"
                onClick={() => setFrases((lista) => lista.filter((_, k) => k !== i))}
              >
                tirar
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="editor-acoes">
        <button className="botao" type="submit">
          Guardar
        </button>
        <button className="botao botao--calmo" type="button" onClick={aoCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
