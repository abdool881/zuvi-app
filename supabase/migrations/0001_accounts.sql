create table public.businesses (
  id uuid primary key,
  name text not null check (length(trim(name)) > 0),
  plan text not null default 'trial' check (plan in ('trial', 'basic', 'business')),
  trial_ends_at timestamptz not null default now() + interval '14 days',
  paid_until timestamptz,
  usd_rate_kobo bigint check (usd_rate_kobo > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid not null references auth.users (id),
  deleted_at timestamptz
);

create table public.members (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id),
  user_id uuid not null references auth.users (id),
  role text not null check (role in ('owner', 'staff')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid not null references auth.users (id),
  deleted_at timestamptz
);

-- one active business per user
create unique index members_one_business on public.members (user_id) where deleted_at is null;

create function public.set_updated_at() returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger businesses_updated before update on public.businesses
  for each row execute function public.set_updated_at();
create trigger members_updated before update on public.members
  for each row execute function public.set_updated_at();

create function public.my_business_id() returns uuid
language sql stable security definer set search_path = '' as $$
  select business_id from public.members where user_id = auth.uid() and deleted_at is null
$$;

create function public.my_role() returns text
language sql stable security definer set search_path = '' as $$
  select role from public.members where user_id = auth.uid() and deleted_at is null
$$;

create function public.create_business(p_id uuid, p_name text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.businesses (id, name, created_by) values (p_id, p_name, auth.uid());
  insert into public.members (business_id, user_id, role, created_by)
    values (p_id, auth.uid(), 'owner', auth.uid());
end $$;

revoke execute on function public.create_business(uuid, text) from public, anon;
grant execute on function public.create_business(uuid, text) to authenticated;

alter table public.businesses enable row level security;
alter table public.members enable row level security;

-- plan, trial and payment columns can only be changed by the server
revoke all on public.businesses, public.members from anon, authenticated;
grant select on public.businesses, public.members to authenticated;
grant update (name, usd_rate_kobo) on public.businesses to authenticated;

create policy businesses_read on public.businesses for select to authenticated
  using (id = public.my_business_id());
create policy businesses_owner_update on public.businesses for update to authenticated
  using (id = public.my_business_id() and public.my_role() = 'owner')
  with check (id = public.my_business_id());
create policy members_read on public.members for select to authenticated
  using (user_id = auth.uid()
    or (business_id = public.my_business_id() and public.my_role() = 'owner'));
