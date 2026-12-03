-- 006: step-by-step unlocking (admin switch + per-student exceptions)
-- on: the main switch for every student. users: { "<student id>": "open" | "steps" } for exceptions.
alter table public.settings add column if not exists unlock jsonb not null default '{"on": false, "users": {}}'::jsonb;
