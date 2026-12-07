import type { Aula } from "./tipos";

/**
 * Eu, me, meu.
 *
 * Três famílias parecidíssimas que o português embaralha de outro jeito. A
 * chave que a gente usa aqui é a posição na frase — e ela casa perfeitamente
 * com as cores, porque posição é exatamente o que a cor mostra.
 */

export const AULAS_PRONOMES: Aula[] = [
  {
    id: "tres-familias",
    titulo: "Três famílias, uma regra",
    resumo: "A posição na frase decide qual palavra entra.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "I, me e my parecem a mesma coisa e não são. A boa notícia é que você não precisa decorar nomes de gramática para acertar: a posição na frase entrega tudo.",
      },
      {
        tipo: "tabela",
        titulo: "A mesma pessoa, três lugares",
        colunas: ["Antes do verbo", "Depois do verbo", "Colado num substantivo"],
        linhas: [
          ["I", "me", "my"],
          ["you", "you", "your"],
          ["he", "him", "his"],
          ["she", "her", "her"],
          ["it", "it", "its"],
          ["we", "us", "our"],
          ["they", "them", "their"],
        ],
        nota: "Antes do verbo é quem faz (azul). Depois do verbo é quem recebe (verde). Colado num substantivo é posse, e aí fica na cor normal do texto.",
      },
      {
        tipo: "frase",
        en: "She gave me her book.",
        pt: "Ela me deu o livro dela.",
        nota: "Três cores numa frase só: she faz, me recebe, e her está colado em book dizendo de quem é.",
      },
      {
        tipo: "comparar",
        pt: "Ela me ligou.",
        en: "She called me.",
        licao:
          "Em português o “me” vem antes do verbo; em inglês ele vem sempre depois. Essa troca de lugar é a origem de metade dos erros com pronome.",
      },
      {
        tipo: "atencao",
        errado: "Me called her.",
        certo: "I called her.",
        porque:
          "Quem faz a ação fica antes do verbo, e nessa posição a palavra é I — sempre. Me nunca começa uma frase como dono da ação, por mais natural que soe para a gente.",
      },
      {
        tipo: "escolha",
        pergunta: "Complete: “___ helped ___ with the homework.”  (Ela ajudou ele.)",
        opcoes: ["Her … he", "She … him", "She … he"],
        certa: 1,
        explica:
          "Antes do verbo entra a forma de quem faz (She). Depois do verbo entra a de quem recebe (him). Se você acertou olhando a posição e não a tradução, a regra já pegou.",
      },
    ],
  },
  {
    id: "quem-recebe",
    titulo: "Quem recebe a ação",
    resumo: "me, him, her, us, them — e por que eles vêm sempre depois.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Essa família aparece depois do verbo e depois de preposições (to, for, with). Em português a gente espalha esses pronomes pela frase; em inglês o lugar é fixo.",
      },
      {
        tipo: "frase",
        en: "I saw them at the party.",
        pt: "Eu vi eles na festa.",
      },
      {
        tipo: "frase",
        en: "Can you help us?",
        pt: "Você pode nos ajudar?",
        nota: "Depois do verbo, de novo. Mesmo numa pergunta, a posição não muda.",
      },
      {
        tipo: "comparar",
        pt: "Me liga amanhã.",
        en: "Call me tomorrow.",
        licao:
          "O português começa pelo pronome; o inglês começa pela ação. Trocar isso é o que faz uma frase simples soar estrangeira.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Eu dei o livro para ela.”",
        pecas: ["her", "the book", "gave", "I", "to"],
        resposta: ["I", "gave", "the book", "to", "her"],
        explica:
          "Depois de to entra a forma de quem recebe: her, não she. Preposição puxa essa família do mesmo jeito que o verbo.",
      },
    ],
  },
  {
    id: "de-quem-e",
    titulo: "De quem é",
    resumo: "my, your, his, her — a posse que vem antes da coisa.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Para dizer de quem é alguma coisa, o inglês põe a palavra de posse na frente do objeto. E aqui tem uma diferença grande com o português: não existe artigo junto.",
      },
      {
        tipo: "comparar",
        pt: "O meu carro é velho.",
        en: "My car is old.",
        licao: "Sumiu o “o”. Em inglês, my já faz o trabalho do artigo — “the my car” não existe.",
      },
      {
        tipo: "texto",
        texto:
          "A outra diferença é mais traiçoeira: em inglês a palavra concorda com o DONO, não com a coisa. Em português dizemos “o livro dela” e “os livros dela”; lá é her book e her books — a palavra não muda.",
      },
      {
        tipo: "tabela",
        colunas: ["Dono", "Palavra", "Exemplo"],
        linhas: [
          ["eu", "my", "my house"],
          ["você", "your", "your name"],
          ["ele", "his", "his car"],
          ["ela", "her", "her books"],
          ["nós", "our", "our team"],
          ["eles", "their", "their house"],
        ],
      },
      {
        tipo: "atencao",
        errado: "She lost hers keys.",
        certo: "She lost her keys.",
        porque:
          "A palavra de posse nunca ganha -s para concordar com o plural. São as chaves dela: her keys, e pronto.",
      },
      {
        tipo: "escolha",
        pergunta: "“O nome dele é Pedro.” Como fica?",
        opcoes: ["He name is Pedro.", "His name is Pedro.", "Him name is Pedro."],
        certa: 1,
        explica:
          "Colado num substantivo (name), entra a forma de posse: his. He é para antes do verbo, him para depois.",
      },
    ],
  },
  {
    id: "mine-e-yours",
    titulo: "O meu, sem dizer o quê",
    resumo: "mine, yours, hers — quando a coisa já foi dita.",
    blocos: [
      {
        tipo: "texto",
        texto:
          "Quando já está claro do que a gente está falando, o inglês tem uma forma que fecha a frase sozinha — do jeito que a gente diz “esse é o meu” sem repetir “carro”.",
      },
      {
        tipo: "frase",
        en: "This book is mine.",
        pt: "Este livro é meu.",
        nota: "Repare que não vem nada depois de mine. Se viesse, seria my: this is my book.",
      },
      {
        tipo: "tabela",
        colunas: ["Com a coisa", "Sem a coisa"],
        linhas: [
          ["my car", "mine"],
          ["your car", "yours"],
          ["his car", "his"],
          ["her car", "hers"],
          ["our car", "ours"],
          ["their car", "theirs"],
        ],
        nota: "His é igual nos dois lados — é a única que não muda, e por isso costuma ser a mais fácil.",
      },
      {
        tipo: "atencao",
        errado: "That's my's.",
        certo: "That's mine.",
        porque:
          "Nenhuma dessas palavras leva apóstrofo. Yours, hers, ours e theirs se escrevem com -s puro, e o apóstrofo ali é erro até entre quem fala inglês a vida inteira.",
      },
      {
        tipo: "monte",
        pergunta: "Monte: “Aquela mesa é nossa.”",
        pecas: ["is", "That", "ours", "table"],
        resposta: ["That", "table", "is", "ours"],
        explica:
          "A coisa (table) já apareceu na frase, então o fim usa ours, não our. Se fosse “aquela é a nossa mesa”, seria that is our table.",
      },
      {
        tipo: "ferramenta",
        qual: "palavras",
        convite:
          "Guarde as frases desta aula em Minhas palavras. Pronome é coisa que gruda por repetição, não por entendimento — e a repetição espaçada é justamente o que a ferramenta faz.",
      },
    ],
  },
];
