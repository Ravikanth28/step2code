-- Step2Code update 10: problem reports, certificates and teacher assignments.
-- One small table holds all three ("kind" says which), so later features need no new database update.
-- Run ONCE in Supabase → SQL Editor (safe to run again).

create table if not exists public.records (
  id          text primary key,
  kind        text not null,                 -- 'report', 'certificate' or 'assignment'
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  user_id     uuid references public.profiles (id) on delete cascade,   -- the student (empty for assignments)
  status      text,                          -- e.g. a report: 'open', 'fixed', 'ignored'
  data        jsonb not null default '{}'::jsonb
);
create index if not exists records_kind_status_idx on public.records (kind, status, created_at desc);
create index if not exists records_kind_user_idx on public.records (kind, user_id);

-- Locked like the other tables: only the server's secret key can use it.
alter table public.records enable row level security;
grant select, insert, update, delete on public.records to service_role;
