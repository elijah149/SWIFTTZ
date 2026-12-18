import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  Pencil,
  RefreshCw,
  Star,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { AdminPageHeader, EmptyState, Field, TableLoading } from "@/components/admin/AdminUI";
import { StatCard, adminInput, adminTextarea } from "@/components/admin/CatalogKit";
import {
  db,
  dbErrorMessage,
  type SimulationCategory,
  type SimulationFeedRow,
  type SimulationRow,
} from "@/lib/db";
import { tStatic, useI18n } from "@/lib/i18n";
import { SIM_CATEGORIES, SIM_CATEGORY, hostOf, parseSimUrl, simKey } from "@/lib/simulations";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

export const Route = createFileRoute("/admin/simulations")({
  head: () => ({
    meta: [
      { title: tStatic("Simulations — Admin — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SimulationsAdmin,
});

type Filter = "pending" | "approved" | "rejected" | "all";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "pending", label: "Zinasubiri" },
  { id: "approved", label: "Zimekubaliwa" },
  { id: "rejected", label: "Zimekataliwa" },
  { id: "all", label: "Zote" },
];

type Draft = Pick<
  SimulationRow,
  | "id"
  | "title"
  | "title_en"
  | "description"
  | "description_en"
  | "category"
  | "url"
  | "credit"
  | "credit_url"
  | "sort_order"
  | "kind"
  | "instructions"
  | "instructions_en"
>;

function SimulationsAdmin() {
  const { t } = useI18n();
  const [rows, setRows] = useState<SimulationFeedRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>("pending");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    const res = await db
      .from("simulation_feed")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1000);
    if (res.error) toast.error(dbErrorMessage(res.error, "Haikupakia."));
    setRows((res.data ?? []) as SimulationFeedRow[]);
    setLoading(false);
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  async function patch(id: string, values: Partial<SimulationRow>, ok: string) {
    const res = await db.from("simulations").update(values).eq("id", id);
    if (res.error) return void toast.error(dbErrorMessage(res.error, "Haikuhifadhiwa."));
    toast.success(t(ok));
    await load();
  }

  async function remove(id: string) {
    const res = await db.from("simulations").delete().eq("id", id);
    if (res.error) return void toast.error(dbErrorMessage(res.error, "Haikufutwa."));
    toast.success(t("Imefutwa."));
    await load();
  }

  async function saveDraft() {
    if (!draft) return;
    if (draft.title.trim().length < 3) return void toast.error(t("Andika jina (herufi 3+)."));
    let url = draft.url;
    let kind = draft.kind;
    if (draft.kind !== "builtin") {
      const p = parseSimUrl(draft.url ?? "");
      if (!p.ok) return void toast.error(t(p.error));
      url = p.url;
      kind = p.kind;
    }
    const credit_url = draft.credit_url?.trim() || null;
    if (credit_url && !/^https:\/\//i.test(credit_url))
      return void toast.error(t("Kiungo cha mtengenezaji kianze na https://"));
    await patch(
      draft.id,
      {
        title: draft.title.trim(),
        title_en: draft.title_en?.trim() || null,
        description: draft.description.trim(),
        description_en: draft.description_en?.trim() || null,
        category: draft.category,
        url,
        kind,
        credit: draft.credit?.trim() || null,
        credit_url,
        sort_order: draft.sort_order,
        instructions: draft.instructions?.trim() || null,
        instructions_en: draft.instructions_en?.trim() || null,
      },
      "Imesasishwa.",
    );
    setDraft(null);
  }

  const visible = rows.filter((r) => filter === "all" || r.status === filter);
  const count = (f: Filter) => rows.filter((r) => f === "all" || r.status === f).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Simulations")}
        description={t(
          "Kagua simulations zilizotumwa na watumiaji, zikubali au kataa, na chagua zitakazoonekana juu.",
        )}
        action={
          <Button variant="outline" onClick={() => void load()}>
            <RefreshCw /> {t("Pakia upya")}
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t("Zinasubiri")} value={count("pending")} />
        <StatCard label={t("Zimekubaliwa")} value={count("approved")} />
        <StatCard label={t("Bora (juu)")} value={rows.filter((r) => r.is_featured).length} />
      </div>

      {draft && (
        <section className="rounded-xl border border-primary/40 bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">{t("Hariri simulation")}</h2>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("Funga")}
              onClick={() => setDraft(null)}
            >
              <X />
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label={t("Jina (Kiswahili)")} htmlFor="sim-title">
              <input
                id="sim-title"
                className={adminInput}
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </Field>
            <Field label={t("Jina (Kiingereza, si lazima)")} htmlFor="sim-title-en">
              <input
                id="sim-title-en"
                className={adminInput}
                value={draft.title_en ?? ""}
                onChange={(e) => setDraft({ ...draft, title_en: e.target.value })}
              />
            </Field>
            <Field label={t("Maelezo (Kiswahili)")} htmlFor="sim-desc">
              <textarea
                id="sim-desc"
                rows={3}
                className={adminTextarea}
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              />
            </Field>
            <Field label={t("Maelezo (Kiingereza, si lazima)")} htmlFor="sim-desc-en">
              <textarea
                id="sim-desc-en"
                rows={3}
                className={adminTextarea}
                value={draft.description_en ?? ""}
                onChange={(e) => setDraft({ ...draft, description_en: e.target.value })}
              />
            </Field>
            {draft.kind !== "builtin" && (
              <Field label={t("Kiungo")} htmlFor="sim-url">
                <input
                  id="sim-url"
                  className={adminInput}
                  value={draft.url ?? ""}
                  onChange={(e) => setDraft({ ...draft, url: e.target.value })}
                />
              </Field>
            )}
            <Field label={t("Kundi")} htmlFor="sim-cat">
              <NiceSelect
                id="sim-cat"
                className={adminInput}
                value={draft.category}
                onChange={(e) =>
                  setDraft({ ...draft, category: e.target.value as SimulationCategory })
                }
              >
                {SIM_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {t(c.label)}
                  </option>
                ))}
              </NiceSelect>
            </Field>
            <Field label={t("Hatua za kufuata (Kiswahili, moja kwa mstari)")} htmlFor="sim-steps">
              <textarea
                id="sim-steps"
                rows={5}
                className={adminTextarea}
                value={draft.instructions ?? ""}
                onChange={(e) => setDraft({ ...draft, instructions: e.target.value })}
              />
            </Field>
            <Field label={t("Hatua za kufuata (Kiingereza)")} htmlFor="sim-steps-en">
              <textarea
                id="sim-steps-en"
                rows={5}
                className={adminTextarea}
                value={draft.instructions_en ?? ""}
                onChange={(e) => setDraft({ ...draft, instructions_en: e.target.value })}
              />
            </Field>
            <Field label={t("Mtengenezaji")} htmlFor="sim-credit">
              <input
                id="sim-credit"
                className={adminInput}
                value={draft.credit ?? ""}
                onChange={(e) => setDraft({ ...draft, credit: e.target.value })}
              />
            </Field>
            <Field label={t("Kiungo cha mtengenezaji")} htmlFor="sim-credit-url">
              <input
                id="sim-credit-url"
                className={adminInput}
                value={draft.credit_url ?? ""}
                placeholder="https://"
                onChange={(e) => setDraft({ ...draft, credit_url: e.target.value })}
              />
            </Field>
            <Field label={t("Mpangilio (namba ndogo kwanza)")} htmlFor="sim-sort">
              <input
                id="sim-sort"
                type="number"
                className={adminInput}
                value={draft.sort_order}
                onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) || 0 })}
              />
            </Field>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDraft(null)}>
              {t("Ghairi")}
            </Button>
            <Button onClick={() => void saveDraft()}>{t("Hifadhi")}</Button>
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm font-medium",
              filter === f.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border",
            )}
          >
            {t(f.label)} <span className="opacity-70">{count(f.id)}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <TableLoading rows={4} columns={4} />
      ) : visible.length === 0 ? (
        <EmptyState
          title={t("Hakuna simulation hapa.")}
          text={t("Simulations mpya zitaonekana hapa zikitumwa.")}
        />
      ) : (
        <ul className="space-y-3">
          {visible.map((r) => (
            <li key={r.id} className="rounded-xl border border-border bg-card p-4 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{r.title}</p>
                    <StatusPill status={r.status} />
                    {r.is_featured && (
                      <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-label="Bora" />
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t(SIM_CATEGORY[r.category].label)} · {r.kind}
                    {r.url && (
                      <>
                        {" · "}
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-primary hover:underline"
                        >
                          {hostOf(r.url)} <ExternalLink className="h-3 w-3" aria-hidden />
                        </a>
                      </>
                    )}
                    {" · "}
                    {t("na")} {r.submitter_name} · {new Date(r.created_at).toLocaleDateString()}
                  </p>
                  {r.description && (
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {r.description}
                    </p>
                  )}
                  {r.review_note && r.status === "rejected" && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-300">
                      {t("Sababu")}: {r.review_note}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-1">
                  <Button asChild variant="ghost" size="icon" aria-label={t("Angalia")}>
                    <Link to="/simulations/$simId" params={{ simId: simKey(r) }}>
                      <Eye />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t("Hariri")}
                    onClick={() => {
                      setDraft({
                        id: r.id,
                        title: r.title,
                        title_en: r.title_en,
                        description: r.description,
                        description_en: r.description_en,
                        category: r.category,
                        url: r.url,
                        credit: r.credit,
                        credit_url: r.credit_url,
                        sort_order: r.sort_order,
                        kind: r.kind,
                        instructions: r.instructions,
                        instructions_en: r.instructions_en,
                      });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={r.is_featured ? t("Ondoa kwenye bora") : t("Weka kwenye bora")}
                    onClick={() =>
                      void patch(
                        r.id,
                        { is_featured: !r.is_featured },
                        r.is_featured ? "Imeondolewa kwenye bora." : "Imewekwa kwenye bora.",
                      )
                    }
                  >
                    <Star className={cn(r.is_featured && "fill-amber-400 text-amber-500")} />
                  </Button>
                  <ConfirmDialog
                    title={t("Futa simulation hii?")}
                    description={t("Haitaonekana tena kwenye Maabara.")}
                    confirmLabel={t("Futa")}
                    onConfirm={() => remove(r.id)}
                    trigger={
                      <Button variant="ghost" size="icon" aria-label={t("Futa")}>
                        <Trash2 />
                      </Button>
                    }
                  />
                </div>
              </div>
              {r.status !== "approved" || filter === "pending" ? (
                <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3 sm:flex-row">
                  <input
                    className={cn(adminInput, "sm:flex-1")}
                    placeholder={t("Sababu ya kukataa (si lazima)")}
                    value={notes[r.id] ?? ""}
                    maxLength={500}
                    onChange={(e) => setNotes((n) => ({ ...n, [r.id]: e.target.value }))}
                  />
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      disabled={r.status === "rejected"}
                      onClick={() =>
                        void patch(
                          r.id,
                          {
                            status: "rejected",
                            review_note: notes[r.id]?.trim() || null,
                            is_featured: false,
                          },
                          "Imekataliwa.",
                        )
                      }
                    >
                      <XCircle /> {t("Kataa")}
                    </Button>
                    <Button
                      disabled={r.status === "approved"}
                      onClick={() =>
                        void patch(r.id, { status: "approved", review_note: null }, "Imekubaliwa.")
                      }
                    >
                      <CheckCircle2 /> {t("Kubali")}
                    </Button>
                  </div>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StatusPill({ status }: { status: SimulationRow["status"] }) {
  const { t } = useI18n();
  const map = {
    pending: ["Inasubiri", "bg-amber-500/15 text-amber-700 dark:text-amber-300"],
    approved: ["Imekubaliwa", "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"],
    rejected: ["Imekataliwa", "bg-red-500/10 text-red-600 dark:text-red-300"],
  } as const;
  const [label, cls] = map[status];
  return (
    <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", cls)}>
      {t(label)}
    </span>
  );
}
