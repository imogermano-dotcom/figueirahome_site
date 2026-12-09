-- Local draft only. Do not apply until the separate processing worker and
-- preview environment are ready for review. No existing policies are changed.

create table public.property_translations (
  property_ref text not null check (length(trim(property_ref)) > 0),
  locale text not null check (locale in ('en', 'fr')),
  source_hash text not null check (source_hash ~ '^[0-9a-f]{64}$'),
  glossary_version text not null check (length(trim(glossary_version)) > 0),
  segments jsonb not null check (jsonb_typeof(segments) = 'array'),
  review_required boolean not null default false,
  updated_at timestamptz not null default now(),
  -- Include source text and glossary to distinguish updates and guard against
  -- possible reference reuse (not observed in the current public dataset).
  primary key (property_ref, locale, source_hash, glossary_version)
);

-- Only the backend may read these records. The serving layer must still check
-- the current source hash and that the property remains publicly available.
alter table public.property_translations enable row level security;
revoke all on public.property_translations from public, anon, authenticated;
grant select, insert, update, delete on public.property_translations to service_role;

-- Partial model output remains private and is never read by the public site.
-- The source hash and glossary make old drafts ineligible after a change.
create table public.property_translation_progress (
  property_ref text not null check (length(trim(property_ref)) > 0),
  locale text not null check (locale in ('en', 'fr')),
  scope text not null default 'production' check (scope = 'production'),
  source_hash text not null check (source_hash ~ '^[0-9a-f]{64}$'),
  glossary_version text not null check (length(trim(glossary_version)) > 0),
  segments jsonb not null check (jsonb_typeof(segments) = 'array'),
  updated_at timestamptz not null default now(),
  primary key (property_ref, locale, source_hash, glossary_version)
);
alter table public.property_translation_progress enable row level security;
revoke all on public.property_translation_progress from public, anon, authenticated;
grant select, insert, update, delete on public.property_translation_progress to service_role;

-- One bounded POST rather than many long URL queries during the hourly pass.
create function public.find_property_translations(p_glossary_version text, p_keys jsonb)
returns table(property_ref text, locale text, source_hash text, segments jsonb)
language sql stable security invoker set search_path = '' as $$
  select p.property_ref, p.locale, p.source_hash, p.segments
  from jsonb_to_recordset(p_keys) as k(property_ref text, locale text, source_hash text)
  join public.property_translations p on p.property_ref=k.property_ref and p.locale=k.locale and p.source_hash=k.source_hash
  where jsonb_typeof(p_keys)='array' and jsonb_array_length(p_keys)<=1000 and p.glossary_version=p_glossary_version;
$$;
revoke all on function public.find_property_translations(text, jsonb) from public, anon, authenticated;
grant execute on function public.find_property_translations(text, jsonb) to service_role;

-- Values are integer millionths of one USD. A budget must be provisioned
-- explicitly before processing can start; the migration activates no spending.
create table public.translation_budgets (
  scope text not null check (scope in ('test', 'production')),
  period_start date not null,
  limit_microusd bigint not null check (limit_microusd > 0),
  primary key (scope, period_start),
  check ((scope = 'test' and period_start = date '2000-01-01' and limit_microusd <= 2000000)
      or (scope = 'production' and extract(day from period_start) = 1 and limit_microusd <= 5000000))
);

create table public.translation_reservations (
  id uuid primary key default gen_random_uuid(),
  scope text not null,
  period_start date not null,
  reserved_microusd bigint not null check (reserved_microusd > 0),
  actual_microusd bigint check (actual_microusd >= 0),
  state text not null default 'reserved' check (state in ('reserved', 'settled')),
  created_at timestamptz not null default now(),
  settled_at timestamptz,
  foreign key (scope, period_start) references public.translation_budgets(scope, period_start),
  check ((state = 'reserved' and actual_microusd is null and settled_at is null)
      or (state = 'settled' and actual_microusd is not null and settled_at is not null))
);

