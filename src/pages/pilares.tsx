import { Link } from "@tanstack/react-router";

import { Frase } from "~/components/frase";
import { PonteDesenhada } from "~/components/ponte";
import { PILARES, type Pilar } from "~/dados/pilares";

export function ListaDePilares() {
  const prontos = PILARES.filter((p) => p.pronto).length;

  return (
    <main className="pagina">
      <div className="env">
        <p className="kicker">a travessia</p>
        <h1>Os pilares</h1>
        <p className="secao-texto">
          Doze estruturas que sustentam quase tudo que se fala em inglês. Cada uma vem com a razão
          de ela travar quem fala português — porque saber onde dói é metade do caminho.
        </p>

        <PonteDesenhada
          total={PILARES.length}
          prontos={prontos}
          nomes={PILARES.map((p) => p.nome)}
        />

        <ul className="lista-pilares">
          {PILARES.map((pilar, i) => (
            <li key={pilar.id}>
              <Link
                to="/pilares/$pilar"
                params={{ pilar: pilar.id }}
                className={`cartao pilar-linha${pilar.pronto ? "" : " pilar-linha--obra"}`}
              >
                <span className="pilar-numero mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="pilar-corpo">
                  <h2>{pilar.nome}</h2>
                  <p>{pilar.promessa}</p>
                  <Frase
                    texto={pilar.exemplo}
                    tamanho="pequena"
                    interativa={false}
                    comAudio={false}
                  />
                </span>
                {!pilar.pronto && <span className="etiqueta-obra">em construção</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

export function PaginaPilar({ pilar }: { pilar: Pilar | undefined }) {
  if (!pilar) {
    return (
      <main className="pagina">
        <div className="env">
          <h1>Esse pilar não existe</h1>
          <p className="secao-texto">Talvez o endereço tenha vindo torto.</p>
          <Link to="/pilares" className="botao">
            Ver todos os pilares
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pagina">
      <div className="env">
        <Link to="/pilares" className="voltar">
          ← todos os pilares
        </Link>
        <p className="kicker">pilar</p>
        <h1>{pilar.nome}</h1>
        <p className="secao-texto">{pilar.promessa}</p>

        <div className="cartao pilar-exemplo">
          <Frase texto={pilar.exemplo} traducao={pilar.exemploPt} animarEntrada />
        </div>

        <div className="cartao pilar-trava">
          <p className="kicker">por que isso trava a gente</p>
          <p>{pilar.porQueTrava}</p>
        </div>

        {!pilar.pronto && (
          <div className="cartao pilar-obra">
            <h2>Este pilar ainda está sendo erguido</h2>
            <p>
              O conteúdo completo — explicação, treino e os cartões que voltam depois — chega nas
              próximas etapas. Enquanto isso, a frase acima já é sua: toque em qualquer palavra para
              ver a função, a pronúncia e os sons que o português não tem.
            </p>
            <Link to="/raio-x" className="botao">
              Abrir o raio-X
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
