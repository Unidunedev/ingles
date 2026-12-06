import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";

import { Frase } from "~/components/frase";
import { SeloDaFerramenta } from "~/components/selo";
import {
  esquecerPalavra,
  juntarComANuvem,
  listarPalavras,
  type PalavraGuardada,
} from "~/dados/guardado";
import { leituraEmPortugues, pronunciar, type Pronuncia } from "~/motor/fonetica";
import { falar } from "~/motor/voz";
import { useSessao } from "~/auth/sessao";

/**
 * Minhas palavras.
 *
 * Cada palavra aparece dentro da frase onde foi encontrada, e não numa lista
 * de palavras soltas. É a diferença entre lembrar de "achieve" e lembrar de
 * onde você viu "achieve" — a segunda gruda, a primeira evapora.
 */

export function MinhasPalavras() {
  const { usuario } = useSessao();
  const [palavras, setPalavras] = useState<PalavraGuardada[]>(() => listarPalavras());
  const [busca, setBusca] = useState("");
  const [sons, setSons] = useState<Map<string, Pronuncia | null>>(new Map());

  // Com conta, junta o que está no navegador com o que está no Supabase.
  useEffect(() => {
    let valendo = true;
    juntarComANuvem().then((lista) => {
      if (valendo) setPalavras(lista);
    });
    return () => {
      valendo = false;
    };
  }, [usuario]);

  useEffect(() => {
    let valendo = true;
    Promise.all(palavras.map(async (p) => [p.termo, await pronunciar(p.termo)] as const)).then(
      (pares) => {
        if (valendo) setSons(new Map(pares));
      },
    );
    return () => {
      valendo = false;
    };
  }, [palavras]);

  const filtradas = useMemo(() => {
    const alvo = busca.trim().toLowerCase();
    if (!alvo) return palavras;
    return palavras.filter((p) => p.termo.includes(alvo) || p.frase.toLowerCase().includes(alvo));
  }, [palavras, busca]);

  return (
    <main className="pagina">
      <div className="env">
        <div className="pagina-topo-ferramenta">
          <SeloDaFerramenta ferramenta="palavras" />
          <div>
            <p className="kicker">ferramenta</p>
            <h1>Minhas palavras</h1>
          </div>
        </div>

        <p className="secao-texto">
          Cada palavra fica dentro da frase onde você encontrou ela. Palavra solta a gente esquece;
          frase a gente repete.
        </p>

        {palavras.length === 0 ? (
          <div className="cartao vazio">
            <h2>Ainda não tem nenhuma</h2>
            <p>
              Para guardar: abra qualquer frase no Raio-X ou na Linha do tempo, toque numa palavra e
              clique em <b>guardar</b>. Ela vem para cá com a frase inteira junto.
            </p>
            <Link to="/raio-x" className="botao">
              Abrir o Raio-X
            </Link>
          </div>
        ) : (
          <>
            <div className="palavras-topo">
              <input
                className="busca"
                type="search"
                value={busca}
                placeholder="procurar palavra ou frase…"
                onChange={(e) => setBusca(e.target.value)}
                aria-label="Procurar nas palavras guardadas"
              />
              <span className="contagem">
                {palavras.length} {palavras.length === 1 ? "palavra" : "palavras"}
              </span>
            </div>

            {!usuario && (
              <p className="dica-conta">
                Estas palavras estão guardadas só neste navegador.{" "}
                <Link to="/entrar">Entre com uma conta</Link> para elas atravessarem para o celular.
              </p>
            )}

            <ul className="lista-palavras">
              {filtradas.map((p) => {
                const som = sons.get(p.termo);
                return (
                  <li key={p.termo} className="cartao palavra-guardada">
                    <div className="palavra-cabeca">
                      <h2 lang="en">{p.termo}</h2>
                      {som && (
                        <>
                          <span className="palavra-leitura">{leituraEmPortugues(som)}</span>
                          <span className="palavra-ipa mono">/{som.ipa}/</span>
                        </>
                      )}
                      <button className="botao-som" onClick={() => falar(p.termo)}>
                        <span aria-hidden="true">🔊</span>
                      </button>
                      <button
                        className="esquecer"
                        onClick={() => setPalavras(esquecerPalavra(p.termo))}
                        aria-label={`Tirar ${p.termo} das minhas palavras`}
                      >
                        tirar
                      </button>
                    </div>
                    <Frase
                      texto={p.frase}
                      traducao={p.frasePt}
                      tamanho="pequena"
                      comAudio={false}
                    />
                  </li>
                );
              })}
            </ul>

            {filtradas.length === 0 && (
              <p className="secao-texto">Nenhuma palavra bate com “{busca}”.</p>
            )}
          </>
        )}
      </div>
    </main>
  );
}
