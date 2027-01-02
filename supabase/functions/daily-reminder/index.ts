// GET: public key for subscribing. POST (from the schedule): send today's reminder.
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });

const MESSAGES = [
  "Your lesson is waiting. Every step takes you further.",
  "Small steps every day build great engineers.",
  "Your future self will thank you for showing up today.",
  "Stay curious. The best ideas start with one good question.",
  "Learn it, build it, own it. Today is a good day to start.",
  "Progress beats perfection. Keep going!",
  "Consistency is your superpower. Let’s make today count.",
];

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

async function config() {
  const read = async () => {
    const { data, error } = await db.from("push_config").select("*").single();
    if (error) throw error;
    return data;
  };
  let c = await read();
  if (!c.public_key) {
    const keys = webpush.generateVAPIDKeys();
    await db
      .from("push_config")
      .update({
        public_key: keys.publicKey,
        private_key: keys.privateKey,
        function_url: `${Deno.env.get("SUPABASE_URL")}/functions/v1/daily-reminder`,
      })
      .eq("id", true)
      .is("public_key", null);
    c = await read();
  }
  return c;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const c = await config();
    if (req.method === "GET") return json({ publicKey: c.public_key });
    if (req.headers.get("x-cron-secret") !== c.cron_secret)
      return json({ error: "Forbidden" }, 403);

    webpush.setVapidDetails("https://swifttechtz.com", c.public_key, c.private_key);
    // Today's date in Tanzania (UTC+3).
    const today = new Date(Date.now() + 3 * 3_600_000).toISOString().slice(0, 10);
    const payload = JSON.stringify({
      title: "Good morning! 🎓",
      body: MESSAGES[Math.floor(Date.parse(today) / 86_400_000) % MESSAGES.length],
      url: "/academy",
    });

    let sent = 0;
    for (;;) {
      // Claim a batch first, so a second call cannot send the same reminder twice.
      const { data: due, error } = await db
        .from("push_subscriptions")
        .select("endpoint, p256dh, auth")
        .or(`last_sent.is.null,last_sent.lt.${today}`)
        .limit(50);
      if (error) throw error;
      if (!due.length) break;
      for (const s of due) {
        const claim = await db
          .from("push_subscriptions")
          .update({ last_sent: today })
          .eq("endpoint", s.endpoint);
        if (claim.error) throw claim.error;
      }
      await Promise.all(
        due.map(async (s) => {
          try {
            await webpush.sendNotification(
              { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
              payload,
              { TTL: 12 * 3600 },
            );
            sent++;
          } catch (e) {
            const status = (e as { statusCode?: number }).statusCode;
            // The browser dropped this subscription: forget it.
            if (status === 404 || status === 410) {
              await db.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
            } else console.error("push failed", status);
          }
        }),
      );
    }
    return json({ sent });
  } catch (e) {
    console.error(e);
    return json({ error: "Reminder service failed" }, 500);
  }
});
