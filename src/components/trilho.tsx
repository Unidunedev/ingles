import { TEMPOS, type TempoId } from "~/motor/tempos";

/**
 * O trilho do tempo: ontem à esquerda, agora no meio, amanhã à direita.
 *
 * O desenho é o ensino. Os cinco tempos não ficam em fila igual — eles ficam
 * onde estão de verdade na linha do tempo, e é por isso que o present perfect
 * aparece entre o passado e o agora: ele é o passado que ainda encosta no
 * presente, e nenhuma explicação em palavras faz isso entrar tão rápido.
 */

export function TrilhoDoTempo({
  atual,
  aoEscolher,
}: {
  atual: TempoId;
  aoEscolher: (t: TempoId) => void;
}) {
  // De -1..1 para 0..100% ao longo do trilho.
  const posicao = (p: number) => ((p + 1) / 2) * 100;
  const ativo = TEMPOS.find((t) => t.id === atual)!;

  return (
    <div className="trilho">
      <div className="trilho-linha" aria-hidden="true">
        {/* O marcador deslizante: é ele que dá a sensação de arrastar no tempo */}
        <span className="trilho-marcador" style={{ left: `${posicao(ativo.posicao)}%` }} />
      </div>

      <div className="trilho-paradas" role="tablist" aria-label="Escolher o tempo">
        {TEMPOS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === atual}
            className="parada"
            style={{ left: `${posicao(t.posicao)}%` }}
            onClick={() => aoEscolher(t.id)}
          >
            <i aria-hidden="true" />
            <span className="parada-nome">{t.nome}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
