/**
 * A ponte que se constrói.
 *
 * Não é enfeite: cada pilar é um pilar do inglês, e ele acende quando a usuária
 * termina aquele pedaço. O progresso dela é literalmente a travessia ficando
 * pronta — é o mesmo papel que as xícaras preenchidas fazem no Café.
 */

type Props = {
  /** Quantos pilares a ponte tem ao todo. */
  total: number;
  /** Quantos já estão de pé. */
  prontos: number;
  /** Nome de cada pilar, para quem navega por leitor de tela. */
  nomes?: string[];
  /** Desenha a ponte traço a traço quando aparece. */
  animar?: boolean;
};

export function PonteDesenhada({ total, prontos, nomes = [], animar = true }: Props) {
  const largura = 760;
  const altura = 200;
  const margem = 56;
  const base = 152;
  const alturaDoArco = 106;
  const vao = (largura - margem * 2) / (total + 1);

  // O arco de sustentação: sobe no meio e desce nas pontas.
  const arco = `M ${margem} ${base} Q ${largura / 2} ${base - alturaDoArco} ${largura - margem} ${base}`;

  /**
   * Onde o arco passa, na altura de um x qualquer.
   *
   * Como o ponto de controle está no meio exato, o x anda linear com t, e a
   * curva de Bézier quadrática vira uma parábola simples:
   *   y(t) = base − 2 · alturaDoArco · t · (1 − t)
   * É isso que faz cada cabo parar exatamente no arco, e não atravessá-lo.
   */
  function alturaDoCabo(x: number): number {
    const t = (x - margem) / (largura - margem * 2);
    return base - 2 * alturaDoArco * t * (1 - t);
  }

  const pilares = Array.from({ length: total }, (_, i) => {
    const x = margem + vao * (i + 1);
    return { x, topo: alturaDoCabo(x), pronto: i < prontos, nome: nomes[i] };
  });

  return (
    <svg
      className={`ponte-svg${animar ? " ponte-svg--animando" : ""}`}
      viewBox={`0 0 ${largura} ${altura}`}
      role="img"
      aria-label={
        prontos === 0
          ? `Uma ponte com ${total} pilares, nenhum levantado ainda.`
          : `Uma ponte com ${total} pilares, ${prontos} já levantados.`
      }
    >
      <defs>
        {/* O amanhecer é um brilho sem borda: um retângulo de céu viraria uma
            figura colada no papel, e a ideia é a ponte nascer da página. */}
        <radialGradient id="amanhecer" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#f7c178" stopOpacity="0.42" />
          <stop offset="45%" stopColor="#f3d6a8" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#f7efe4" stopOpacity="0" />
        </radialGradient>
        {/* O sol também desvanece: círculo chapado parece adesivo. */}
        <radialGradient id="sol" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#f0a949" stopOpacity="0.55" />
          <stop offset="70%" stopColor="#f0a949" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#f0a949" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Elipse, não retângulo: um retângulo com gradiente deixa a borda reta
          aparecendo no papel, por mais transparente que seja a ponta. */}
      <ellipse
        cx={largura * 0.68}
        cy={base - 46}
        rx={largura * 0.52}
        ry={altura * 0.62}
        fill="url(#amanhecer)"
      />
      <circle
        className="ponte-sol"
        cx={largura - margem - 52}
        cy={base - 92}
        r="30"
        fill="url(#sol)"
      />

      {/* O rio: três traços soltos, sem moldura */}
      <g stroke="#a9c6de" strokeWidth="1.6" opacity="0.5" strokeLinecap="round">
        <line x1={margem + 20} y1={base + 26} x2={margem + 120} y2={base + 26} />
        <line x1={largura / 2 - 50} y1={base + 38} x2={largura / 2 + 90} y2={base + 38} />
        <line
          x1={largura - margem - 150}
          y1={base + 22}
          x2={largura - margem - 30}
          y2={base + 22}
        />
      </g>

      {/* O arco de sustentação */}
      <path
        className="ponte-arco"
        d={arco}
        fill="none"
        stroke="#c8ab8c"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Os cabos: um por pilar */}
      <g stroke="#dbc7ae" strokeWidth="1.6">
        {pilares.map((p, i) => (
          <line
            key={i}
            className="ponte-cabo"
            x1={p.x}
            y1={base}
            x2={p.x}
            y2={p.topo}
            style={{ animationDelay: `${0.5 + i * 0.09}s` }}
          />
        ))}
      </g>

      {/* O tabuleiro: a parte que já dá para atravessar */}
      <line
        className="ponte-tabuleiro-vazio"
        x1={margem - 14}
        y1={base}
        x2={largura - margem + 14}
        y2={base}
        stroke="#d6c6ae"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <line
        className="ponte-tabuleiro"
        x1={margem - 14}
        y1={base}
        x2={margem - 14 + ((largura - margem * 2 + 28) * prontos) / total}
        y2={base}
        stroke="#c2572f"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Os pilares */}
      {pilares.map((p, i) => (
        <g key={i} className={`ponte-pilar${p.pronto ? " ponte-pilar--pronto" : ""}`}>
          <rect
            x={p.x - 4}
            y={base - 2}
            width="8"
            height={altura - base - 10}
            rx="3"
            fill={p.pronto ? "#8a6a4e" : "#dfd2bf"}
          />
          <circle
            cx={p.x}
            cy={base}
            r={p.pronto ? 7 : 5}
            fill={p.pronto ? "#c2572f" : "#f4ebdd"}
            stroke={p.pronto ? "#a4441f" : "#dfd2bf"}
            strokeWidth="2"
          />
          {p.nome && <title>{p.nome}</title>}
        </g>
      ))}
    </svg>
  );
}
