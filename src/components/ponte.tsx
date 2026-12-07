/**
 * A ponte que se constrói — e que acende.
 *
 * No Café de Estudos cada trilha é uma bebida. Aqui a ideia equivalente são as
 * **luzes da ponte**: cada pilar tem uma lanterna apagada, e ela acende na cor
 * daquele curso quando a pessoa termina. A ponte começa escura e vai ganhando
 * luz ponto a ponto, até estar inteira iluminada para a travessia.
 *
 * Isso resolve três coisas de uma vez: dá um objeto colecionável a cada curso
 * (a luz), amarra a cor funcional ao progresso, e transforma a página inicial
 * num mapa do que já foi feito — sem precisar de barra de porcentagem.
 */

import type { CorDoCurso } from "~/dados/cursos";

type Props = {
  /** Quantos pilares a ponte tem ao todo. */
  total: number;
  /** Quantos já estão de pé (os primeiros da lista). */
  prontos: number;
  /** Nome de cada pilar, para quem navega por leitor de tela. */
  nomes?: string[];
  /** A cor de cada pilar — a mesma do curso correspondente. */
  cores?: CorDoCurso[];
  /** Quais pilares estão acesos, por índice. Se faltar, usa os primeiros. */
  acesos?: boolean[];
  /** Desenha a ponte traço a traço quando aparece. */
  animar?: boolean;
};

export function PonteDesenhada({
  total,
  prontos,
  nomes = [],
  cores = [],
  acesos,
  animar = true,
}: Props) {
  const largura = 760;
  const altura = 200;
  const margem = 56;
  const base = 152;
  const alturaDoArco = 106;
  const vao = (largura - margem * 2) / (total + 1);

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
    return {
      x,
      topo: alturaDoCabo(x),
      aceso: acesos ? Boolean(acesos[i]) : i < prontos,
      nome: nomes[i],
      cor: `var(--f-${cores[i] ?? "ponte"})`,
    };
  });

  const quantosAcesos = pilares.filter((p) => p.aceso).length;
  const trechoPronto = total > 0 ? quantosAcesos / total : 0;

  return (
    <svg
      className={`ponte-svg${animar ? " ponte-svg--animando" : ""}`}
      viewBox={`0 0 ${largura} ${altura}`}
      role="img"
      aria-label={
        quantosAcesos === 0
          ? `Uma ponte com ${total} pilares, nenhuma luz acesa ainda.`
          : `Uma ponte com ${total} pilares, ${quantosAcesos} já acesos.`
      }
    >
      <defs>
        {/* O amanhecer é um brilho sem borda: um retângulo com gradiente
            deixaria a borda reta aparecendo no papel. */}
        <radialGradient id="amanhecer" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#f7c178" stopOpacity="0.42" />
          <stop offset="45%" stopColor="#f3d6a8" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#f7efe4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sol" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#f0a949" stopOpacity="0.55" />
          <stop offset="70%" stopColor="#f0a949" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#f0a949" stopOpacity="0" />
        </radialGradient>
      </defs>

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

      <path
        className="ponte-arco"
        d={arco}
        fill="none"
        stroke="#c8ab8c"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Os cabos ficam mais espaçados que as luzes: um cabo por luz, com
          dezoito cursos, viraria uma cerca em vez de uma ponte. */}
      <g stroke="#dbc7ae" strokeWidth="1.6">
        {pilares
          .filter((_, i) => i % 3 === 1)
          .map((p, i) => (
            <line
              key={i}
              className="ponte-cabo"
              x1={p.x}
              y1={base}
              x2={p.x}
              y2={p.topo}
              style={{ animationDelay: `${0.5 + i * 0.1}s` }}
            />
          ))}
      </g>

      {/* Os pilares de verdade, que sustentam a ponte: um por trecho da
          travessia, e não um por curso. */}
      <g>
        {[0.26, 0.5, 0.74].map((t, i) => {
          const x = margem + (largura - margem * 2) * t;
          return (
            <rect
              key={i}
              className="ponte-coluna"
              x={x - 5}
              y={base - 2}
              width="10"
              height={altura - base - 8}
              rx="3"
              fill="#cdbca6"
              style={{ animationDelay: `${0.4 + i * 0.12}s` }}
            />
          );
        })}
      </g>

      {/* O tabuleiro: a parte que já dá para atravessar */}
      <line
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
        x2={margem - 14 + (largura - margem * 2 + 28) * trechoPronto}
        y2={base}
        stroke="#c2572f"
        strokeWidth="6"
        strokeLinecap="round"
        opacity={trechoPronto > 0 ? 1 : 0}
      />

      {/* Os pilares com suas lanternas */}
      {pilares.map((p, i) => (
        <g
          key={i}
          className={`ponte-pilar${p.aceso ? " ponte-pilar--aceso" : ""}`}
          style={{ "--luz": p.cor, animationDelay: `${0.55 + i * 0.04}s` } as React.CSSProperties}
        >
          {/* O halo, que só existe quando a luz está acesa */}
          {p.aceso && <circle className="ponte-halo" cx={p.x} cy={base - 11} r="12" fill={p.cor} />}

          {/* A lanterna, apoiada no tabuleiro */}
          <circle
            className="ponte-luz"
            cx={p.x}
            cy={base - 11}
            r={p.aceso ? 5 : 3.4}
            fill={p.aceso ? p.cor : "#efe3d1"}
            stroke={p.aceso ? p.cor : "#dcccb5"}
            strokeWidth="1.8"
          />

          {p.nome && <title>{p.nome}</title>}
        </g>
      ))}
    </svg>
  );
}
