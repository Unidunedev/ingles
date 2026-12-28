import type { Aula } from "./tipos";

/**
 * O que já acabou.
 *
 * O passado simples tem uma notícia boa e uma ruim. A boa: ele não muda com o
 * dono — I worked, she worked, they worked. A ruim: os verbos mais usados do
 * inglês são justamente os irregulares. A aula trata os dois lados sem
 * esconder nenhum.
 */

export const AULAS_PASSADO: Aula[] = [
  {
    id: "o-ed-que-resolve",
    titulo: "O -ed que resolve quase tudo",
    resumo: "A maioria dos verbos vai para o passado com duas letras no fim.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Para contar o que já aconteceu, a maioria dos verbos só ganha -ed no fim. E aqui vem a melhor notícia do tempo inteiro: a forma é a mesma para todo mundo. Não existe -s do he, não existe conjugação.",
      },
      {
        tipo: "frase",
        en: "I watched a movie yesterday.",
        pt: "Eu assisti a um filme ontem.",
      },
      {
        tipo: "comparar",
        pt: "Eu trabalhei, ela trabalhou, nós trabalhamos.",
        en: "I worked, she worked, we worked.",
        licao:
          "Três formas em português, uma só em inglês. Worked serve para qualquer dono — é o tempo mais democrático da língua.",
      },
      {
        tipo: "tabela",
        titulo: "Os ajustes da escrita",
        colunas: ["Termina em", "Faz assim", "Exemplos"],
        linhas: [
          ["e", "só -d", "lived, liked, danced"],
          ["consoante + y", "-ied", "studied, tried, carried"],
          ["vogal + y", "-ed normal", "played, stayed, enjoyed"],
          ["vogal + consoante, curto", "dobra e -ed", "stopped, planned, dropped"],
        ],
        nota: "São ajustes de escrita. Na fala, o que importa é o som do fim.",
      },
      {
        tipo: "atencao",
        errado: "I work-ed a lot yesterday.",
        certo: "I worked a lot yesterday.",
        porque:
          "O -ed quase nunca vira uma sílaba nova: worked soa “uórkt”, e não “uór-qued”. Depois de som surdo (k, p, s, sh, ch) ele soa como t: worked, stopped, watched. Só vira “id” depois de t ou d: wanted, needed, decided.",
      },
      {
        tipo: "escolha",
        pergunta: "“Ela estudou para a prova.” Como fica?",
        opcoes: [
          "She studyed for the test.",
          "She studied for the test.",
          "She studies for the test.",
        ],
        certa: 1,
        explica:
          "Study termina em consoante + y, então o y vira i antes do -ed: studied. Studies é o presente, de quem estuda sempre.",
      },
    ],
  },
  {
    id: "os-irregulares-que-importam",
    titulo: "Os irregulares que importam",
    resumo: "Não são centenas: são uns trinta, e eles aparecem o tempo todo.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Os verbos que a gente mais usa — ir, ter, fazer, ver, dizer — não aceitam o -ed. Cada um tem a sua forma de passado, e não existe regra que adivinhe. A saída é aprender os poucos que importam e deixar o resto para depois.",
      },
      {
        tipo: "tabela",
        titulo: "Os dez que mais aparecem",
        colunas: ["Em português", "Verbo", "Passado"],
        linhas: [
          ["ir (fui, foi)", "go", "went"],
          ["ter (tive, teve)", "have", "had"],
          ["fazer (fiz, fez)", "do", "did"],
          ["conseguir, receber, ficar", "get", "got"],
          ["fazer, preparar", "make", "made"],
          ["ver (vi, viu)", "see", "saw"],
          ["vir (vim, veio)", "come", "came"],
          ["pegar, levar", "take", "took"],
          ["dizer (disse)", "say", "said"],
          ["saber, conhecer", "know", "knew"],
        ],
        nota: "Dez verbos cobrem uma parte enorme do que se conta no dia a dia. Comece por eles.",
      },
      {
        tipo: "frase",
        en: "We went to the beach and saw a dolphin.",
        pt: "Nós fomos à praia e vimos um golfinho.",
        nota: "Went e saw não parecem em nada com go e see. Por isso não adianta procurar regra: é memória.",
      },
      {
        tipo: "frase",
        en: "She made a cake and took a picture.",
        pt: "Ela fez um bolo e tirou uma foto.",
      },
      {
        tipo: "atencao",
        errado: "I goed to the party.",
        certo: "I went to the party.",
        porque:
          "Criança falante de inglês também erra assim — é o cérebro aplicando a regra do -ed onde ela não vale. Quando a dúvida bater, a Linha do tempo mostra se o verbo é irregular.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Eu tive um dia longo.”",
        pecas: ["a long", "had", "day", "I"],
        resposta: ["I", "had", "a long", "day"],
        explica: "Have no passado é had, para qualquer dono. I had, she had, they had.",
      },
    ],
  },
  {
    id: "was-e-were",
    titulo: "was, were e quando foi",
    resumo: "O to be no passado e as palavras que dizem que já passou.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "O verbo to be, que no presente tem três formas, no passado fica com duas: was para I, he, she e it; were para you, we e they.",
      },
      {
        tipo: "tabela",
        colunas: ["Dono", "Presente", "Passado"],
        linhas: [
          ["I", "am", "was"],
          ["he / she / it", "is", "was"],
          ["you / we / they", "are", "were"],
        ],
      },
      {
        tipo: "frase",
        en: "I was tired, but they were happy.",
        pt: "Eu estava cansada, mas eles estavam felizes.",
      },
      {
        tipo: "texto",
        texto:
          "Junto com o passado quase sempre vem uma palavra dizendo quando: yesterday (ontem), last week (semana passada), two days ago (dois dias atrás), in 2020. Elas aparecem em amarelo, e são a pista mais fácil de que o verbo tem que ir para o passado.",
      },
      {
        tipo: "comparar",
        pt: "Eu morei em São Paulo há cinco anos.",
        en: "I lived in São Paulo five years ago.",
        licao:
          "O nosso “há cinco anos” vira “five years ago”, e o ago vem no fim. Ele fecha a porta: o que aconteceu ficou lá atrás.",
      },
      {
        tipo: "escolha",
        pergunta: "“Nós estávamos em casa ontem.” Qual frase está certa?",
        opcoes: [
          "We was at home yesterday.",
          "We were at home yesterday.",
          "We are at home yesterday.",
        ],
        certa: 1,
        explica: "We pede were. Was é só para I, he, she e it.",
      },
      {
        tipo: "ferramenta",
        qual: "linha-do-tempo",
        convite:
          "Na Linha do tempo, escolha um verbo e olhe a linha “ontem”. Teste com work, go e have: você vê na hora quem ganha -ed e quem muda inteiro.",
      },
    ],
  },
];
