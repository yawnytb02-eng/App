-- 2.9.9 Reminders follow daylight saving. Applied as migration push_tzname_2_9_9. Additive: one nullable column and one new function (push_save stays for older apps).
alter table public.push_subs add column if not exists tz_name text check (tz_name is null or tz_name ~ '^[A-Za-z0-9_+/-]{1,64}$');
-- push_save_tz = push_save plus p_tzname (the phone's time zone name, e.g. America/New_York). See the migration for the body.
