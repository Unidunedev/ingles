# A Ponte

> Uma ferramenta visual para aprender inglês. Da [Unidunedev](https://onboarding.unidunedev.workers.dev), irmã do [Café de Estudos](https://estudos.unidunedev.workers.dev).

A Ponte mostra o inglês **por dentro**: cada pedaço da frase ganha uma cor pela função que exerce, e a cor nunca muda de significado. É o mesmo truque que faz a gente ler código colorido sem pensar — só que aplicado a frases.

Você está de um lado (português) e quer chegar do outro (inglês). A travessia se apoia em **pilares**: o dono da ação, os tempos, as negativas, as perguntas, os conectores. Cada pilar erguido é mais um trecho de ponte pronto.

**No ar em:** `ingles.unidunedev.workers.dev`

---

## Índice

- [A ideia](#a-ideia)
- [As seis cores](#as-seis-cores)
- [As ferramentas e os mini cursos](#as-ferramentas-e-os-mini-cursos)
- [O que tem pronto](#o-que-tem-pronto)
- [Como rodar na sua máquina](#como-rodar-na-sua-máquina)
- [Configurar o Supabase](#configurar-o-supabase)
- [Como as pessoas entram](#como-as-pessoas-entram)
- [Deploy](#deploy)
- [Como o projeto é organizado](#como-o-projeto-é-organizado)
- [Os dois motores](#os-dois-motores)
- [Testes](#testes)
- [Como contribuir](#como-contribuir)
- [Créditos e licenças](#créditos-e-licenças)

---

## A ideia

Isto aqui **não é um curso**. É uma ferramenta.

A diferença importa: um curso tem aula 1, aula 2, e termina. Uma ferramenta serve para o inglês que aparece na sua vida — a frase da série, a do e-mail, a da legenda. Você cola, ela abre.

Três decisões de projeto que vêm daí:

1. **Não existe ordem obrigatória.** A calibragem sugere por onde começar, e quem decide é quem está usando.
2. **Palavra solta não vira cartão.** Toda palavra mora dentro de uma frase, porque é assim que ela gruda.
3. **A primeira tela do dia não é uma aula.** É "o que você viu ontem?" — o que separa um app que se usa três dias de um que se usa seis meses.

E uma coisa que a gente diz na cara: nenhuma ferramenta ensina inglês sozinha. A Ponte é a academia onde se treina o que se aprendeu em outro lugar — com repetição espaçada, produção ativa e resposta imediata, que é justamente o que vídeo-aula não dá.

## As seis cores

| Cor           | Função           | O que é                                                                                                                                            |
| ------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🔵 azul       | **quem faz**     | O dono da ação. Em inglês quase nunca pode sumir.                                                                                                  |
| 🟠 laranja    | **a ação**       | O verbo, e o único pedaço que muda quando o tempo muda. Quando a ação tem duas ou três palavras (`will go`, `didn't like`), elas são uma coisa só. |
| 🟢 verde      | **o quê / onde** | Quem recebe a ação, ou o lugar dela.                                                                                                               |
| 🟣 roxo       | **a cola**       | `and`, `but`, `because`, `so`, `when`.                                                                                                             |
| 🟡 amarelo    | **quando**       | `yesterday`, `every day`, `on Mondays`. A pista que avisa qual forma do verbo usar.                                                                |
| ⚫ cor normal | **o resto**      | Artigos e preposições. Importam para soar certo, mas não mudam a estrutura — por isso ficam na cor do texto, e não apagados.                       |

O verbo principal de um grupo verbal ganha um sublinhado fino: é o que mostra que `will watch` é uma ação só, e qual palavra é o miolo dela.

## As ferramentas e os mini cursos

A Ponte tem duas portas de entrada, e elas não se atrapalham.

**Quem nunca estudou** encontra um botão só, grande, que leva ao primeiro mini curso. Não precisa escolher nada, não precisa de conta, dá para fechar no meio e voltar depois.

**Quem já sabe o que quer** encontra as ferramentas logo abaixo, sem atravessar conteúdo nenhum:

| Ferramenta          | Para quando                                                                      |
| ------------------- | -------------------------------------------------------------------------------- |
| **Raio-X da frase** | Viu uma frase numa série, num e-mail, numa legenda e não entendeu a estrutura.   |
| **Linha do tempo**  | Travou na hora de mudar o tempo do verbo, ou não sabe o passado de um irregular. |
| **Minhas palavras** | Quer revisar o que já viu — cada palavra guardada dentro da frase onde apareceu. |
| **Caderno**         | Anotar uma regra que caiu a ficha, com as frases em inglês saindo pintadas.      |

Os **mini cursos** são os doze pilares, em três níveis: _Primeiros passos_ (nunca estudei), _Ganhando ritmo_ (travo nos tempos) e _Solto no mundo_ (quero soar natural). Cada curso termina mandando a pessoa treinar numa ferramenta específica — é assim que as duas portas se encontram.

## O que tem pronto

**Etapa 1 — a fundação**

- [x] O motor de cores: qualquer frase em inglês, separada e pintada por função
- [x] O motor de fonética: pronúncia de 126 mil palavras, sem API nenhuma
- [x] A tela do **Raio-X**: cola uma frase, ela abre
- [x] O cartão da palavra: leitura em português, símbolo oficial, áudio e os sons que o português não tem
- [x] Login e o banco do progresso (perfil, cartões, diário)
- [x] A identidade visual e a ponte que se constrói

**Etapa 2 — a plataforma**

- [x] O motor de tempos: a mesma frase em cinco tempos, sabendo exatamente o que mudou
- [x] A ferramenta **Linha do tempo**, com o trilho animado e os cinco tempos lado a lado
- [x] **Minhas palavras**: guardar do cartão de qualquer frase, com busca e fonética
- [x] **Caderno**: anotações livres com frases em inglês penduradas, pintadas
- [x] Os 12 pilares viraram mini cursos em três níveis, com selo ilustrado e aulas mapeadas
- [x] A home com os dois caminhos: um botão para quem nunca estudou, as ferramentas para quem já sabe

**Próximas etapas**

- [ ] Etapa 3 — o conteúdo das aulas e o teste de calibragem
- [ ] Etapa 4 — a repetição espaçada e o ritual de "o que você viu ontem?"
- [ ] Etapa 5 — o ouvido (ditado, frase acendendo no ritmo da fala) e a oficina de escrita
- [ ] Ligar o link na trilha de inglês do Café de Estudos (só quando estiver pronta)

## Como rodar na sua máquina

Precisa de **Node 20 ou mais novo**.

```bash
git clone git@github.com:unidunedev/ingles.git
cd ingles
npm install
npm run dev
```

Abre em `http://localhost:5173`. **Sem configurar nada**, já funciona: o Raio-X, as cores, a pronúncia e o áudio não dependem de servidor nenhum. O que falta sem configuração é só o login e o progresso salvo.

### Os comandos

| Comando                  | O que faz                                        |
| ------------------------ | ------------------------------------------------ |
| `npm run dev`            | sobe o site em modo desenvolvimento              |
| `npm run build`          | confere os tipos e gera o site em `dist/`        |
| `npm run preview`        | serve o `dist/` para conferir antes do deploy    |
| `npm test`               | roda os testes dos motores                       |
| `npm run lint`           | passa o ESLint                                   |
| `npm run format`         | arruma a formatação com o Prettier               |
| `npm run gerar:fonetica` | regera os dados de pronúncia a partir do CMUdict |

## Configurar o Supabase

O login e o progresso ficam no Supabase. Para ligar:

1. Crie um projeto no Supabase (ou use o da organização Unidunedev).
2. Rode a migration que está em `supabase/migrations/0001_ponte.sql` no SQL Editor.
3. Copie o arquivo de exemplo e preencha:

```bash
cp .env.example .env
```

```ini
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxxxxxx
```

> **Use a chave `publishable`, nunca a `secret`/`service_role`.** A chave publishable é feita para ficar exposta no navegador: quem protege os dados é o RLS no banco, onde cada linha só existe para a dona dela.

4. Em **Authentication → Providers**, deixe ligado o login por e-mail e senha, e ligue o **GitHub** (como fazer está logo abaixo). Se não quiser exigir confirmação por e-mail no começo, desligue "Confirm email".

No Cloudflare, as mesmas variáveis vão em **Settings → Variables and Secrets** do Worker.

## Como as pessoas entram

A pergunta que deu origem a esta parte foi: _precisa mesmo de senha?_ E a resposta honesta é **não, para a maioria**. Por isso existem duas portas, mais uma saída.

### 1. Entrar com GitHub — sem senha

É a porta de quem é da Unidunedev. Essas pessoas já se identificam pelo `@usuário` do GitHub no mural, nos desafios e nos PRs; pedir que inventem mais uma senha é pedir trabalho por nada. Um clique e pronto — e o `@usuário` e a foto vêm junto, então a Ponte já sabe chamar a pessoa pelo nome que ela usa na organização.

Para ligar:

1. Em **github.com/settings/developers → OAuth Apps → New OAuth App**
2. **Authorization callback URL**: a que o Supabase mostra em **Authentication → Providers → GitHub** (é algo como `https://SEU-PROJETO.supabase.co/auth/v1/callback`)
3. **Homepage URL**: `https://ingles.unidunedev.workers.dev`
4. Copie o _Client ID_ e o _Client Secret_ para o painel do Supabase e salve
5. Em **Authentication → URL Configuration**, ponha a URL do site em _Site URL_ e também em _Redirect URLs_ (inclua `http://localhost:5173` para desenvolvimento)

### 2. Entrar com e-mail — para quem não tem GitHub

Travar tudo no GitHub excluiria quem não é da área e só quer aprender inglês — e essa pessoa é justamente o público principal da ferramenta. Então a porta do e-mail fica logo ao lado, com o mesmo peso.

Por padrão ela usa **e-mail e senha**, porque funciona sem depender de mais nada. Se você preferir **link por e-mail** (sem senha nenhuma), dá para trocar:

1. Configure um servidor de e-mail em **Authentication → Emails → SMTP** (o Resend tem plano gratuito que serve bem)
2. Ponha `VITE_LINK_MAGICO=on` no `.env` e nas variáveis do Cloudflare

Sem SMTP próprio, **não ligue isso**: o servidor padrão do Supabase envia pouquíssimos e-mails por hora e o link simplesmente não chega para a pessoa.

### 3. Seguir sem conta

Sempre possível, e é o que a maioria faz na primeira visita. Tudo funciona igual — o Raio-X, a Linha do tempo, guardar palavras, o caderno. O que muda é só onde isso fica guardado: no navegador, e não na nuvem. A conta entra quando a pessoa já tem algo a perder.

### O que o banco guarda

| Tabela    | Para quê                                                   |
| --------- | ---------------------------------------------------------- |
| `perfis`  | nome, quais pilares já estão firmes, sequência de dias     |
| `cartoes` | o que está sendo memorizado, com a data da próxima revisão |
| `estudos` | o diário do que foi visto em cada dia                      |

Tudo com RLS ligado: cada linha só é visível para a dona dela. Duas funções ajudam o app — `revisao_de_hoje()` traz os cartões vencidos e `o_que_vi_ontem()` alimenta a pergunta de abertura.

## Deploy

Cloudflare Workers, igual ao Café de Estudos:

```bash
npm run build
npx wrangler deploy
```

A configuração está em `wrangler.jsonc`. O Worker se chama `ingles` e serve o `dist/` como site de página única (qualquer rota cai no `index.html`).

## Como o projeto é organizado

```
ingles/
├── public/
│   ├── dados/fonetica/     ← o dicionário de pronúncia, um arquivo por letra
│   └── favicon.svg
├── scripts/
│   └── gerar-fonetica.mjs  ← transforma o CMUdict nos arquivos acima
├── src/
│   ├── motor/              ← o cérebro, sem React e sem rede
│   │   ├── analise.ts      ← separa a frase e decide a função de cada pedaço
│   │   ├── funcoes.ts      ← as seis funções e as listas de palavras
│   │   ├── verbos.ts       ← os verbos que a ferramenta reconhece
│   │   ├── fonetica.ts     ← de "W AO1 T ER0" para "UÓ-dãr" e /ˈwɔ.ɾɚ/
│   │   ├── arpabet.ts      ← a tabela de sons e os que o português não tem
│   │   ├── tempos.ts       ← a mesma frase nos cinco tempos, com o que mudou marcado
│   │   └── voz.ts          ← a fala, usando o sintetizador do navegador
│   ├── components/         ← a frase colorida, o cartão da palavra, a ponte, os selos
│   ├── pages/              ← início, raio-x, linha do tempo, palavras, caderno, cursos
│   ├── dados/
│   │   ├── cursos.ts       ← os 12 mini cursos em três níveis
│   │   ├── ferramentas.ts  ← o catálogo das ferramentas
│   │   └── guardado.ts     ← palavras e anotações (navegador + Supabase)
│   ├── auth/               ← Supabase e sessão
│   ├── ponte.css           ← base visual
│   ├── cores.css           ← as cores das funções (o coração)
│   └── paginas.css
└── supabase/migrations/
```

A regra de ouro: **o `motor/` não conhece React, não faz rede e não lê o DOM.** Ele recebe texto e devolve dados. É por isso que dá para testar tudo que importa sem abrir navegador.

## Os dois motores

### O motor de cores (`motor/analise.ts`)

Não é um analisador gramatical completo, e a escolha é consciente: um de verdade pesaria megabytes, precisaria de servidor e ainda erraria. Este acerta o inglês do dia a dia por três caminhos, nesta ordem:

1. **Palavras que só podem ser uma coisa** — `I`, `because`, `yesterday`, `the`
2. **O grupo verbal**, montado a partir dos verbos de apoio: `will have been working` é uma ação só
3. **A posição na frase** — antes do verbo é quem faz, depois é o que recebe

Quando erra, erra de forma inofensiva: pinta de "resto" em vez de inventar, e a frase continua legível.

Alguns casos que ele já resolve e costumam escapar:

- `I'm` sai separado em `I` + `'m` de propósito — ver azul e laranja lado a lado ensina que `I'm` é `I` + `am`
- `didn't` fica inteiro, porque `did` e `not` são a mesma ação
- `her homework` (posse, cor normal) contra `I called her` (objeto, verde)
- `she` continua sendo quem faz mesmo na segunda oração, depois do `because`
- `on Mondays` e `in the morning` são "quando"; `at home` é "onde"

### O motor de tempos (`motor/tempos.ts`)

Monta a mesma frase em passado, present perfect, presente, contínuo e futuro — e devolve, junto, **o que exatamente mudou** em cada um. É essa marcação que a Linha do tempo acende na tela.

A lição que ela ensina sem dizer: entre `I watch` e `I will watch` o verbo nem se mexeu, só entrou uma palavra na frente. Ver a peça acender ensina a regra mais rápido do que lê-la.

A ferramenta monta a frase em três campos (quem, o verbo, o resto) em vez de aceitar uma frase pronta. É de propósito: reconjugar uma frase qualquer exigiria adivinhar coisa demais, e adivinhar errado numa ferramenta de ensino é pior do que não ter a ferramenta.

### O motor de fonética (`motor/fonetica.ts`)

Mostra, para toda palavra, três camadas ao mesmo tempo:

1. **Como ler agora**, em letras que a gente já conhece, com a sílaba forte destacada: `UÓ-dãr`
2. **O símbolo oficial**, pequeno, que se aprende a ler de tanto ver: `/ˈwɔ.ɾɚ/`
3. **O som real**, falado pelo navegador, que é a fonte da verdade

E, quando a palavra tem um som que o português não tem, o aviso — porque o aportuguesado sozinho ensina sotaque errado, e errado fossiliza. São dez: o `th` de _think_, o `th` de _this_, o i curto de _ship_, o u curto de _book_, o som preguiçoso (ə), o r americano, o `er` de _her_, o a de _cat_, o h soprado e o `ng` do final. Cada um vem com o que fazer com a boca e, quando existe, um par mínimo para ouvir a diferença.

Dois detalhes que fazem a pronúncia soar de gente e não de robô lendo dicionário:

- **O toque rápido**: `t` e `d` entre vogais viram um toque de língua em inglês americano, e por isso `water` soa `uóder` e `city` soa `cídi`. O dicionário escreve sempre `T`; a conversão corrige.
- **A vogal fraca**: toda sílaba sem força desaba no som preguiçoso. É isso que faz `about` soar `ebáut` e não `a-báut`, e é o que dá ritmo à frase inteira.

## Testes

```bash
npm test
```

Os testes cobrem os dois motores, que é onde mora a inteligência do projeto. Eles existem para uma coisa específica: quando alguém mexer nas regras, saber **exatamente** o que quebrou. Por isso cada um tem nome de frase ("escreve o ng antes de consoante como n") e não de função.

## Como contribuir

Esta é a ferramenta de inglês da Unidunedev, e contribuição é bem-vinda — principalmente de quem está aprendendo, que é quem sabe onde dói.

1. Faça um fork e crie uma branch: `git checkout -b melhora-alguma-coisa`
2. Mexa, rode `npm test` e `npm run lint`
3. Abra um Pull Request explicando o que mudou e por quê

**Onde é mais fácil ajudar:**

- **Achou uma frase que a ferramenta pinta errado?** Abra uma issue com a frase e o que deveria ser. Melhor ainda: adicione o caso em `src/motor/analise.test.ts` e conserte a regra.
- **Faltou um verbo?** `src/motor/verbos.ts` tem a lista. Se for irregular, a tabela `IRREGULARES` tem as três colunas.
- **A explicação de um curso poderia ser mais clara?** `src/dados/cursos.ts`.
- **O aportuguesado de algum som ficou estranho?** `src/motor/arpabet.ts` tem a tabela toda.

Código e conteúdo em **português**, comentários explicando o _porquê_ e não o _o quê_, e nomes de variável que uma pessoa entenda sem glossário. É o mesmo padrão do Café de Estudos.

## Créditos e licenças

As pronúncias vêm do **[CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict)**, do Speech Group da School of Computer Science da Carnegie Mellon University. É distribuído sob licença BSD, com uso livre inclusive comercial, pedindo apenas que a origem seja citada — e ela está citada aqui, no rodapé do site e no script que gera os dados.

A voz é a do próprio navegador, pela Web Speech API. Nada de API paga, nada de chave: depois que a voz está no aparelho, funciona até sem internet.

Feito por [@clehdev](https://github.com/clehdev) para a Unidunedev. A ideia é pegar na sua mão e te ensinar.
