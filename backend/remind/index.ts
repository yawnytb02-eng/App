// Edge function "remind": sends the daily reminder as a web push. Called every 15 minutes by pg_cron.
// Keys (VAPID public/private/subject and the cron key) are read from the Supabase Vault through public.remind_config(), service role only.
// A reminder goes out only when: it is the person's chosen time (within this 15-minute window), local time is 07:00-21:59,
// nothing was sent today, and the app has not told us today already has an entry. It carries no entries, only a generic line.
import { createClient } from 'npm:@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SERVICE_ROLE_KEY') ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

const LINES = [
  'Nothing logged yet today. One quick entry is enough.',
  'A small entry keeps the streak going. One tap is enough.',
  'Today is still empty. Log one thing and you are done.',
];

Deno.serve(async (req) => {
  const { data: cfg } = await db.rpc('remind_config');
  if (!cfg?.remind_cron_key || req.headers.get('x-cron-key') !== cfg.remind_cron_key) return new Response('no', { status: 401 });
  webpush.setVapidDetails(cfg.remind_vapid_subject, cfg.remind_vapid_public, cfg.remind_vapid_private);
  const now = Date.now();
  const { data, error } = await db.from('push_subs').select('*').lt('fails', 5);
  if (error) return new Response(error.message, { status: 500 });
  let sent = 0, gone = 0, failed = 0, due = 0;
  for (const s of data ?? []) {
    const local = new Date(now + s.tz_min * 60000);
    const day = local.toISOString().slice(0, 10);
    const min = local.getUTCHours() * 60 + local.getUTCMinutes();
    if (s.last_sent === day || s.skip_date === day) continue;
    if (min < s.remind_min || min >= s.remind_min + 15) continue;
    const hh = Math.floor(min / 60);
    if (hh < 7 || hh >= 22) continue;
    due++;
    try {
      const body = JSON.stringify({ title: s.title, body: LINES[local.getUTCDate() % LINES.length], url: './', app: s.app });
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, body, { TTL: 3 * 3600, urgency: 'low' });
      await db.from('push_subs').update({ last_sent: day, fails: 0 }).eq('endpoint', s.endpoint);
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) { await db.from('push_subs').delete().eq('endpoint', s.endpoint); gone++; }
      else { await db.from('push_subs').update({ fails: s.fails + 1 }).eq('endpoint', s.endpoint); failed++; }
    }
  }
  return new Response(JSON.stringify({ checked: data?.length ?? 0, due, sent, gone, failed }), { headers: { 'content-type': 'application/json' } });
});
