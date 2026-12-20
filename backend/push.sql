-- 2.8.0 Daily reminders (web push). Additive: one new table and three functions. Safe to run once.
create table if not exists public.push_subs (
  endpoint   text primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  app        text not null check (char_length(app) between 1 and 40),
  title      text not null default 'Clean Routine Co.' check (char_length(title) between 1 and 60),
  p256dh     text not null check (char_length(p256dh) between 20 and 200),
  auth       text not null check (char_length(auth) between 8 and 100),
  remind_min int  not null default 1200 check (remind_min between 0 and 1439),  -- minutes after local midnight
  tz_min     int  not null default 0 check (tz_min between -840 and 840),      -- minutes east of UTC
  last_sent  date,                                                              -- local date of the last reminder
  skip_date  date,                                                              -- local date that already has an entry
  fails      int  not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint push_endpoint_len check (char_length(endpoint) between 20 and 1000)
);
create index if not exists push_subs_user on public.push_subs(user_id);
alter table public.push_subs enable row level security;   -- no policies: only the functions below and the service role touch it
revoke all on public.push_subs from anon, authenticated;

create or replace function public.push_save(p_app text, p_title text, p_endpoint text, p_p256dh text, p_auth text, p_tz int, p_min int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if p_endpoint !~ '^https://' then raise exception 'bad endpoint'; end if;
  if (select count(*) from push_subs where user_id = auth.uid() and endpoint <> p_endpoint) >= 10 then
    delete from push_subs where endpoint in (select endpoint from push_subs where user_id = auth.uid() and endpoint <> p_endpoint order by updated_at limit 1);
  end if;
  insert into push_subs(endpoint, user_id, app, title, p256dh, auth, remind_min, tz_min)
  values (p_endpoint, auth.uid(), p_app, left(coalesce(nullif(p_title,''),'Clean Routine Co.'),60), p_p256dh, p_auth, p_min, p_tz)
  on conflict (endpoint) do update set user_id = auth.uid(), app = excluded.app, title = excluded.title, p256dh = excluded.p256dh,
    auth = excluded.auth, remind_min = excluded.remind_min, tz_min = excluded.tz_min, fails = 0, updated_at = now();
end $$;

create or replace function public.push_remove(p_endpoint text)
returns void language sql security definer set search_path = public as
$$ delete from push_subs where endpoint = p_endpoint and user_id = auth.uid(); $$;

create or replace function public.push_skip(p_endpoint text, p_date date)
returns void language sql security definer set search_path = public as
$$ update push_subs set skip_date = p_date where endpoint = p_endpoint and user_id = auth.uid(); $$;

revoke all on function public.push_save(text,text,text,text,text,int,int), public.push_remove(text), public.push_skip(text,date) from public, anon;
grant execute on function public.push_save(text,text,text,text,text,int,int), public.push_remove(text), public.push_skip(text,date) to authenticated;

-- Keys live in the Vault, not in code. Only the service role (the edge function) can read them.
create or replace function public.remind_config()
returns jsonb language sql security definer set search_path = public, vault as $$
  select coalesce(jsonb_object_agg(name, decrypted_secret), '{}'::jsonb) from vault.decrypted_secrets where name in ('remind_vapid_public','remind_vapid_private','remind_vapid_subject','remind_cron_key');
$$;
revoke all on function public.remind_config() from public, anon, authenticated;
grant execute on function public.remind_config() to service_role;

-- Run after the edge function "remind" is deployed (the key is read from the Vault):
-- select cron.schedule('remind-send', '*/15 * * * *', $c$ select net.http_post(url := 'https://itkuknjylgqhrjysarre.supabase.co/functions/v1/remind', headers := jsonb_build_object('x-cron-key', (select decrypted_secret from vault.decrypted_secrets where name = 'remind_cron_key')), body := '{}'::jsonb, timeout_milliseconds := 30000) $c$);
