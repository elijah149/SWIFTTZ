import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { rpc } from "@/lib/classroom";
import { tStatic, useI18n } from "@/lib/i18n";

type Order = {
  id: string;
  service_title: string;
  request_type: "service" | "quote";
  message: string;
  budget: string | null;
  timeline: string | null;
  status: "new" | "handled";
  created_at: string;
};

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

  const load = useCallback(async () => {
    setFailed(false);
    const { data, error } = await rpc<Order[]>("my_orders");
    if (error) setFailed(true);
    else setOrders(data ?? []);
  }, []);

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
            {orders.map((o) => (
              <li key={o.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="font-semibold">{t(o.service_title)}</h2>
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
