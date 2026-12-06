/**
 * Gera os arquivos de pronúncia que o site carrega.
 *
 * Fonte: CMU Pronouncing Dictionary (Carnegie Mellon University), licença BSD.
 * O uso é livre, inclusive comercial; eles pedem apenas que a origem seja citada
 * — e ela está citada no README, no rodapé do site e aqui.
 *
 * Entrada:  o pacote npm cmu-pronouncing-dictionary (o dicionário em JSON)
 * Saída:    public/dados/fonetica/<letra>.json  → { "water": "W AO1 T ER0", ... }
 *
 * Rodar:    npm run gerar:fonetica
 *
 * Os arquivos gerados ficam no repositório de propósito: assim quem clona o
 * projeto roda sem precisar instalar o dicionário inteiro, e o site não depende
 * de nenhuma API externa para falar.
 */

import { mkdir, writeFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const { dictionary } = await import("cmu-pronouncing-dictionary");

const RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DESTINO = path.join(RAIZ, "public", "dados", "fonetica");

// O CMUdict traz pronúncias alternativas como "water(2)". Ficamos com a primeira,
// que é a mais comum: mostrar duas opções só confunde quem está começando.
const ALTERNATIVA = /\(\d+\)$/;

// Palavras com caractere estranho (abreviações, pontuação solta) não interessam.
const VALIDA = /^[a-z][a-z'.-]*$/;

function arquivoDe(palavra) {
  const letra = palavra[0];
  return letra >= "a" && letra <= "z" ? letra : "outros";
}

const grupos = new Map();
let total = 0;
let ignoradas = 0;

for (const [palavra, arpabet] of Object.entries(dictionary)) {
  if (ALTERNATIVA.test(palavra)) continue;
  const limpa = palavra.toLowerCase();
  if (!VALIDA.test(limpa)) {
    ignoradas++;
    continue;
  }
  const nome = arquivoDe(limpa);
  if (!grupos.has(nome)) grupos.set(nome, {});
  grupos.get(nome)[limpa] = arpabet;
  total++;
}

await rm(DESTINO, { recursive: true, force: true });
await mkdir(DESTINO, { recursive: true });

const resumo = [];
for (const [nome, palavras] of [...grupos].sort(([a], [b]) => a.localeCompare(b))) {
  const ordenadas = Object.fromEntries(
    Object.entries(palavras).sort(([a], [b]) => a.localeCompare(b)),
  );
  const json = JSON.stringify(ordenadas);
  await writeFile(path.join(DESTINO, `${nome}.json`), json);
  resumo.push({
    letra: nome,
    palavras: Object.keys(palavras).length,
    kb: Math.round(json.length / 1024),
  });
}

await writeFile(
  path.join(DESTINO, "sobre.json"),
  JSON.stringify(
    {
      fonte: "CMU Pronouncing Dictionary (CMUdict)",
      autor: "Speech Group, School of Computer Science, Carnegie Mellon University",
      licenca: "BSD — uso livre, inclusive comercial, citando a origem",
      endereco: "https://github.com/cmusphinx/cmudict",
      palavras: total,
      gerado_em: new Date().toISOString().slice(0, 10),
    },
    null,
    2,
  ),
);

console.table(resumo);
console.log(`\n${total} palavras em ${grupos.size} arquivos (${ignoradas} ignoradas).`);
console.log(`Destino: ${path.relative(RAIZ, DESTINO)}`);
