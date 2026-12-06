-- Peaussibility : à coller une seule fois dans Supabase > SQL Editor > New query > Run.

create table if not exists public.accounts (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  skin_profile jsonb,
  stripe_customer_id text unique,
  plan text not null default 'gratuit',
  plan_status text,
  plan_cycle text,
  current_period_end timestamptz,
  plan_checked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.accounts enable row level security;

-- Chaque personne peut lire sa propre ligne. Les écritures passent par le serveur du site.
drop policy if exists "lecture de son compte" on public.accounts;
create policy "lecture de son compte" on public.accounts for select using (auth.uid() = id);

-- Une ligne est créée automatiquement à l'inscription.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.accounts (id, email) values (new.id, new.email) on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
