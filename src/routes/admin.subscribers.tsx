import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Copy, Download, RefreshCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { AdminPageHeader, EmptyState, TableLoading } from "@/components/admin/AdminUI";
import { StatCard } from "@/components/admin/CatalogKit";
import { db, dbErrorMessage, type NewsletterSubscriberRow } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { tStatic, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/admin/subscribers")({
  head: () => ({
    meta: [
      { title: tStatic("Wanaojiandikisha — Admin — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SubscribersPage,
});

function SubscribersPage() {
  const { t, language } = useI18n();
  const [rows, setRows] = useState<NewsletterSubscriberRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error: err } = await db
      .from("newsletter_subscribers")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5000);
    if (err) setError(dbErrorMessage(err, "Orodha haikupakia."));
    else {
      setError(null);
      setRows((data ?? []) as NewsletterSubscriberRow[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(rows.map((r) => r.email).join(", "));
      toast.success(t("Barua pepe zimenakiliwa."));
    } catch {
      toast.error(t("Imeshindikana kunakili."));
    }
  }

  function exportCsv() {
    const lines = [["email", "language", "source", "created_at"].join(",")].concat(
      rows.map((r) =>
        [r.email, r.language, r.source ?? "", r.created_at]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(","),
      ),
    );
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "swifttech-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function remove(row: NewsletterSubscriberRow) {
    const { error: err } = await db.from("newsletter_subscribers").delete().eq("id", row.id);
    if (err) toast.error(dbErrorMessage(err, "Imeshindikana."));
    else {
      toast.success(t("Imefutwa."));
      await load();
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Wanaojiandikisha")}
        description={t(
          "Watu walioweka barua pepe zao kwenye ukurasa wa mwanzo kupokea habari za vifaa, kits na kozi mpya.",
        )}
        action={
          <>
            <Button variant="outline" onClick={() => void load()}>
              <RefreshCw /> {t("Pakia upya")}
            </Button>
            <Button variant="outline" disabled={rows.length === 0} onClick={() => void copyAll()}>
              <Copy /> {t("Nakili barua pepe")}
            </Button>
            <Button disabled={rows.length === 0} onClick={exportCsv}>
              <Download /> {t("Pakua CSV")}
            </Button>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t("Wote")} value={rows.length} />
        <StatCard
          label={t("Wiki hii")}
          value={rows.filter((r) => new Date(r.created_at).getTime() > weekAgo).length}
        />
        <StatCard
          label={t("Wanaopendelea Kiingereza")}
          value={rows.filter((r) => r.language === "en").length}
        />
      </div>
      {error ? (
        <p className="rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
          {error}
        </p>
      ) : loading ? (
        <TableLoading rows={4} columns={3} />
      ) : rows.length === 0 ? (
        <EmptyState
          title={t("Bado hakuna aliyejiandikisha")}
          text={t("Fomu iko kwenye sehemu ya 'Uwe wa kwanza kujua' ya ukurasa wa mwanzo.")}
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">{t("Barua pepe")}</th>
                <th className="px-4 py-3">{t("Lugha")}</th>
                <th className="px-4 py-3">{t("Tarehe")}</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3 font-medium">{r.email}</td>
                  <td className="px-4 py-3 uppercase">{r.language}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {formatDateTime(r.created_at, language)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <ConfirmDialog
                      trigger={
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          aria-label={t("Futa")}
                        >
                          <Trash2 />
                        </Button>
                      }
                      title={t("Ondoa kwenye orodha?")}
                      description={r.email}
                      confirmLabel={t("Futa")}
                      onConfirm={() => remove(r)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
