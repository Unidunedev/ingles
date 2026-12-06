import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Frase } from "~/components/frase";
import { TrilhoDoTempo } from "~/components/trilho";
import {
  EXEMPLOS,
  SUJEITOS,
  TEMPOS,
  buscarTempo,
  conjugar,
  ehIrregular,
  type SujeitoId,
  type TempoId,
} from "~/motor/tempos";
import { falar } from "~/motor/voz";

/**
 * A Linha do Tempo.
 *
 * A mesma frase arrastada entre ontem, agora e amanhã. O que muda acende; o
 * que fica parado fica parado — e é justamente o que fica parado que ensina:
 * entre "I watch" e "I will watch" o verbo nem se mexeu.
 *
 * Ela monta a frase em três campos (quem, o quê, o resto) em vez de aceitar
 * uma frase pronta, e isso é de propósito: reconjugar uma frase qualquer
 * exigiria adivinhar coisa demais, e adivinhar errado numa ferramenta de
 * ensino é pior do que não ter a ferramenta.
 */

export function LinhaDoTempo() {
  const [sujeito, setSujeito] = useState<SujeitoId>("she");
  const [verbo, setVerbo] = useState("study");
  const [complemento, setComplemento] = useState("English");
  const [tempo, setTempo] = useState<TempoId>("presente");

  const frase = useMemo(
    () => conjugar(sujeito, verbo || "study", complemento, tempo),
    [sujeito, verbo, complemento, tempo],
  );
  const dados = buscarTempo(tempo);
  const acender = frase.pedacos.filter((p) => p.mudou).map((p) => p.texto);
  const irregular = ehIrregular(verbo.trim().toLowerCase());

  function trocarTempo(novo: TempoId) {
    setTempo(novo);
    falar(conjugar(sujeito, verbo || "study", complemento, novo).texto);
  }

  function usarExemplo(e: (typeof EXEMPLOS)[number]) {
    setSujeito(e.sujeito);
    setVerbo(e.verbo);
    setComplemento(e.complemento);
  }

  return (
    <main className="pagina">
      <div className="env">
        <p className="kicker">ferramenta</p>
        <h1>A linha do tempo</h1>
        <p className="secao-texto">
          Monte uma frase e arraste ela no tempo. O que muda acende. O mais importante é reparar no
          que <em>não</em> muda — é aí que mora a regra.
        </p>

        {/* --- A frase, montada em três pedaços --- */}
        <div className="cartao montador">
          <div className="montador-campo">
            <label htmlFor="quem">quem</label>
            <select
              id="quem"
              value={sujeito}
              onChange={(e) => setSujeito(e.target.value as SujeitoId)}
            >
              {SUJEITOS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.en} ({s.pt})
                </option>
              ))}
            </select>
          </div>

          <div className="montador-campo montador-campo--verbo">
            <label htmlFor="verbo">faz o quê</label>
            <input
              id="verbo"
              lang="en"
              value={verbo}
              placeholder="study"
              onChange={(e) => setVerbo(e.target.value.replace(/[^a-zA-Z]/g, ""))}
            />
            {irregular && <span className="selo-irregular">irregular</span>}
          </div>

          <div className="montador-campo montador-campo--resto">
            <label htmlFor="resto">o resto</label>
            <input
              id="resto"
              lang="en"
              value={complemento}
              placeholder="English"
              onChange={(e) => setComplemento(e.target.value)}
            />
          </div>
        </div>

        <div className="exemplos-rapidos">
          <span>experimente:</span>
          {EXEMPLOS.map((e) => (
            <button
              key={e.verbo + e.sujeito}
              className="chip chip--pequeno"
              onClick={() => usarExemplo(e)}
            >
              {e.pt}
            </button>
          ))}
        </div>

        {/* --- O trilho --- */}
        <TrilhoDoTempo atual={tempo} aoEscolher={trocarTempo} />

        {/* --- A frase no tempo escolhido --- */}
        <div className="cartao frase-no-tempo">
          <Frase
            key={`${frase.texto}-${tempo}`}
            texto={frase.texto}
            acender={acender}
            animarEntrada
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={tempo}
              className="regra-do-tempo"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <p className="regra-nome">
                {dados.nome}
                <small className="mono">{dados.nomeTecnico}</small>
              </p>
              <p className="regra-texto">{dados.regra}</p>
              {irregular && tempo === "passado" && (
                <p className="regra-aviso">
                  <b>{verbo}</b> é irregular: não ganha -ed, tem forma própria. Esses são os que
                  precisam de memorização de verdade — e são os mais usados de todos.
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* --- Os cinco tempos de uma vez --- */}
        <section className="todos-os-tempos">
          <h2>Os cinco, lado a lado</h2>
          <p className="secao-texto">
            Repare na coluna do meio: o sujeito e o complemento são os mesmos em toda linha. Só o
            miolo se mexe.
          </p>
          <ul className="tabela-tempos">
            {TEMPOS.map((t) => {
              const f = conjugar(sujeito, verbo || "study", complemento, t.id);
              return (
                <li
                  key={t.id}
                  className={t.id === tempo ? "linha-tempo linha-tempo--atual" : "linha-tempo"}
                >
                  <button className="linha-tempo-nome" onClick={() => trocarTempo(t.id)}>
                    {t.nome}
                  </button>
                  <p className="linha-tempo-frase" lang="en">
                    {f.pedacos.map((p, i) => (
                      <span key={i} className={p.mudou ? "pedaco pedaco--mudou" : "pedaco"}>
                        {p.texto}
                      </span>
                    ))}
                  </p>
                  <button
                    className="botao-som"
                    onClick={() => falar(f.texto)}
                    aria-label={`Ouvir: ${f.texto}`}
                  >
                    <span aria-hidden="true">🔊</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
