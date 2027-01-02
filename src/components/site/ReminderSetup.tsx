import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { rpc } from "@/lib/classroom";

function keyBytes(base64: string) {
  const padded =
    base64.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((base64.length + 3) % 4);
  return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
}

async function subscribe() {
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) {
    const { data } = await supabase.functions.invoke<{ publicKey: string }>("daily-reminder", {
      method: "GET",
    });
    if (!data?.publicKey) return;
    sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: keyBytes(data.publicKey),
    });
  }
  const { keys } = sub.toJSON();
  await rpc("save_push_subscription", {
    p_endpoint: sub.endpoint,
    p_p256dh: keys?.["p256dh"],
    p_auth: keys?.["auth"],
  });
}

/**
 * Sets up the daily reminder with no section of its own. The browser still asks the
 * person to Allow: that prompt is required, and it appears on their first tap.
 */
export function ReminderSetup() {
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    if (!("serviceWorker" in navigator && "PushManager" in window && "Notification" in window)) {
      return;
    }
    const run = () => void subscribe().catch((e) => console.warn("Reminder setup failed", e));

    if (Notification.permission === "granted") return run();
    if (Notification.permission !== "default") return; // blocked: respect that

    // Ask at most once a day. Browsers only allow asking after a tap or click.
    const key = "reminder-asked";
    const today = new Date().toDateString();
    const ask = () => {
      try {
        if (localStorage.getItem(key) === today) return;
        localStorage.setItem(key, today);
      } catch {
        // storage unavailable: ask anyway
      }
      void Notification.requestPermission().then((p) => {
        if (p === "granted") run();
      });
    };
    window.addEventListener("click", ask, { once: true });
    return () => window.removeEventListener("click", ask);
  }, [user]);

  return null;
}
