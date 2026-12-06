-- ===========================================================================
-- Entrar com GitHub, sem senha.
--
-- Na Unidunedev as pessoas já se identificam pelo usuário do GitHub — é assim
-- que elas entram no mural, é assim que mandam os desafios. Então pedir que
-- inventem mais uma senha é pedir trabalho por nada.
--
-- Mas travar tudo no GitHub excluiria quem não é da área e só quer aprender
-- inglês. Por isso são duas portas, e esta migration só prepara a do GitHub:
-- guardar o @usuário e a foto que vêm junto do login.
-- ===========================================================================

alter table public.perfis
  add column if not exists github text,
  add column if not exists avatar text;

-- O índice deixa barato achar alguém pelo @usuário, que é como a Unidunedev
-- se refere às pessoas.
create unique index if not exists perfis_github_unico
  on public.perfis (lower(github))
  where github is not null;

-- O trigger de criação de perfil passa a guardar o que o GitHub manda.
-- O Supabase entrega esses campos em raw_user_meta_data: user_name é o
-- @usuário e avatar_url é a foto.
create or replace function public.criar_perfil()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfis (id, nome, github, avatar)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data ->> 'nome', ''),
      nullif(new.raw_user_meta_data ->> 'full_name', ''),
      nullif(new.raw_user_meta_data ->> 'name', '')
    ),
    nullif(new.raw_user_meta_data ->> 'user_name', ''),
    nullif(new.raw_user_meta_data ->> 'avatar_url', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Quem entrou antes desta migration e já tinha login do GitHub recebe os
-- dados na próxima vez que o perfil for tocado pelo app. Nada a fazer aqui.
