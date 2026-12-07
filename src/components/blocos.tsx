import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { buscarFerramenta } from "~/dados/ferramentas";
import type { Bloco } from "~/dados/aulas";
import { falar } from "~/motor/voz";
import { Frase } from "./frase";
import { SeloDaFerramenta } from "./selo";

/**
 * Os blocos de uma aula.
 *
 * Cada tipo de bloco existe porque resolve um problema diferente de quem está
 * aprendendo, e quase todos usam as cores — seria estranho o site inteiro
 * ensinar pela cor e a aula ser justamente onde ela some.
 */

export function BlocoDaAula({ bloco }: { bloco: Bloco }) {
  switch (bloco.tipo) {
    case "texto":
      return <p className="bl-texto">{bloco.texto}</p>;

    case "frase":
      return (
        <div className="bl-frase cartao">
          <Frase texto={bloco.en} traducao={bloco.pt} tamanho="media" animarEntrada />
          {bloco.nota && <p className="bl-nota">{bloco.nota}</p>}
        </div>
      );

    case "comparar":
      return <Comparacao pt={bloco.pt} en={bloco.en} licao={bloco.licao} />;

    case "tabela":
      return (
        <div className="bl-tabela-bloco">
          {bloco.titulo && <h3 className="bl-tabela-titulo">{bloco.titulo}</h3>}
          <div className="bl-tabela-rolagem">
            <table className="bl-tabela">
              <thead>
                <tr>
                  {bloco.colunas.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bloco.linhas.map((linha, i) => (
                  <tr key={i}>
                    {linha.map((celula, k) => (
                      <td key={k} lang={k === 0 ? undefined : "en"}>
                        {celula}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {bloco.nota && <p className="bl-nota">{bloco.nota}</p>}
        </div>
      );

    case "atencao":
      return (
        <div className="bl-atencao">
          <p className="kicker">o erro que todo mundo comete</p>
          <p className="bl-errado" lang="en">
            <span aria-hidden="true">✗</span> {bloco.errado}
          </p>
          <p className="bl-certo" lang="en">
            <span aria-hidden="true">✓</span> {bloco.certo}
          </p>
          <p className="bl-porque">{bloco.porque}</p>
        </div>
      );

    case "escolha":
      return <Escolha bloco={bloco} />;

    case "monte":
      return <Monte bloco={bloco} />;

    case "ferramenta": {
      const f = buscarFerramenta(bloco.qual);
      return (
        <div className="bl-ferramenta cartao">
          <SeloDaFerramenta ferramenta={f.id} />
          <div>
            <p className="kicker">treine isso agora</p>
            <h3>{f.nome}</h3>
            <p>{bloco.convite}</p>
            <Link to={f.rota} className="botao">
              Abrir <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      );
    }
  }
}

/**
 * Português de um lado, inglês do outro.
 *
 * É o bloco que mais ensina, porque quase todo erro nasce de traduzir a
 * estrutura em vez da ideia. Ver as duas frases uma embaixo da outra, com a
 * inglesa pintada, mostra o que mudou de lugar.
 */
function Comparacao({ pt, en, licao }: { pt: string; en: string; licao: string }) {
  return (
    <div className="bl-comparar">
      <div className="bl-comparar-lado">
        <span className="bl-bandeira">em português</span>
        <p className="bl-pt">{pt}</p>
      </div>
      <div className="bl-comparar-seta" aria-hidden="true">
        ↓
      </div>
      <div className="bl-comparar-lado">
        <span className="bl-bandeira">em inglês</span>
        <Frase texto={en} tamanho="media" comAudio={false} />
        <button className="botao-som bl-ouvir" onClick={() => falar(en)}>
          <span aria-hidden="true">🔊</span> ouvir
        </button>
      </div>
      <p className="bl-licao">{licao}</p>
    </div>
  );
}

function Escolha({ bloco }: { bloco: Extract<Bloco, { tipo: "escolha" }> }) {
  const [escolhida, setEscolhida] = useState<number | null>(null);
  const acertou = escolhida === bloco.certa;

  return (
    <div className="bl-treino">
      <p className="kicker">treino</p>
      <p className="bl-pergunta">{bloco.pergunta}</p>

      <div className="bl-opcoes">
        {bloco.opcoes.map((opcao, i) => {
          const estaEscolhida = escolhida === i;
          const mostrarCerta = escolhida !== null && i === bloco.certa;
          return (
            <button
              key={opcao}
              className={[
                "bl-opcao",
                mostrarCerta ? "bl-opcao--certa" : "",
                estaEscolhida && !acertou ? "bl-opcao--errada" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              lang="en"
              onClick={() => {
                setEscolhida(i);
                falar(opcao);
              }}
              disabled={escolhida !== null}
            >
              {opcao}
              {mostrarCerta && (
                <span className="bl-marca" aria-hidden="true">
                  ✓
                </span>
              )}
              {estaEscolhida && !acertou && (
                <span className="bl-marca" aria-hidden="true">
                  ✗
                </span>
              )}
            </button>
          );
        })}
      </div>

      {escolhida !== null && (
        <div className={acertou ? "bl-resposta bl-resposta--boa" : "bl-resposta"}>
          <b>{acertou ? "Isso." : "Quase."}</b> {bloco.explica}
        </div>
      )}
    </div>
  );
}

/**
 * Montar a frase clicando nas peças.
 *
 * Aqui a cor faz o trabalho pesado: conforme a pessoa monta, a frase vai sendo
 * pintada, e a estrutura certa aparece antes de a gente explicar qual é.
 */
function Monte({ bloco }: { bloco: Extract<Bloco, { tipo: "monte" }> }) {
  const [montada, setMontada] = useState<string[]>([]);
  const completa = montada.length === bloco.resposta.length;
  const acertou = completa && montada.every((p, i) => p === bloco.resposta[i]);

  // Embaralha uma vez só, e de um jeito que nunca entregue a ordem certa.
  const [pecas] = useState(() => {
    const lista = [...bloco.pecas];
    for (let i = lista.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lista[i], lista[j]] = [lista[j], lista[i]];
    }
    return lista.join("|") === bloco.resposta.join("|") ? lista.reverse() : lista;
  });

  const disponiveis = [...pecas];
  for (const usada of montada) {
    const i = disponiveis.indexOf(usada);
    if (i >= 0) disponiveis.splice(i, 1);
  }

  return (
    <div className="bl-treino">
      <p className="kicker">monte a frase</p>
      <p className="bl-pergunta">{bloco.pergunta}</p>

      <div className="bl-montagem" aria-live="polite">
        {montada.length === 0 ? (
          <span className="bl-vazio">toque nas peças abaixo, na ordem</span>
        ) : (
          <Frase
            texto={montada.join(" ") + (acertou ? "." : "")}
            tamanho="media"
            interativa={false}
            comAudio={false}
          />
        )}
      </div>

      <div className="bl-pecas">
        {disponiveis.map((peca, i) => (
          <button
            key={`${peca}-${i}`}
            className="bl-peca"
            lang="en"
            onClick={() => setMontada((m) => [...m, peca])}
          >
            {peca}
          </button>
        ))}
      </div>

      <div className="bl-monte-acoes">
        {montada.length > 0 && (
          <button className="botao-som" onClick={() => setMontada((m) => m.slice(0, -1))}>
            ← tirar a última
          </button>
        )}
        {montada.length > 0 && (
          <button className="botao-som" onClick={() => setMontada([])}>
            recomeçar
          </button>
        )}
        {acertou && (
          <button className="botao-som" onClick={() => falar(bloco.resposta.join(" "))}>
            <span aria-hidden="true">🔊</span> ouvir
          </button>
        )}
      </div>

      {completa && (
        <div className={acertou ? "bl-resposta bl-resposta--boa" : "bl-resposta"}>
          {acertou ? (
            <>
              <b>Isso.</b> {bloco.explica}
            </>
          ) : (
            <>
              <b>Ainda não.</b> A ordem certa é <span lang="en">“{bloco.resposta.join(" ")}”</span>.
              Tente recomeçar e repare onde a sua versão mudou de caminho.
            </>
          )}
        </div>
      )}
    </div>
  );
}
