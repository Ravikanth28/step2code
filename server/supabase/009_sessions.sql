-- Step2Code update 9: "log out" really logs out.
-- When a student logs out, changes their password, or the admin resets it, every older session cookie
-- of that account stops working (on every phone and computer). The server stores the time here.
-- Run ONCE in Supabase → SQL Editor (safe to run again).

alter table public.profiles add column if not exists sessions_after timestamptz;
