import { useEffect, useMemo, useRef, useState } from "react";

import { analisar, type Peca } from "~/motor/analise";
import { FUNCOES, type Funcao } from "~/motor/funcoes";
import { pronunciar, type Pronuncia } from "~/motor/fonetica";
import { falar } from "~/motor/voz";
import { CartaoDaPalavra } from "./palavra";

/**
 * A frase colorida: o componente que aparece em toda tela da Ponte.
 *
 * Recebe o inglês cru, pinta cada pedaço pela função e, no toque, abre o
 * cartão da palavra com pronúncia e explicação. Tudo o mais no site é
 * acompanhamento disso aqui.
 */

type Props = {
  /** A frase em inglês. */
  texto: string;
  /** A tradução, mostrada abaixo quando existe. */
  traducao?: string;
  tamanho?: "grande" | "media" | "pequena";
  /** Sobre fundo escuro, as cores trocam para as versões claras. */
  noite?: boolean;
  /** Toca as peças entrando em cascata quando a frase aparece. */
  animarEntrada?: boolean;
  /** Peças (pelo texto) que acabaram de mudar e devem acender. */
  acender?: string[];
  /** Sem isso, a frase vira enfeite: não abre cartão nem fala. */
  interativa?: boolean;
  /** Botão de ouvir a frase inteira. */
  comAudio?: boolean;
};

export function Frase({
  texto,
  traducao,
  tamanho = "grande",
  noite = false,
  animarEntrada = false,
  acender = [],
  interativa = true,
  comAudio = true,
}: Props) {
  const pecas = useMemo(() => analisar(texto), [texto]);
  const [aberta, setAberta] = useState<number | null>(null);
  const [pronuncias, setPronuncias] = useState<Map<string, Pronuncia | null>>(new Map());
  const container = useRef<HTMLDivElement>(null);

  // Troca de frase fecha o cartão que estava aberto. Feito durante o render,
  // e não num efeito, para a tela nunca piscar o cartão da frase anterior.
  const [fraseAnterior, setFraseAnterior] = useState(texto);
  if (texto !== fraseAnterior) {
    setFraseAnterior(texto);
    setAberta(null);
  }

  /**
   * A pronúncia chega só quando a pessoa toca na palavra — e não para a frase
   * inteira assim que ela aparece na tela.
   *
   * O dicionário vem em arquivos por letra inicial, e cada um pesa entre 13 KB
   * e 400 KB. Uma frase curta como "I drink coffee every morning" toca em
   * cinco letras diferentes: era mais de 1 MB baixado só para a página inicial
   * existir, antes de alguém clicar em qualquer coisa. No 4G isso é a
   * diferença entre abrir e desistir.
   *
   * Cada arquivo fica em memória depois da primeira vez, então a segunda
   * palavra da mesma letra é instantânea.
   */
  const [buscando, setBuscando] = useState<string | null>(null);

  async function garantirPronuncia(chave: string) {
    if (!chave || pronuncias.has(chave)) return;
    setBuscando(chave);
    const som = await pronunciar(chave);
    setPronuncias((atual) => new Map(atual).set(chave, som));
    setBuscando((atual) => (atual === chave ? null : atual));
  }

  // Clique fora fecha o cartão.
  useEffect(() => {
    if (aberta === null) return;
    function aoClicar(e: MouseEvent) {
      if (!container.current?.contains(e.target as Node)) setAberta(null);
    }
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") setAberta(null);
    }
    document.addEventListener("mousedown", aoClicar);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("mousedown", aoClicar);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [aberta]);

  function tocar(peca: Peca, i: number) {
    if (!interativa || peca.pontuacao) return;
    setAberta((atual) => (atual === i ? null : i));
    falar(peca.chave);
    void garantirPronuncia(peca.chave);
  }

  const classeTamanho =
    tamanho === "grande" ? "" : tamanho === "media" ? " frase--media" : " frase--pequena";

  return (
    <div className={`frase-bloco${noite ? " noite" : ""}`} ref={container}>
      <p
        className={`frase${classeTamanho}${animarEntrada ? " frase--entrando" : ""}`}
        lang="en"
        key={texto}
      >
        {pecas.map((peca, i) => {
          const mudou = acender.some((a) => a.toLowerCase() === peca.texto.toLowerCase());
          return (
            <button
              key={`${peca.texto}-${i}`}
              className={[
                "peca",
                peca.pontuacao ? "peca--pontuacao" : "",
                peca.nucleo ? "peca--nucleo" : "",
                mudou ? "peca--mudou" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              style={{ "--i": i } as React.CSSProperties}
              data-funcao={peca.pontuacao ? undefined : peca.funcao}
              onClick={() => tocar(peca, i)}
              disabled={!interativa || peca.pontuacao}
              aria-expanded={interativa && !peca.pontuacao ? aberta === i : undefined}
              aria-label={
                peca.pontuacao ? undefined : `${peca.texto}, ${FUNCOES[peca.funcao].nome}`
              }
            >
              {peca.texto}
            </button>
          );
        })}
      </p>

      {aberta !== null && pecas[aberta] && (
        <CartaoDaPalavra
          peca={pecas[aberta]}
          pronuncia={pronuncias.get(pecas[aberta].chave) ?? null}
          buscando={buscando === pecas[aberta].chave}
          frase={texto}
          frasePt={traducao}
          aoFechar={() => setAberta(null)}
        />
      )}

      {(traducao || comAudio) && (
        <div className="frase-pe">
          {traducao && <p className="frase-traducao">{traducao}</p>}
          {comAudio && (
            <div className="frase-audio">
              <button className="botao-som" onClick={() => falar(texto)} title="Ouvir a frase">
                <span aria-hidden="true">🔊</span> ouvir
              </button>
              <button
                className="botao-som"
                onClick={() => falar(texto, "devagar")}
                title="Ouvir devagar"
              >
                <span aria-hidden="true">🐢</span> devagar
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** A legenda das cores, para quem está vendo isso pela primeira vez. */
export function Legenda({ funcoes }: { funcoes?: Funcao[] }) {
  const lista = funcoes ?? (["quem", "acao", "oque", "cola", "quando", "resto"] as Funcao[]);
  return (
    <ul className="legenda">
      {lista.map((f) => (
        <li key={f} data-funcao={f} style={{ "--cor": `var(--f-${f})` } as React.CSSProperties}>
          <i aria-hidden="true" />
          {FUNCOES[f].nome}
        </li>
      ))}
    </ul>
  );
}
