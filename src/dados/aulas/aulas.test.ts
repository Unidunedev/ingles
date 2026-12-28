import { describe, expect, it } from "vitest";
import { analisar } from "~/motor/analise";
import { CURSOS } from "../cursos";
import { aulasDoCurso } from "./index";
import { ehTreino, type Bloco } from "./tipos";

/** As frases em inglês de um bloco que a tela pinta com as cores. */
function frasesPintadas(bloco: Bloco): string[] {
  if (bloco.tipo === "frase" || bloco.tipo === "comparar") return [bloco.en];
  return [];
}

describe("conteúdo dos cursos", () => {
  it("todo curso pronto tem as aulas que promete, e só os prontos têm aulas", () => {
    for (const curso of CURSOS) {
      const aulas = aulasDoCurso(curso.id);
      if (curso.pronto) expect(aulas, curso.id).toHaveLength(curso.aulas);
      else expect(aulas, curso.id).toHaveLength(0);
    }
  });

  it("os ids das aulas não se repetem dentro do curso", () => {
    for (const curso of CURSOS) {
      const ids = aulasDoCurso(curso.id).map((a) => a.id);
      expect(new Set(ids).size, curso.id).toBe(ids.length);
    }
  });

  it("toda aula explica e mostra uma frase, e todo curso treina", () => {
    for (const curso of CURSOS) {
      const aulas = aulasDoCurso(curso.id);
      for (const aula of aulas) {
        const tipos = aula.blocos.map((b) => b.tipo);
        const nome = `${curso.id}/${aula.id}`;
        expect(tipos, nome).toContain("texto");
        expect(
          tipos.some((t) => t === "frase" || t === "comparar"),
          nome,
        ).toBe(true);
      }
      if (aulas.length)
        expect(aulas.flatMap((a) => a.blocos).filter(ehTreino).length, curso.id).toBeGreaterThan(0);
    }
  });

  it("todo curso termina convidando para uma ferramenta", () => {
    for (const curso of CURSOS) {
      const aulas = aulasDoCurso(curso.id);
      if (!aulas.length) continue;
      const ultima = aulas[aulas.length - 1];
      expect(
        ultima.blocos.some((b) => b.tipo === "ferramenta"),
        curso.id,
      ).toBe(true);
    }
  });

  it("os treinos têm resposta possível", () => {
    for (const curso of CURSOS) {
      for (const aula of aulasDoCurso(curso.id)) {
        for (const bloco of aula.blocos) {
          const nome = `${curso.id}/${aula.id}`;
          if (bloco.tipo === "escolha") {
            expect(bloco.opcoes.length, nome).toBeGreaterThanOrEqual(2);
            expect(new Set(bloco.opcoes).size, nome).toBe(bloco.opcoes.length);
            expect(bloco.certa, nome).toBeGreaterThanOrEqual(0);
            expect(bloco.certa, nome).toBeLessThan(bloco.opcoes.length);
          }
          if (bloco.tipo === "monte") {
            expect([...bloco.pecas].sort(), nome).toEqual([...bloco.resposta].sort());
            expect(bloco.pecas, nome).not.toEqual(bloco.resposta);
          }
          if (bloco.tipo === "tabela") {
            for (const linha of bloco.linhas)
              expect(linha, nome).toHaveLength(bloco.colunas.length);
          }
        }
      }
    }
  });

  it("toda frase pintada tem pelo menos uma ação em laranja", () => {
    for (const curso of CURSOS) {
      for (const aula of aulasDoCurso(curso.id)) {
        for (const frase of aula.blocos.flatMap(frasesPintadas)) {
          const acoes = analisar(frase).filter((p) => p.funcao === "acao");
          expect(acoes.length, `${curso.id}/${aula.id}: ${frase}`).toBeGreaterThan(0);
        }
      }
    }
  });
});
