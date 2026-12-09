-- Journey tracker (anonymous). Run once in the Supabase SQL editor. Safe to run again.
-- What it stores: a random per-visit code (never kept on the device after the tab closes), a button's code name, device kind, system, a short link tag.
-- What it never stores: IP address, account, email, anything typed or saved inside a logbook.

create table if not exists public.funnel_events (
  id   bigserial primary key,
  at   timestamptz not null default now(),
  vid  text not null,
  step text not null,
  ed   text not null default '',
  src  text not null default '',
  dev  text not null default '',
  os   text not null default ''
);
create index if not exists funnel_events_at_idx  on public.funnel_events (at);
create index if not exists funnel_events_vid_idx on public.funnel_events (vid, id);
alter table public.funnel_events enable row level security;  -- no policies: only the functions below can touch it

create table if not exists public.logbook_use_daily (
  day date not null default current_date,
  ed  text not null,
  n   integer not null default 0,
  primary key (day, ed)
);
alter table public.logbook_use_daily enable row level security;

-- one step of one visit
create or replace function public.track_step(p_vid text, p_step text, p_ed text default '', p_src text default '', p_dev text default '', p_os text default '')
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_vid !~ '^[a-z0-9]{10,16}$' or p_step !~ '^([a-z]:[a-z0-9_.-]{1,32}|visit)$' then return; end if;
  if (select count(*) from public.funnel_events where vid = p_vid) >= 120 then return; end if;                       -- one visit cannot flood
  if (select count(*) from public.funnel_events where at > now() - interval '1 minute') > 900 then return; end if;     -- nor can a crowd
  insert into public.funnel_events (vid, step, ed, src, dev, os) values (
    p_vid, p_step,
    case when p_ed in ('clean','reading','sober','hustler','custom') then p_ed else '' end,
    case when p_src ~ '^[a-z0-9_-]{1,24}$' then p_src else '' end,
    case when p_dev in ('phone','tablet','desktop') then p_dev else '' end,
    case when p_os in ('ios','android','windows','mac','other') then p_os else '' end);
  if random() < 0.005 then delete from public.funnel_events where at < now() - interval '90 days'; end if;           -- keep 90 days
end $$;

