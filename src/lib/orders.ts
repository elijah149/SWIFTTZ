import { useCallback, useEffect, useState } from "react";
import { rpc } from "@/lib/classroom";

export type Order = {
  id: string;
  service_title: string;
  request_type: "service" | "quote";
  message: string;
  budget: string | null;
  timeline: string | null;
  status: "new" | "handled";
  created_at: string;
};

/** Fired after an order is placed or read, so the header dot updates at once. */
export const ORDERS_EVENT = "orders-changed";

const key = (userId: string) => `orders-seen:${userId}`;

export function readSeen(userId: string): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(key(userId)) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

export function markSeen(userId: string, orders: Order[]) {
  try {
    localStorage.setItem(
      key(userId),
      JSON.stringify(Object.fromEntries(orders.map((o) => [o.id, o.status]))),
    );
  } catch {
    // storage unavailable
  }
  window.dispatchEvent(new Event(ORDERS_EVENT));
}

/** True when there is an order, or a status change, the user has not opened yet. */
export function useUnseenOrders(userId: string | undefined) {
  const [unseen, setUnseen] = useState(false);

  const check = useCallback(async () => {
    if (!userId) return setUnseen(false);
    const { data, error } = await rpc<Order[]>("my_orders");
    if (error) return;
    const seen = readSeen(userId);
    setUnseen((data ?? []).some((o) => seen[o.id] !== o.status));
  }, [userId]);

  useEffect(() => {
    void check();
    const run = () => void check();
    const timer = window.setInterval(run, 60_000);
    window.addEventListener(ORDERS_EVENT, run);
    window.addEventListener("focus", run);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener(ORDERS_EVENT, run);
      window.removeEventListener("focus", run);
    };
  }, [check]);

  return unseen;
}
