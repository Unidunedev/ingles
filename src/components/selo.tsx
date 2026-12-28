import type { CursoId } from "~/dados/cursos";
import type { FerramentaId } from "~/dados/ferramentas";

/**
 * O selo de cada curso e de cada ferramenta.
 *
 * Mesma ideia das bebidas do Café de Estudos: um desenho simples que dá cara
 * ao assunto e fica na memória. Aqui cada selo tenta desenhar a *ideia* do
 * pilar, não um ícone genérico — o passado é um rastro que ficou para trás, o
 * futuro é uma estrada que se abre, as preposições são literalmente dentro,
 * em cima e no ponto.
 *
 * Tudo em 120×120, formas chapadas, mesma paleta da casa.
 */

const PAPEL = "#f4ead9";
const TRACO = "#8a6a4e";
const FERRUGEM = "#c2572f";
const RIO = "#3f72b8";
const MATO = "#4f8445";
const UVA = "#7a4ca6";
const SOL = "#e3a93f";

export function SeloDoCurso({ curso }: { curso: CursoId }) {
  return (
    <svg className="selo" viewBox="0 0 120 120" role="img" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill={PAPEL} />

      {curso === "quem" && (
        // Uma figura com a seta da ação saindo dela: a frase tem dono.
        <g className="selo-respira">
          <circle cx="44" cy="44" r="13" fill={RIO} />
          <path d="M26 82a18 18 0 0 1 36 0z" fill={RIO} />
          <path
            d="M70 62h22m-8-8 8 8-8 8"
            fill="none"
            stroke={FERRUGEM}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {curso === "to-be" && (
        // Dois caminhos (ser e estar) que viram um só.
        <g className="selo-respira">
          <path
            d="M28 34h18c14 0 14 26 28 26h18"
            fill="none"
            stroke={TRACO}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M28 86h18c14 0 14-26 28-26h18"
            fill="none"
            stroke={TRACO}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="28" cy="34" r="6" fill={RIO} />
          <circle cx="28" cy="86" r="6" fill={MATO} />
          <circle cx="92" cy="60" r="10" fill={FERRUGEM} />
        </g>
      )}

      {curso === "presente" && (
        // O sol de todo dia, com o -s solitário pendurado.
        <g>
          <circle className="selo-gira" cx="56" cy="58" r="20" fill={SOL} />
          <g stroke={SOL} strokeWidth="5" strokeLinecap="round" className="selo-gira">
            <line x1="56" y1="24" x2="56" y2="32" />
            <line x1="56" y1="84" x2="56" y2="92" />
            <line x1="22" y1="58" x2="30" y2="58" />
            <line x1="82" y1="58" x2="90" y2="58" />
          </g>
          <text
            x="86"
            y="96"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="34"
            fontWeight="700"
            fill={FERRUGEM}
          >
            s
          </text>
        </g>
      )}

      {curso === "sons" && (
        // A boca e a onda do som saindo.
        <g>
          <path d="M30 60q16-18 32 0-16 18-32 0z" fill={FERRUGEM} />
          <circle cx="46" cy="60" r="5" fill={PAPEL} />
          <g
            fill="none"
            stroke={TRACO}
            strokeWidth="4.5"
            strokeLinecap="round"
            className="selo-onda"
          >
            <path d="M72 48q8 12 0 24" />
            <path d="M84 40q14 20 0 40" />
          </g>
        </g>
      )}

      {curso === "passado" && (
        // Pegadas que ficaram para trás: as de trás já quase sumiram.
        <g>
          <ellipse
            cx="28"
            cy="52"
            rx="9"
            ry="13"
            fill={TRACO}
            opacity="0.22"
            transform="rotate(-12 28 52)"
          />
          <ellipse
            cx="48"
            cy="70"
            rx="9.5"
            ry="14"
            fill={TRACO}
            opacity="0.42"
            transform="rotate(-12 48 70)"
          />
          <ellipse
            cx="68"
            cy="50"
            rx="10"
            ry="15"
            fill={TRACO}
            opacity="0.68"
            transform="rotate(-12 68 50)"
          />
          <ellipse
            cx="88"
            cy="70"
            rx="10.5"
            ry="16"
            fill={FERRUGEM}
            transform="rotate(-12 88 70)"
          />
        </g>
      )}

      {curso === "futuro" && (
        // A estrada que se abre à frente, sumindo no horizonte.
        <g>
          <path d="M28 98 54 38h12l26 60z" fill={TRACO} opacity="0.3" />
          <g stroke={PAPEL} strokeWidth="6" strokeLinecap="round" className="selo-sobe">
            <line x1="60" y1="90" x2="60" y2="78" />
            <line x1="60" y1="70" x2="60" y2="60" />
            <line x1="60" y1="52" x2="60" y2="46" />
          </g>
          <circle cx="60" cy="30" r="10" fill={SOL} />
        </g>
      )}

      {curso === "negativa" && (
        // A placa de não, com o ajudante segurando.
        <g className="selo-respira">
          <circle cx="60" cy="58" r="26" fill="none" stroke={FERRUGEM} strokeWidth="7" />
          <line
            x1="42"
            y1="40"
            x2="78"
            y2="76"
            stroke={FERRUGEM}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect x="52" y="86" width="16" height="16" rx="3" fill={TRACO} />
        </g>
      )}

      {curso === "pergunta" && (
        // A frase virando de ponta-cabeça.
        <g>
          <rect x="26" y="34" width="26" height="12" rx="4" fill={RIO} />
          <rect x="58" y="34" width="36" height="12" rx="4" fill={FERRUGEM} />
          <path
            d="M84 56a10 10 0 1 0-20 0"
            fill="none"
            stroke={TRACO}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <g className="selo-vira">
            <rect x="26" y="74" width="36" height="12" rx="4" fill={FERRUGEM} />
            <rect x="68" y="74" width="26" height="12" rx="4" fill={RIO} />
          </g>
          <text
            x="52"
            y="66"
            fontFamily="Fraunces, Georgia, serif"
            fontSize="26"
            fontWeight="700"
            fill={TRACO}
          >
            ?
          </text>
        </g>
      )}

      {curso === "acontecendo" && (
        // As ondas do que está em movimento agora.
        <g>
          <g fill="none" stroke={RIO} strokeWidth="5" strokeLinecap="round" className="selo-onda">
            <path d="M24 48q12-12 24 0t24 0 24 0" />
            <path d="M24 64q12-12 24 0t24 0 24 0" />
            <path d="M24 80q12-12 24 0t24 0 24 0" />
          </g>
          <circle cx="60" cy="30" r="8" fill={FERRUGEM} />
        </g>
      )}

      {curso === "ainda-conta" && (
        // A ponte entre o que passou e o agora.
        <g>
          <circle cx="30" cy="80" r="8" fill={TRACO} opacity="0.45" />
          <circle cx="90" cy="80" r="9" fill={FERRUGEM} />
          <path
            d="M30 80q30-44 60 0"
            fill="none"
            stroke={TRACO}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <g stroke={TRACO} strokeWidth="3" opacity="0.4">
            <line x1="48" y1="80" x2="48" y2="62" />
            <line x1="60" y1="80" x2="60" y2="56" />
            <line x1="72" y1="80" x2="72" y2="62" />
          </g>
        </g>
      )}

      {curso === "conectores" && (
        // Dois elos de corrente: a cola entre ideias.
        <g className="selo-respira">
          <rect
            x="22"
            y="48"
            width="42"
            height="26"
            rx="13"
            fill="none"
            stroke={UVA}
            strokeWidth="6"
          />
          <rect
            x="56"
            y="48"
            width="42"
            height="26"
            rx="13"
            fill="none"
            stroke={UVA}
            strokeWidth="6"
          />
        </g>
      )}

      {curso === "lugar-e-tempo" && (
        // Dentro (in), em cima (on), no ponto (at).
        <g>
          <rect
            x="18"
            y="52"
            width="30"
            height="30"
            rx="5"
            fill="none"
            stroke={TRACO}
            strokeWidth="4.5"
          />
          <circle cx="33" cy="67" r="6" fill={RIO} />
          <line
            x1="54"
            y1="76"
            x2="84"
            y2="76"
            stroke={TRACO}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="69" cy="68" r="6" fill={MATO} />
          <circle cx="94" cy="40" r="6" fill={FERRUGEM} />
          <circle
            cx="94"
            cy="40"
            r="12"
            fill="none"
            stroke={FERRUGEM}
            strokeWidth="3"
            opacity="0.4"
          />
        </g>
      )}

      {curso === "pronomes" && (
        // Três versões da mesma pessoa: quem faz, quem recebe e o que é dela.
        <g className="selo-respira">
          <circle cx="32" cy="48" r="10" fill={RIO} />
          <path d="M18 76a14 14 0 0 1 28 0z" fill={RIO} />
          <circle cx="60" cy="48" r="10" fill={MATO} />
          <path d="M46 76a14 14 0 0 1 28 0z" fill={MATO} />
          <circle cx="88" cy="48" r="10" fill={TRACO} opacity="0.55" />
          <path d="M74 76a14 14 0 0 1 28 0z" fill={TRACO} opacity="0.55" />
          <rect x="80" y="82" width="16" height="12" rx="3" fill={SOL} />
        </g>
      )}

      {curso === "artigos" && (
        // Uma caixa nova (a) e a mesma caixa já conhecida, apontada (the).
        <g>
          <rect x="22" y="50" width="30" height="30" rx="4" fill={TRACO} opacity="0.35" />
          <rect x="66" y="50" width="30" height="30" rx="4" fill={MATO} />
          <path
            d="M81 28v14m-6-6 6 6 6-6"
            fill="none"
            stroke={FERRUGEM}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="selo-respira"
          />
        </g>
      )}

      {curso === "there-e" && (
        // Uma janela com três gatinhos: ninguém é dono, eles só estão lá.
        <g>
          <rect
            x="24"
            y="30"
            width="72"
            height="56"
            rx="6"
            fill="none"
            stroke={TRACO}
            strokeWidth="4.5"
          />
          <line x1="24" y1="72" x2="96" y2="72" stroke={TRACO} strokeWidth="3" opacity="0.5" />
          <g className="selo-respira">
            {[40, 60, 80].map((x) => (
              <g key={x}>
                <circle cx={x} cy="62" r="7" fill={RIO} />
                <path d={`M${x - 6} 58l2-7 4 5zM${x + 6} 58l-2-7-4 5z`} fill={RIO} />
              </g>
            ))}
          </g>
        </g>
      )}

      {curso === "modais" && (
        // Uma chave (poder), um dedo apontando (dever) e uma nuvem (talvez).
        <g>
          <circle cx="34" cy="50" r="9" fill="none" stroke={FERRUGEM} strokeWidth="5" />
          <path
            d="M34 59v24m0-8h8m-8-8h6"
            fill="none"
            stroke={FERRUGEM}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M58 82V48m0 0 8 8m-8-8-8 8"
            fill="none"
            stroke={TRACO}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className="selo-respira">
            <circle cx="82" cy="66" r="8" fill={SOL} opacity="0.75" />
            <circle cx="92" cy="60" r="9" fill={SOL} opacity="0.75" />
            <circle cx="96" cy="70" r="7" fill={SOL} opacity="0.75" />
          </g>
        </g>
      )}

      {curso === "comparar" && (
        // Três barras subindo: maior, e a campeã com a estrela.
        <g>
          <rect x="26" y="66" width="18" height="24" rx="3" fill={MATO} opacity="0.45" />
          <rect x="51" y="52" width="18" height="38" rx="3" fill={MATO} opacity="0.7" />
          <rect x="76" y="36" width="18" height="54" rx="3" fill={MATO} />
          <path
            d="m85 18 3.5 7 7.5 1-5.5 5 1.4 7.5L85 35l-6.9 3.5 1.4-7.5-5.5-5 7.5-1z"
            fill={SOL}
            className="selo-respira"
          />
        </g>
      )}

      {curso === "phrasal" && (
        // Um verbo e a palavrinha que encaixa nele e muda tudo.
        <g>
          <rect x="22" y="50" width="44" height="22" rx="6" fill={FERRUGEM} />
          <g className="selo-respira">
            <path d="M70 50h22a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H70z" fill={SOL} />
          </g>
          <path d="M66 56v10" stroke={PAPEL} strokeWidth="3" strokeLinecap="round" />
          <path
            d="M84 44V30m-6 6 6-6 6 6"
            fill="none"
            stroke={TRACO}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}

export function SeloDaFerramenta({ ferramenta }: { ferramenta: FerramentaId }) {
  return (
    <svg className="selo selo--ferramenta" viewBox="0 0 120 120" role="img" aria-hidden="true">
      {ferramenta === "raio-x" && (
        // A lente passando sobre a frase colorida.
        <g>
          <g>
            <rect x="16" y="46" width="22" height="11" rx="3" fill={RIO} />
            <rect x="42" y="46" width="30" height="11" rx="3" fill={FERRUGEM} />
            <rect x="76" y="46" width="26" height="11" rx="3" fill={MATO} />
            <rect x="16" y="64" width="34" height="11" rx="3" fill={UVA} />
            <rect x="54" y="64" width="26" height="11" rx="3" fill={SOL} />
          </g>
          <g className="selo-lupa">
            <circle
              cx="74"
              cy="62"
              r="24"
              fill="rgba(255,255,255,0.45)"
              stroke={TRACO}
              strokeWidth="5"
            />
            <line
              x1="92"
              y1="80"
              x2="106"
              y2="94"
              stroke={TRACO}
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
        </g>
      )}

      {ferramenta === "linha-do-tempo" && (
        // O trilho com o marcador deslizando.
        <g>
          <line
            x1="16"
            y1="60"
            x2="104"
            y2="60"
            stroke={TRACO}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.4"
          />
          <circle cx="24" cy="60" r="6" fill={TRACO} opacity="0.4" />
          <circle cx="96" cy="60" r="6" fill={TRACO} opacity="0.4" />
          <circle className="selo-desliza" cx="60" cy="60" r="12" fill={FERRUGEM} />
          <text
            x="14"
            y="88"
            fontFamily="DM Sans, sans-serif"
            fontSize="13"
            fill={TRACO}
            opacity="0.65"
          >
            ontem
          </text>
          <text
            x="66"
            y="88"
            fontFamily="DM Sans, sans-serif"
            fontSize="13"
            fill={TRACO}
            opacity="0.65"
          >
            amanhã
          </text>
        </g>
      )}

      {ferramenta === "palavras" && (
        // As fichas empilhadas do que foi guardado.
        <g className="selo-respira">
          <rect
            x="24"
            y="36"
            width="64"
            height="30"
            rx="6"
            fill="#fff"
            stroke={TRACO}
            strokeWidth="3"
            opacity="0.5"
            transform="rotate(-6 56 51)"
          />
          <rect
            x="30"
            y="50"
            width="64"
            height="32"
            rx="6"
            fill="#fffaf2"
            stroke={TRACO}
            strokeWidth="3.5"
          />
          <line
            x1="40"
            y1="62"
            x2="74"
            y2="62"
            stroke={FERRUGEM}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <line
            x1="40"
            y1="72"
            x2="60"
            y2="72"
            stroke={TRACO}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.4"
          />
        </g>
      )}

      {ferramenta === "caderno" && (
        // O caderno aberto com o lápis.
        <g>
          <path d="M24 34h30v56H24z" fill="#fffaf2" stroke={TRACO} strokeWidth="3.5" />
          <path d="M58 34h30v56H58z" fill="#fffaf2" stroke={TRACO} strokeWidth="3.5" />
          <line x1="56" y1="32" x2="56" y2="92" stroke={TRACO} strokeWidth="3.5" />
          <g stroke={TRACO} strokeWidth="3" strokeLinecap="round" opacity="0.32">
            <line x1="31" y1="48" x2="47" y2="48" />
            <line x1="31" y1="58" x2="47" y2="58" />
            <line x1="65" y1="48" x2="81" y2="48" />
          </g>
          <line
            x1="65"
            y1="60"
            x2="81"
            y2="60"
            stroke={FERRUGEM}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <g className="selo-escreve">
            <rect
              x="80"
              y="62"
              width="7"
              height="26"
              rx="2"
              fill={SOL}
              transform="rotate(32 83 75)"
            />
          </g>
        </g>
      )}
    </svg>
  );
}
