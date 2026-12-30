import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { rpc } from "@/lib/classroom";
import { db } from "@/lib/db";
import { markSeen, readSeen, type Order } from "@/lib/orders";
import { tStatic, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/my-orders")({
  head: () => ({
    meta: [{ title: tStatic("Oda zangu — SwiftTech Tz") }, { name: "robots", content: "noindex" }],
  }),
  component: MyOrdersPage,
});

function MyOrdersPage() {
  const { t, language } = useI18n();
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [fresh, setFresh] = useState<string[]>([]);
  const [titles, setTitles] = useState<Record<string, string>>({});

  useEffect(() => {
    void db
      .from("services")
      .select("title, title_en")
      .then(({ data }) => {
        const rows = (data ?? []) as { title: string; title_en: string | null }[];
        setTitles(Object.fromEntries(rows.map((r) => [r.title, r.title_en || r.title])));
      });
  }, []);

  const load = useCallback(async () => {
    setFailed(false);
    const { data, error } = await rpc<Order[]>("my_orders");
    if (error) setFailed(true);
    else {
      const list = data ?? [];
      if (user) {
        const seen = readSeen(user.id);
        setFresh(list.filter((o) => seen[o.id] !== o.status).map((o) => o.id));
        markSeen(user.id, list);
      }
      setOrders(list);
    }
  }, [user]);

  useEffect(() => {
    setOrders(null);
    if (user) void load();
  }, [user, load]);

  const newOrder = (
    <Button asChild>
      <Link to="/services/$slug" params={{ slug: "components-equipment-sourcing" }} hash="request">
        {t("Omba vifaa")}
      </Link>
    </Button>
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="flex items-center gap-3 font-display text-3xl font-bold">
        <PackageSearch className="h-8 w-8 text-primary" aria-hidden /> {t("Oda zangu")}
      </h1>

      {loading ? null : !user ? (
        <div className="mt-6 space-y-4">
          <p className="text-muted-foreground">{t("Ingia ili uone oda zako.")}</p>
          <Button asChild>
            <Link to="/login">{t("Ingia")}</Link>
          </Button>
        </div>
      ) : failed ? (
        <div className="mt-6 space-y-4">
          <p className="text-muted-foreground">{t("Imeshindikana kupakia oda zako.")}</p>
          <Button onClick={() => void load()}>{t("Jaribu tena")}</Button>
        </div>
      ) : orders === null ? (
        <div className="mt-6 h-32 animate-pulse rounded-2xl bg-secondary" />
      ) : orders.length === 0 ? (
        <div className="mt-6 space-y-4">
          <p className="text-muted-foreground">{t("Bado hujaagiza kitu.")}</p>
          {newOrder}
        </div>
      ) : (
        <>
          <ul className="my-6 space-y-4">
            {orders.map((o, i) => (
              <li key={o.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                      {t("Oda")} #{orders.length - i}
                      {fresh.includes(o.id) && (
                        <span
                          className="ml-2 inline-block h-2 w-2 rounded-full bg-red-500"
                          aria-label={t("mpya")}
                        />
                      )}
                    </p>
                    <h2 className="mt-1 font-semibold">
                      {language === "en"
                        ? (titles[o.service_title] ?? t(o.service_title))
                        : o.service_title}
                    </h2>
                  </div>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
                    {o.status === "handled" ? t("Imeshughulikiwa") : t("Imepokelewa")}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(o.created_at).toLocaleDateString(
                    language === "en" ? "en-GB" : "sw-TZ",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    },
                  )}
                  {" · "}
                  {o.request_type === "quote" ? t("Omba Bei") : t("Omba Huduma")}
                </p>
                <p className="mt-3 whitespace-pre-wrap break-words text-sm">{o.message}</p>
              </li>
            ))}
          </ul>
          {newOrder}
        </>
      )}
    </div>
  );
}
