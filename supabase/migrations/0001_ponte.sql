-- ===========================================================================
-- A Ponte — o que o banco guarda.
--
-- Três coisas, e só elas:
--   perfis    → quem é a pessoa e em que pé ela está
--   cartoes   → o que ela está memorizando (palavra ou frase), com a data da
--               próxima revisão calculada por repetição espaçada
--   estudos   → o diário: o que ela viu em cada dia, que alimenta o
--               "o que você viu ontem?" da primeira tela
--
-- Nada aqui é público. Cada linha só existe para a dona dela (RLS em tudo),
-- porque o que alguém erra aprendendo é assunto de ninguém.
-- ===========================================================================

-- ---------------------------------------------------------------------------
-- Perfis
-- ---------------------------------------------------------------------------

create table if not exists public.perfis (
  id uuid primary key references auth.users (id) on delete cascade,
  nome text,
  -- Resultado da calibragem: quais pilares ela já domina. Pode refazer quando quiser.
  pilares_firmes text[] not null default '{}',
  calibrado_em timestamptz,
  -- Quantos dias seguidos ela apareceu. Zera sozinho quando fica mais de um dia fora.
  sequencia_dias integer not null default 0,
  ultimo_acesso date,
  criado_em timestamptz not null default now()
);

alter table public.perfis enable row level security;

create policy "Cada uma vê o próprio perfil"
  on public.perfis for select to authenticated using (auth.uid() = id);
create policy "Cada uma cria o próprio perfil"
  on public.perfis for insert to authenticated with check (auth.uid() = id);
create policy "Cada uma edita o próprio perfil"
  on public.perfis for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Todo usuário novo ganha um perfil na hora, sem o app precisar pedir.
create or replace function public.criar_perfil()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfis (id, nome)
  values (new.id, nullif(new.raw_user_meta_data ->> 'nome', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute function public.criar_perfil();

-- ---------------------------------------------------------------------------
-- Cartões: o que está sendo memorizado
-- ---------------------------------------------------------------------------

-- Palavra solta não vira cartão: toda palavra mora dentro de uma frase, porque
-- é assim que ela gruda. Por isso frase_en é obrigatória e termo é opcional.
create table if not exists public.cartoes (
  id uuid primary key default gen_random_uuid(),
  usuario uuid not null references auth.users (id) on delete cascade,

  frase_en text not null,
  frase_pt text,
  -- A palavra em foco dentro da frase, quando o cartão é sobre uma palavra.
  termo text,
  -- De onde veio: um pilar, o raio-X de uma frase colada, ou a mão dela.
  origem text not null default 'raio-x',
  pilar text,

  -- Repetição espaçada (SM-2 simplificado)
  facilidade real not null default 2.5 check (facilidade >= 1.3),
  intervalo_dias integer not null default 0,
  revisoes integer not null default 0,
  acertos_seguidos integer not null default 0,
  proxima_revisao date not null default current_date,

  criado_em timestamptz not null default now(),
  revisado_em timestamptz
);

create index if not exists cartoes_do_dia
  on public.cartoes (usuario, proxima_revisao);

alter table public.cartoes enable row level security;

create policy "Cada uma vê os próprios cartões"
  on public.cartoes for select to authenticated using (auth.uid() = usuario);
create policy "Cada uma cria os próprios cartões"
  on public.cartoes for insert to authenticated with check (auth.uid() = usuario);
create policy "Cada uma edita os próprios cartões"
  on public.cartoes for update to authenticated using (auth.uid() = usuario) with check (auth.uid() = usuario);
create policy "Cada uma apaga os próprios cartões"
  on public.cartoes for delete to authenticated using (auth.uid() = usuario);

-- ---------------------------------------------------------------------------
-- Diário de estudo: o que alimenta o "o que você viu ontem?"
-- ---------------------------------------------------------------------------

create table if not exists public.estudos (
  id uuid primary key default gen_random_uuid(),
  usuario uuid not null references auth.users (id) on delete cascade,
  dia date not null default current_date,
  -- O que ela mexeu: 'pilar', 'raio-x', 'revisao', 'escrita'
  tipo text not null,
  -- Identificação curta do que foi visto (id do pilar, a frase, o termo).
  referencia text,
  acertou boolean,
  criado_em timestamptz not null default now()
);

create index if not exists estudos_por_dia
  on public.estudos (usuario, dia desc);

alter table public.estudos enable row level security;

create policy "Cada uma vê o próprio diário"
  on public.estudos for select to authenticated using (auth.uid() = usuario);
create policy "Cada uma escreve no próprio diário"
  on public.estudos for insert to authenticated with check (auth.uid() = usuario);

-- ---------------------------------------------------------------------------
-- O que revisar hoje
-- ---------------------------------------------------------------------------

-- Os cartões vencidos, os mais atrasados primeiro. É isso que abre o dia dela.
create or replace function public.revisao_de_hoje(limite integer default 10)
returns setof public.cartoes
language sql
stable
security invoker
set search_path = public
as $$
  select *
    from public.cartoes
   where usuario = auth.uid()
     and proxima_revisao <= current_date
   order by proxima_revisao asc, criado_em asc
   limit greatest(limite, 1);
$$;

-- O que ela viu ontem, para a pergunta de abertura.
create or replace function public.o_que_vi_ontem()
returns table (tipo text, referencia text, acertou boolean)
language sql
stable
security invoker
set search_path = public
as $$
  select e.tipo, e.referencia, e.acertou
    from public.estudos e
   where e.usuario = auth.uid()
     and e.dia = current_date - 1
   order by e.criado_em desc
   limit 20;
$$;
