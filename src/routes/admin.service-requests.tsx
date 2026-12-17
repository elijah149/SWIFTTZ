import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, CheckCircle2, Mail, Phone, RefreshCw, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { AdminPageHeader, EmptyState, TableLoading } from "@/components/admin/AdminUI";
import { StatCard, adminTextarea } from "@/components/admin/CatalogKit";
import { useAuth } from "@/lib/auth";
import { db, dbErrorMessage, type ServiceRequestRow } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { tStatic, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/service-requests")({
  head: () => ({
    meta: [
      { title: tStatic("Maombi ya Huduma — Admin — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ServiceRequestsPage,
});

function ServiceRequestsPage() {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const [rows, setRows] = useState<ServiceRequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"new" | "handled" | "all">("new");
  const [notes, setNotes] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error: err } = await db
      .from("service_requests")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (err) setError(dbErrorMessage(err, "Maombi hayakupakia."));
    else {
      setError(null);
      setRows((data ?? []) as ServiceRequestRow[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function setHandled(row: ServiceRequestRow, handled: boolean) {
    const patch: Partial<ServiceRequestRow> = {
      status: handled ? "handled" : "new",
      handled_at: handled ? new Date().toISOString() : null,
      handled_by: handled ? (user?.id ?? null) : null,
      admin_notes: (notes[row.id] ?? row.admin_notes ?? "").trim() || null,
    };
    const { error: err } = await db.from("service_requests").update(patch).eq("id", row.id);
    if (err) {
      toast.error(dbErrorMessage(err, "Haikuhifadhiwa."));
      return;
    }
    setRows((current) => current.map((r) => (r.id === row.id ? { ...r, ...patch } : r)));
  }

  async function remove(row: ServiceRequestRow) {
    const { error: err } = await db.from("service_requests").delete().eq("id", row.id);
    if (err) toast.error(dbErrorMessage(err, "Halikufutwa."));
    else setRows((current) => current.filter((r) => r.id !== row.id));
  }

  const visible = rows.filter((r) => filter === "all" || r.status === filter);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Maombi ya Huduma")}
        description={t("Maombi ya huduma na maombi ya bei (quotes) kutoka kurasa za huduma.")}
        action={
          <>
            <Button variant="outline" asChild>
              <Link to="/admin/services">
                <ArrowLeft /> {t("Huduma")}
              </Link>
            </Button>
            <Button variant="outline" onClick={() => void load()}>
              <RefreshCw /> {t("Pakia upya")}
            </Button>
          </>
        }
      />
      <div className="grid grid-cols-3 gap-3">
        <StatCard
          label={t("Mapya")}
          value={rows.filter((r) => r.status === "new").length}
          active={filter === "new"}
          onClick={() => setFilter("new")}
        />
        <StatCard
          label={t("Yameshughulikiwa")}
          value={rows.filter((r) => r.status === "handled").length}
          active={filter === "handled"}
          onClick={() => setFilter("handled")}
        />
        <StatCard
          label={t("Yote")}
          value={rows.length}
          active={filter === "all"}
          onClick={() => setFilter("all")}
        />
      </div>

      {error ? (
        <EmptyState title={t("Maombi hayakupakia")} text={error} />
      ) : loading ? (
        <TableLoading rows={4} columns={3} />
      ) : visible.length === 0 ? (
        <EmptyState
          title={t("Hakuna maombi hapa")}
          text={t("Maombi mapya yataonekana hapa wateja wakituma.")}
        />
      ) : (
        <ul className="space-y-4">
          {visible.map((row) => (
            <li
              key={row.id}
              className={cn(
                "rounded-xl border bg-card p-5",
                row.status === "new" ? "border-primary/50" : "border-border opacity-90",
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                        row.request_type === "quote"
                          ? "bg-violet-500/15 text-violet-700 dark:text-violet-300"
                          : "bg-primary/15 text-primary",
                      )}
                    >
                      {row.request_type === "quote" ? "Get a Quote" : "Request a Service"}
                    </span>
                    <span className="text-sm font-semibold">{row.service_title}</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-semibold">{row.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {row.organization ? `${row.organization} · ` : ""}
                    {formatDateTime(row.created_at, language)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={`mailto:${row.email}?subject=${encodeURIComponent(`SwiftTech Tz — ${row.service_title}`)}`}
                    >
                      <Mail /> {row.email}
                    </a>
                  </Button>
                  {row.phone && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={`tel:${row.phone}`}>
                        <Phone /> {row.phone}
                      </a>
                    </Button>
                  )}
                </div>
              </div>
              <p className="mt-4 whitespace-pre-line rounded-lg bg-secondary/50 p-3 text-sm">
                {row.message}
              </p>
              {(row.budget || row.timeline) && (
                <p className="mt-2 text-sm text-muted-foreground">
                  {row.budget ? `${t("Bajeti")}: ${row.budget}` : ""}
                  {row.budget && row.timeline ? " · " : ""}
                  {row.timeline ? `${t("Muda")}: ${row.timeline}` : ""}
                </p>
              )}
              <textarea
                rows={2}
                placeholder={t("Maelezo ya ndani (admin)")}
                value={notes[row.id] ?? row.admin_notes ?? ""}
                onChange={(e) => setNotes({ ...notes, [row.id]: e.target.value })}
                className={cn(adminTextarea, "mt-3")}
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {row.status === "new" ? (
                  <Button size="sm" onClick={() => void setHandled(row, true)}>
                    <CheckCircle2 /> {t("Weka kuwa limeshughulikiwa")}
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => void setHandled(row, false)}>
                    <RotateCcw /> {t("Rudisha kuwa jipya")}
                  </Button>
                )}
                <ConfirmDialog
                  trigger={
                    <Button size="sm" variant="ghost" className="text-destructive">
                      <Trash2 /> {t("Futa")}
                    </Button>
                  }
                  title={t("Futa ombi?")}
                  description={`${row.name} — ${row.service_title}`}
                  confirmLabel={t("Futa")}
                  onConfirm={() => remove(row)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
