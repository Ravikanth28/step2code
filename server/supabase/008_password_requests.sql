-- Step2Code update 8: "Forgot password" requests that the admin handles.
-- A student asks on the Forgot password page; the admin sets a new password and emails it to the student.
-- Run ONCE in Supabase → SQL Editor (safe to run again).

create table if not exists public.password_requests (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  user_id     uuid not null references public.profiles (id) on delete cascade,
  email       text not null,
  status      text not null default 'pending' check (status in ('pending', 'done', 'dismissed')),
  closed_by   text,                    -- admin email who reset it or dismissed it
  closed_at   timestamptz
);
-- one waiting request per student (asking again just refreshes the time)
create unique index if not exists password_requests_one_pending on public.password_requests (user_id) where status = 'pending';
create index if not exists password_requests_pending_idx on public.password_requests (created_at) where status = 'pending';

-- Locked like the other tables: only the server's secret key can use it.
alter table public.password_requests enable row level security;
grant select, insert, update, delete on public.password_requests to service_role;