alter table public.translation_budgets enable row level security;
alter table public.translation_reservations enable row level security;
revoke all on public.translation_budgets, public.translation_reservations from public, anon, authenticated;
grant select, insert, update on public.translation_budgets, public.translation_reservations to service_role;

-- Locking the budget row serialises concurrent reservations in the same period.
-- Uncertain requests stay reserved until reconciled; they never expire silently.
create function public.reserve_translation_budget(p_scope text, p_period date, p_amount bigint)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare
  budget_limit bigint;
  allocated numeric;
  reservation_id uuid;
begin
  if p_amount is null or p_amount <= 0 then raise exception 'Invalid reservation'; end if;
  if p_scope = 'production' and p_period <> date_trunc('month', now() at time zone 'UTC')::date then
    raise exception 'Invalid production period';
  end if;
  select limit_microusd into budget_limit from public.translation_budgets
    where scope = p_scope and period_start = p_period for update;
  if not found then return null; end if;
  select coalesce(sum(case when state = 'reserved' then reserved_microusd else actual_microusd end), 0)
    into allocated from public.translation_reservations where scope = p_scope and period_start = p_period;
  if allocated + p_amount > budget_limit then return null; end if;
  insert into public.translation_reservations(scope, period_start, reserved_microusd)
    values (p_scope, p_period, p_amount) returning id into reservation_id;
  return reservation_id;
end;
$$;

-- Actual spend is recorded even if it exceeds the reservation; subsequent
-- reservations will then stop. Callers must use conservative upper bounds.
create function public.settle_translation_budget(p_id uuid, p_actual bigint)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare
  updated_count integer;
begin
  if p_actual is null or p_actual < 0 then raise exception 'Invalid actual amount'; end if;
  update public.translation_reservations set state = 'settled', actual_microusd = p_actual, settled_at = now()
    where id = p_id and state = 'reserved';
  get diagnostics updated_count = row_count;
  return updated_count = 1;
end;
$$;

revoke all on function public.reserve_translation_budget(text, date, bigint) from public, anon, authenticated;
revoke all on function public.settle_translation_budget(uuid, bigint) from public, anon, authenticated;
grant execute on function public.reserve_translation_budget(text, date, bigint) to service_role;
grant execute on function public.settle_translation_budget(uuid, bigint) to service_role;

-- The scheduled Worker has no HTTP handler. Its 30-minute lease exceeds the
-- documented 15-minute scheduled invocation limit. A killed invocation leaves
-- the old cursor intact, and the next invocation can resume after expiry.
create table public.translation_job_state (
  name text primary key check (name = 'properties'),
  cursor text check (length(cursor) <= 1000),
  lease_token uuid,
  lease_until timestamptz,
  check ((lease_token is null) = (lease_until is null))
);
insert into public.translation_job_state(name) values ('properties');
alter table public.translation_job_state enable row level security;
revoke all on public.translation_job_state from public, anon, authenticated;
grant select, update on public.translation_job_state to service_role;

create function public.claim_translation_job()
returns table(token uuid, cursor_value text)
language plpgsql security invoker set search_path = '' as $$
begin
  return query update public.translation_job_state
    set lease_token = gen_random_uuid(), lease_until = now() + interval '30 minutes'
    where name = 'properties' and (lease_until is null or lease_until <= now())
    returning lease_token, cursor;
end;
$$;

create function public.finish_translation_job(p_token uuid, p_cursor text)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare updated_count integer;
begin
  update public.translation_job_state
    set cursor = p_cursor, lease_token = null, lease_until = null
    where name = 'properties' and lease_token = p_token and lease_until > now();
  get diagnostics updated_count = row_count;
  return updated_count = 1;
end;
$$;
revoke all on function public.claim_translation_job() from public, anon, authenticated;
revoke all on function public.finish_translation_job(uuid, text) from public, anon, authenticated;
grant execute on function public.claim_translation_job() to service_role;
grant execute on function public.finish_translation_job(uuid, text) to service_role;
