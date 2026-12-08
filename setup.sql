-- Run once in the Supabase SQL Editor. This is an INSERT-ONLY public submission table.
create table if not exists public.submissions (
 id bigint generated always as identity primary key,
 submitted_at timestamptz not null default now(),
 exercise text not null default 'round-1' check (length(exercise) between 1 and 60),
 beta double precision not null check (beta >= 0 and beta <= 2),
 peak_percent double precision not null check (peak_percent >= 0 and peak_percent <= 100),
 peak_day double precision not null check (peak_day >= 0 and peak_day <= 120)
);
alter table public.submissions enable row level security;
revoke all on public.submissions from anon, authenticated;
grant insert (exercise, beta, peak_percent, peak_day) on public.submissions to anon;
-- No SELECT, UPDATE or DELETE policy: browser visitors cannot read or change submissions.
drop policy if exists "workshop anonymous insert" on public.submissions;
create policy "workshop anonymous insert" on public.submissions
 for insert to anon with check (true);
-- Use Supabase dashboard (authenticated project owner) to view/export results.
-- Anonymous means no identity collected in this table, not guaranteed network anonymity.
