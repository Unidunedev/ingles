import { useState } from "react";

import { esquecerPalavra, guardarPalavra, temPalavra } from "~/dados/guardado";
import type { Peca } from "~/motor/analise";
import { armadilhaDe, type Pronuncia } from "~/motor/fonetica";
import { FUNCOES } from "~/motor/funcoes";
import { falar } from "~/motor/voz";

/**
 * O cartão que abre quando se toca numa palavra.
 *
 * Três camadas, de propósito nessa ordem:
 *   1. como ler agora, em letras que ela já conhece, com a sílaba forte em destaque
 *   2. o símbolo oficial, pequeno, que ela aprende a ler de tanto ver
 *   3. o som real, que é a fonte da verdade quando as duas camadas acima brigarem
 *
 * E, quando a palavra tem um som que o português não tem, o aviso — porque o
 * aportuguesado sozinho ensina sotaque errado, e errado fossiliza.
 */

export function CartaoDaPalavra({
  peca,
  pronuncia,
  buscando = false,
  frase,
  frasePt,
  aoFechar,
}: {
  peca: Peca;
  pronuncia: Pronuncia | null;
  /** true enquanto o dicionário daquela letra ainda está chegando. */
  buscando?: boolean;
  /** A frase inteira: a palavra é guardada dentro dela, nunca sozinha. */
  frase: string;
  frasePt?: string;
  aoFechar: () => void;
}) {
  const funcao = FUNCOES[peca.funcao];
  const [guardada, setGuardada] = useState(() => temPalavra(peca.chave));

  function alternarGuardada() {
    if (guardada) {
      esquecerPalavra(peca.chave);
      setGuardada(false);
    } else {
      guardarPalavra(peca.chave, frase, frasePt);
      setGuardada(true);
    }
  }

  return (
    <div
      className="cartao-palavra cartao"
      style={{ "--cor": `var(--f-${peca.funcao})` } as React.CSSProperties}
    >
      <button className="cartao-fechar" onClick={aoFechar} aria-label="Fechar">
        ×
      </button>

      <div className="cartao-topo">
        <h3 lang="en">{peca.texto}</h3>
        <span className="cartao-funcao">{funcao.nome}</span>
        {!peca.pontuacao && (
          <button
            className={guardada ? "guardar guardar--feito" : "guardar"}
            onClick={alternarGuardada}
            aria-pressed={guardada}
          >
            <span aria-hidden="true">{guardada ? "★" : "☆"}</span>
            {guardada ? "guardada" : "guardar"}
          </button>
        )}
      </div>

      {buscando ? (
        <p className="cartao-sem-som cartao-buscando">buscando a pronúncia…</p>
      ) : pronuncia ? (
        <div className="cartao-som">
          <p className="cartao-leitura">
            {pronuncia.silabas.map((s, i) => (
              <span key={i}>
                {i > 0 && <em className="cartao-hifen">·</em>}
                <span className={i === pronuncia.tonica ? "silaba silaba--forte" : "silaba"}>
                  {s.pt}
                </span>
              </span>
            ))}
          </p>
          <p className="cartao-ipa mono">/{pronuncia.ipa}/</p>
          <div className="cartao-botoes">
            <button className="botao-som" onClick={() => falar(peca.chave)}>
              <span aria-hidden="true">🔊</span> ouvir
            </button>
            <button className="botao-som" onClick={() => falar(peca.chave, "devagar")}>
              <span aria-hidden="true">🐢</span> devagar
            </button>
          </div>
          {pronuncia.silabas.length > 1 && (
            <p className="cartao-dica-tonica">
              A força está em <b>{pronuncia.silabas[pronuncia.tonica]?.pt}</b>. Errar a sílaba forte
              atrapalha mais que errar um som.
            </p>
          )}
        </div>
      ) : (
        <p className="cartao-sem-som">
          Essa palavra não está no dicionário de pronúncia — mas dá para ouvir.
          <button className="botao-som" onClick={() => falar(peca.chave)}>
            <span aria-hidden="true">🔊</span> ouvir
          </button>
        </p>
      )}

      {pronuncia && pronuncia.armadilhas.length > 0 && (
        <div className="cartao-armadilhas">
          <p className="kicker">sons que o português não tem</p>
          {pronuncia.armadilhas.map((id) => {
            const a = armadilhaDe(id);
            if (!a) return null;
            return (
              <div className="armadilha" key={id}>
                <b>{a.titulo}</b>
                <p>{a.comoFazer}</p>
                {a.parMinimo && (
                  <p className="armadilha-par">
                    Ouça a diferença:
                    {a.parMinimo.map((p) => (
                      <button key={p} className="botao-som" onClick={() => falar(p, "devagar")}>
                        {p}
                      </button>
                    ))}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      <p className="cartao-explica">{funcao.explica}</p>
    </div>
  );
}
