-- 007: admin switch for the "Demo admin" button on the login page (like 005 for the demo student)
alter table public.settings add column if not exists demo_admin boolean not null default true;
