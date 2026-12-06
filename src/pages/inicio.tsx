import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { Frase, Legenda } from "~/components/frase";
import { PonteDesenhada } from "~/components/ponte";
import { PILARES } from "~/dados/pilares";
import { primeiroNome, useSessao } from "~/auth/sessao";

/** Frases que giram no alto da página, mostrando a cor em ação. */
const VITRINE = [
  { en: "I drink coffee every morning.", pt: "Eu bebo café toda manhã." },
  {
    en: "She didn't go to work because she was sick.",
    pt: "Ela não foi trabalhar porque estava doente.",
  },
  {
    en: "We will travel tomorrow, but I need to pack today.",
    pt: "Nós vamos viajar amanhã, mas eu preciso arrumar as malas hoje.",
  },
  { en: "He has lived here for ten years.", pt: "Ele mora aqui há dez anos." },
];

export function Inicio() {
  const { usuario } = useSessao();
  const nome = primeiroNome(usuario);
  const [atual, setAtual] = useState(0);

  // A vitrine troca sozinha, devagar o bastante para dar tempo de ler.
  useEffect(() => {
    const t = setInterval(() => setAtual((i) => (i + 1) % VITRINE.length), 7000);
    return () => clearInterval(t);
  }, []);

  const prontos = PILARES.filter((p) => p.pronto).length;

  return (
    <main>
      <section className="hero noite">
        <div className="env">
          <p className="kicker hero-kicker">a ponte · unidunedev</p>
          <h1>
            {nome ? `Bom te ver, ${nome}.` : "Inglês visto por dentro."}
            <br />
            <span className="hero-eco">Cada pedaço tem uma cor.</span>
          </h1>
          <p className="hero-texto">
            A cor diz a função, e a função é a mesma em toda frase do inglês — para sempre. Depois
            de duas semanas, o olho acha o verbo antes da cabeça entender a frase.
          </p>

          <div className="hero-frase">
            <Frase
              key={VITRINE[atual].en}
              texto={VITRINE[atual].en}
              traducao={VITRINE[atual].pt}
              noite
              animarEntrada
            />
          </div>

          <div className="hero-bolinhas" role="tablist" aria-label="Trocar a frase de exemplo">
            {VITRINE.map((f, i) => (
              <button
                key={f.en}
                role="tab"
                aria-selected={i === atual}
                aria-label={`Frase ${i + 1}`}
                className={i === atual ? "bolinha bolinha--ativa" : "bolinha"}
                onClick={() => setAtual(i)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="env">
          <p className="kicker">a regra que nunca muda</p>
          <h2>Seis cores, e pronto</h2>
          <p className="secao-texto">
            É o mesmo truque que faz a gente ler código colorido sem pensar. O resto da frase —
            artigos, preposições — fica na cor normal do texto: importa para soar certo, mas não
            muda a estrutura.
          </p>
          <Legenda />
        </div>
      </section>

      <section className="secao secao--destaque">
        <div className="env">
          <p className="kicker">o que faz disso uma ferramenta</p>
          <h2>Qualquer frase, aberta na hora</h2>
          <p className="secao-texto">
            Viu uma frase numa série, num e-mail, numa legenda? Cola aqui. A Ponte pinta, separa, e
            dá a pronúncia de cada palavra com a sílaba forte marcada. Serve para o inglês que
            aparece na sua vida, não só para o que a gente escolheu.
          </p>
          <Link to="/raio-x" className="botao">
            Abrir o raio-X <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="secao">
        <div className="env">
          <p className="kicker">a travessia</p>
          <h2>Os pilares</h2>
          <p className="secao-texto">
            Cada pilar é uma estrutura que sustenta quase tudo que se fala. Não tem ordem
            obrigatória: a calibragem sugere por onde começar, e você decide.
          </p>

          <PonteDesenhada
            total={PILARES.length}
            prontos={prontos}
            nomes={PILARES.map((p) => p.nome)}
          />

          <ul className="grade-pilares">
            {PILARES.map((pilar) => (
              <li key={pilar.id}>
                <Link
                  to="/pilares/$pilar"
                  params={{ pilar: pilar.id }}
                  className={`cartao cartao-pilar${pilar.pronto ? "" : " cartao-pilar--obra"}`}
                >
                  <h3>{pilar.nome}</h3>
                  <p className="cartao-pilar-promessa">{pilar.promessa}</p>
                  <Frase
                    texto={pilar.exemplo}
                    tamanho="pequena"
                    interativa={false}
                    comAudio={false}
                  />
                  {!pilar.pronto && <span className="etiqueta-obra">em construção</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