-- "someone logged something in logbook X": one count, nothing else
create or replace function public.log_use(p_ed text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_ed not in ('clean','reading','sober','hustler','custom') then return; end if;
  insert into public.logbook_use_daily (day, ed, n) values (current_date, p_ed, 1)
  on conflict (day, ed) do update set n = public.logbook_use_daily.n + 1;
end $$;

revoke all on function public.track_step(text,text,text,text,text,text) from public;
revoke all on function public.log_use(text) from public;
grant execute on function public.track_step(text,text,text,text,text,text) to anon, authenticated;
grant execute on function public.log_use(text) to anon, authenticated;

-- the owner's view
create or replace function public.admin_journey(p_days integer default 30)
returns jsonb language sql stable security definer set search_path = '' as $$
with ev as (select * from public.funnel_events where at > now() - make_interval(days => least(greatest(p_days, 1), 90))),
v as (
  select vid,
    min(at) as first_at,
    (array_agg(dev order by id) filter (where dev <> ''))[1] as dev,
    (array_agg(os  order by id) filter (where os  <> ''))[1] as os,
    (array_agg(src order by id) filter (where src <> ''))[1] as src,
    true as s1,
    bool_or(step like 'a:%' or step like 'o:%') as s2,
    bool_or(step like 'o:%' or step in ('a:inst','a:make')) as s3,
    bool_or(step in ('e:signup_open','e:signup','e:login_ok')) as s4,
    bool_or(step in ('e:signup','e:login_ok')) as s5,
    bool_or(step in ('e:install_offer','e:install_click','e:install_ios','a:install','a:minst')) as s6,
    bool_or(step in ('e:installed','e:open_app')) as s7,
    min(at) filter (where step in ('e:installed','e:open_app')) as inst_at,
    min(id) filter (where step in ('e:installed','e:open_app')) as inst_id
  from ev group by vid),
last as (select distinct on (vid) vid, step from ev order by vid, id desc),
seqs as (select vid, (array_agg(step order by id))[1:6] as p from (select vid, step, id, lag(step) over (partition by vid order by id) as prev from ev) t where prev is distinct from step group by vid)
select jsonb_build_object(
  'days', least(greatest(p_days, 1), 90),
  'stages', jsonb_build_array(
    jsonb_build_object('k','arrived','n',(select count(*) from v where s1)),
    jsonb_build_object('k','clicked','n',(select count(*) from v where s2)),
    jsonb_build_object('k','picked','n',(select count(*) from v where s3)),
    jsonb_build_object('k','signup_form','n',(select count(*) from v where s4)),
    jsonb_build_object('k','account','n',(select count(*) from v where s5)),
    jsonb_build_object('k','install_step','n',(select count(*) from v where s6)),
    jsonb_build_object('k','installed','n',(select count(*) from v where s7))),
  'by_dev', (select coalesce(jsonb_agg(r order by r.arrived desc), '[]'::jsonb) from (select coalesce(nullif(dev,''),'unknown') as k, count(*) as arrived, count(*) filter (where s3) as picked, count(*) filter (where s5) as account, count(*) filter (where s7) as installed from v group by 1) r),
  'by_os',  (select coalesce(jsonb_agg(r order by r.arrived desc), '[]'::jsonb) from (select coalesce(nullif(os,''),'unknown') as k, count(*) as arrived, count(*) filter (where s3) as picked, count(*) filter (where s5) as account, count(*) filter (where s7) as installed from v group by 1) r),
  'by_src', (select coalesce(jsonb_agg(r order by r.arrived desc), '[]'::jsonb) from (select coalesce(nullif(src,''),'direct') as k, count(*) as arrived, count(*) filter (where s3) as picked, count(*) filter (where s5) as account, count(*) filter (where s7) as installed from v group by 1 order by 2 desc limit 10) r),
  'exits', (select coalesce(jsonb_agg(r order by r.n desc), '[]'::jsonb) from (select l.step, count(*) as n from last l join v using (vid) where not v.s7 group by 1 order by 2 desc limit 12) r),
  'paths', (select coalesce(jsonb_agg(r order by r.n desc), '[]'::jsonb) from (select array_to_string(p, ' > ') as path, count(*) as n from seqs group by 1 order by 2 desc limit 8) r),
  'top_steps', (select coalesce(jsonb_agg(r order by r.visits desc), '[]'::jsonb) from (select step, count(distinct vid) as visits, count(*) as n from ev group by 1 order by 2 desc, 3 desc limit 25) r),
  'before_install', (select jsonb_build_object(
      'clicks', (select coalesce(percentile_cont(0.5) within group (order by c), 0) from (select count(*) as c from ev e join v on v.vid = e.vid and e.id < v.inst_id where v.s7 group by e.vid) q),
      'secs',   (select coalesce(percentile_cont(0.5) within group (order by extract(epoch from inst_at - first_at)), 0) from v where s7))),
  'daily', (select coalesce(jsonb_agg(r order by r.day), '[]'::jsonb) from (select first_at::date as day, count(*) as arrived, count(*) filter (where s7) as installed from v group by 1) r),
  'use', jsonb_build_object(
    'by_ed', (select coalesce(jsonb_agg(r order by r.n30 desc), '[]'::jsonb) from (select ed, sum(n) filter (where day > current_date - 30) as n30, sum(n) filter (where day > current_date - 7) as n7, sum(n) filter (where day = current_date) as today from public.logbook_use_daily group by ed) r),
    'by_day', (select coalesce(jsonb_agg(r order by r.day), '[]'::jsonb) from (select day, sum(n) as n from public.logbook_use_daily where day > current_date - 30 group by day) r))
);
$$;
revoke all on function public.admin_journey(integer) from public, anon, authenticated;

-- hand the journey to the control panel without redeploying the admin function:
-- keep the old overview under a new name and add the journey to it
do $$ begin
  if not exists (select 1 from pg_proc where pronamespace = 'public'::regnamespace and proname = 'admin_overview_base') then
    alter function public.admin_overview() rename to admin_overview_base;
  end if;
end $$;
create or replace function public.admin_overview()
returns jsonb language sql stable security definer set search_path = '' as $$
  select public.admin_overview_base() || jsonb_build_object('journey', public.admin_journey(30));
$$;
revoke all on function public.admin_overview() from public, anon, authenticated;
revoke all on function public.admin_overview_base() from public, anon, authenticated;
grant execute on function public.admin_overview() to service_role;
grant execute on function public.admin_overview_base() to service_role;
grant execute on function public.admin_journey(integer) to service_role;


-- ===== v2: installs counted only when really installed, "still using", most recent log, what installers share =====
-- the tracker is not live yet, so every row so far is a test row
truncate public.funnel_events;
truncate public.logbook_use_daily;
alter table public.logbook_use_daily add column if not exists last_at timestamptz;

create or replace function public.log_use(p_ed text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_ed not in ('clean','reading','sober','hustler','custom') then return; end if;
  insert into public.logbook_use_daily (day, ed, n, last_at) values (current_date, p_ed, 1, now())
  on conflict (day, ed) do update set n = public.logbook_use_daily.n + 1, last_at = now();
end $$;

create or replace function public.admin_journey(p_days integer default 30)
returns jsonb language sql stable security definer set search_path = '' as $$
with ev as (select * from public.funnel_events where at > now() - make_interval(days => least(greatest(p_days, 1), 90))),
v as (
  select vid,
    min(at) as first_at,
    (array_agg(dev order by id) filter (where dev <> ''))[1] as dev,
    (array_agg(os  order by id) filter (where os  <> ''))[1] as os,
    (array_agg(src order by id) filter (where src <> ''))[1] as src,
    true as s1,
    bool_or(step like 'a:%' or step like 'o:%') as s2,
    bool_or(step like 'o:%' or step in ('a:inst','a:make')) as s3,
    bool_or(step in ('e:signup_open','e:signup','e:login_ok')) as s4,
    bool_or(step in ('e:signup','e:login_ok')) as s5,
    bool_or(step in ('e:install_offer','e:install_click','e:install_ios','a:install','a:minst')) as s6,
    bool_or(step = 'e:installed') as s7,
    bool_or(step = 'e:open_app') as opened,
    min(at) filter (where step = 'e:installed') as inst_at,
    min(id) filter (where step = 'e:installed') as inst_id
  from ev group by vid),
last as (select distinct on (vid) vid, step from ev order by vid, id desc),
seqs as (select vid, (array_agg(step order by id))[1:6] as p from (select vid, step, id, lag(step) over (partition by vid order by id) as prev from ev) t where prev is distinct from step group by vid),
-- what each visit did, once per step; the install steps themselves are left out (they are the goal, not a cause)
did as (select distinct vid, step from ev where step not in ('visit','e:installed','e:open_app','e:lb_open','e:install_offer','e:install_click','e:install_ios','a:install','a:minst')),
tot as (select count(*) filter (where s7) as ins, count(*) filter (where not s7) as non from v),
drv as (
  select d.step,
    count(*) as visits,
    count(*) filter (where v.s7) as installers,
    round(100.0 * count(*) filter (where v.s7) / greatest((select ins from tot), 1), 1) as pct_installers,
    round(100.0 * count(*) filter (where not v.s7) / greatest((select non from tot), 1), 1) as pct_others,
    round(100.0 * count(*) filter (where v.s7) / count(*), 1) as install_rate
  from did d join v using (vid) group by d.step having count(*) >= 5)
select jsonb_build_object(
  'days', least(greatest(p_days, 1), 90),
  'stages', jsonb_build_array(
    jsonb_build_object('k','arrived','n',(select count(*) from v where s1)),
    jsonb_build_object('k','clicked','n',(select count(*) from v where s2)),
    jsonb_build_object('k','picked','n',(select count(*) from v where s3)),
    jsonb_build_object('k','signup_form','n',(select count(*) from v where s4)),
    jsonb_build_object('k','account','n',(select count(*) from v where s5)),
    jsonb_build_object('k','install_step','n',(select count(*) from v where s6)),
    jsonb_build_object('k','installed','n',(select count(*) from v where s7))),
  'app_opens', (select count(*) from v where opened),
  'installers', (select ins from tot),
  'drivers', (select coalesce(jsonb_agg(to_jsonb(r) order by r.install_rate desc), '[]'::jsonb) from (select * from drv order by install_rate desc limit 12) r),
  'shared', (select coalesce(jsonb_agg(to_jsonb(r) order by r.pct_installers desc), '[]'::jsonb) from (select * from drv where (select ins from tot) >= 3 and pct_installers >= 80 order by pct_installers desc, visits desc limit 8) r),
  'by_dev', (select coalesce(jsonb_agg(r order by r.arrived desc), '[]'::jsonb) from (select coalesce(nullif(dev,''),'unknown') as k, count(*) as arrived, count(*) filter (where s3) as picked, count(*) filter (where s5) as account, count(*) filter (where s7) as installed from v group by 1) r),
  'by_os',  (select coalesce(jsonb_agg(r order by r.arrived desc), '[]'::jsonb) from (select coalesce(nullif(os,''),'unknown') as k, count(*) as arrived, count(*) filter (where s3) as picked, count(*) filter (where s5) as account, count(*) filter (where s7) as installed from v group by 1) r),
  'by_src', (select coalesce(jsonb_agg(r order by r.arrived desc), '[]'::jsonb) from (select coalesce(nullif(src,''),'direct') as k, count(*) as arrived, count(*) filter (where s3) as picked, count(*) filter (where s5) as account, count(*) filter (where s7) as installed from v group by 1 order by 2 desc limit 10) r),
  'exits', (select coalesce(jsonb_agg(r order by r.n desc), '[]'::jsonb) from (select l.step, count(*) as n from last l join v using (vid) where not v.s7 group by 1 order by 2 desc limit 12) r),
  'paths', (select coalesce(jsonb_agg(r order by r.n desc), '[]'::jsonb) from (select array_to_string(p, ' > ') as path, count(*) as n from seqs group by 1 order by 2 desc limit 8) r),
  'top_steps', (select coalesce(jsonb_agg(r order by r.visits desc), '[]'::jsonb) from (select step, count(distinct vid) as visits, count(*) as n from ev group by 1 order by 2 desc, 3 desc limit 25) r),
  'before_install', (select jsonb_build_object(
      'clicks', (select coalesce(percentile_cont(0.5) within group (order by c), 0) from (select count(*) as c from ev e join v on v.vid = e.vid and e.id < v.inst_id where v.s7 group by e.vid) q),
      'secs',   (select coalesce(percentile_cont(0.5) within group (order by extract(epoch from inst_at - first_at)), 0) from v where s7))),
  'daily', (select coalesce(jsonb_agg(r order by r.day), '[]'::jsonb) from (select first_at::date as day, count(*) as arrived, count(*) filter (where s7) as installed from v group by 1) r),
  'use', jsonb_build_object(
    'last_at', (select max(last_at) from public.logbook_use_daily),
    'by_ed', (select coalesce(jsonb_agg(r order by r.n30 desc), '[]'::jsonb) from (select ed, sum(n) filter (where day > current_date - 30) as n30, sum(n) filter (where day > current_date - 7) as n7, sum(n) filter (where day = current_date) as today, max(last_at) as last_at from public.logbook_use_daily group by ed) r),
    'by_day', (select coalesce(jsonb_agg(r order by r.day), '[]'::jsonb) from (select day, sum(n) as n from public.logbook_use_daily where day > current_date - 30 group by day) r)),
  'active', jsonb_build_object(
    'last_change', (select max(updated_at) from public.logbook_sync),
    'd1',  (select count(distinct user_id) from public.logbook_sync where updated_at > now() - interval '1 day'),
    'd7',  (select count(distinct user_id) from public.logbook_sync where updated_at > now() - interval '7 days'),
    'd30', (select count(distinct user_id) from public.logbook_sync where updated_at > now() - interval '30 days'),
    'ever', (select count(distinct user_id) from public.logbook_sync),
    'by_app', (select coalesce(jsonb_agg(r order by r.d30 desc), '[]'::jsonb) from (select app, count(distinct user_id) as ever, count(distinct user_id) filter (where updated_at > now() - interval '7 days') as d7, count(distinct user_id) filter (where updated_at > now() - interval '30 days') as d30, max(updated_at) as last_at from public.logbook_sync group by app) r))
);
$$;
revoke all on function public.admin_journey(integer) from public, anon, authenticated;
grant execute on function public.admin_journey(integer) to service_role;
