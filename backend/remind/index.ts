// Edge function "remind": sends the daily reminder as a web push. Called every 15 minutes by pg_cron.
// Keys (VAPID public/private/subject and the cron key) are read from the Supabase Vault through public.remind_config(), service role only.
// A reminder goes out only when: it is the person's chosen time (within a 30-minute window, so one missed run still sends), local time is 07:00-21:59,
// nothing was sent today, and the app has not told us today already has an entry. It carries no entries, only a generic line.
import { createClient } from 'npm:@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SERVICE_ROLE_KEY') ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

const LINES = [
  'Nothing logged yet today. One quick entry is enough.',
  'A small entry keeps the streak going. One tap is enough.',
  'Today is still empty. Log one thing and you are done.',
];

// Local date and minute for a subscriber. Prefers the phone's time zone name (follows daylight saving); falls back to the saved offset.
function localParts(now: number, s: { tz_name?: string | null; tz_min: number }) {
  if (s.tz_name) {
    try {
      const f = new Intl.DateTimeFormat('en-CA', { timeZone: s.tz_name, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
      const p: Record<string, string> = {};
      for (const x of f.formatToParts(new Date(now))) p[x.type] = x.value;
      return { day: `${p.year}-${p.month}-${p.day}`, min: Number(p.hour) * 60 + Number(p.minute), date: Number(p.day) };
    } catch (_) { /* unknown zone name: use the offset */ }
  }
  const local = new Date(now + s.tz_min * 60000);
  return { day: local.toISOString().slice(0, 10), min: local.getUTCHours() * 60 + local.getUTCMinutes(), date: local.getUTCDate() };
}

Deno.serve(async (req) => {
  const { data: cfg } = await db.rpc('remind_config');
  if (!cfg?.remind_cron_key || req.headers.get('x-cron-key') !== cfg.remind_cron_key) return new Response('no', { status: 401 });
  webpush.setVapidDetails(cfg.remind_vapid_subject, cfg.remind_vapid_public, cfg.remind_vapid_private);
  const now = Date.now();
  const { data, error } = await db.from('push_subs').select('*').lt('fails', 5);
  if (error) return new Response(error.message, { status: 500 });
  let sent = 0, gone = 0, failed = 0, due = 0;
  for (const s of data ?? []) {
    const { day, min, date } = localParts(now, s);
    if (s.last_sent === day || s.skip_date === day) continue;
    if (min < s.remind_min || min >= s.remind_min + 30) continue;   // 30 minutes so one missed 15-minute run still sends; last_sent stops repeats
    const hh = Math.floor(min / 60);
    if (hh < 7 || hh >= 22) continue;
    due++;
    try {
      const body = JSON.stringify({ title: s.title, body: LINES[date % LINES.length], url: './', app: s.app });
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
