import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, Inbox, Mail, RefreshCw, RotateCcw, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import {
  AdminPageHeader,
  EmptyState,
  SetupNotice,
  StatusBadge,
  TableLoading,
} from "@/components/admin/AdminUI";
import { useAuth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { EnquiryRow, EnquiryStatus } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/admin/enquiries")({
  component: AdminEnquiriesPage,
});

export function AdminEnquiriesPage() {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const [rows, setRows] = useState<EnquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [setupMissing, setSetupMissing] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [active, setActive] = useState<EnquiryRow | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await db
      .from("contact_inquiries")
      .select("id, name, email, message, status, handled_at, handled_by, admin_notes, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      const missing = /does not exist|42703|PGRST20[45]|schema cache/i.test(error.message);
      setSetupMissing(missing);
      if (!missing) toast.error(error.message);
    } else {
      setSetupMissing(false);
    }
    setRows((data ?? []) as EnquiryRow[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesQuery =
        !needle ||
        row.name.toLowerCase().includes(needle) ||
        row.email.toLowerCase().includes(needle) ||
        row.message.toLowerCase().includes(needle);
      const matchesStatus = statusFilter === "all" || row.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [rows, query, statusFilter]);

  const setStatus = async (row: EnquiryRow, status: EnquiryStatus) => {
    const { error } = await db
      .from("contact_inquiries")
      .update({
        status,
        handled_at: status === "handled" ? new Date().toISOString() : null,
        handled_by: status === "handled" ? (user?.id ?? null) : null,
      })
      .eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(
      status === "handled"
        ? t("Ujumbe umewekwa kama umeshughulikiwa.")
        : t("Ujumbe umefunguliwa tena."),
    );
    await load();
  };

  const remove = async (row: EnquiryRow) => {
    const { error } = await db.from("contact_inquiries").delete().eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(t("Ujumbe umeondolewa."));
    setActive(null);
    await load();
  };

  const saveNotes = async (row: EnquiryRow, notes: string) => {
    const { error } = await db
      .from("contact_inquiries")
      .update({ admin_notes: notes.trim() || null })
      .eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(t("Maelezo ya ndani yamehifadhiwa."));
    setActive({ ...row, admin_notes: notes.trim() || null });
    await load();
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Maombi na Maswali")}
        description={t(
          "Ujumbe wote kutoka kwenye ukurasa wa mawasiliano. Weka alama ya kushughulikiwa au uondoe.",
        )}
        action={
          <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
            <RefreshCw className={loading ? "animate-spin" : undefined} />
            {t("Sasisha")}
          </Button>
        }
      />

      {setupMissing ? (
        <SetupNotice
          text={t(
            "Jedwali la maombi halijakamilika. Endesha db/admin-and-projects.sql ili kuongeza hali ya kushughulikiwa na maelezo ya ndani.",
          )}
        />
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Tafuta jina, barua pepe au ujumbe...")}
            aria-label={t("Tafuta maombi")}
            className="pl-9"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as "all" | EnquiryStatus)}
        >
          <SelectTrigger className="w-[180px]" aria-label={t("Chuja kwa hali")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("Hali zote")}</SelectItem>
            <SelectItem value="new">{t("Mpya")}</SelectItem>
            <SelectItem value="handled">{t("Imeshughulikiwa")}</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="outline" className="h-9 px-3 text-xs">
          {filtered.length} / {rows.length}
        </Badge>
      </div>

      {loading ? (
        <TableLoading rows={5} columns={4} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={rows.length === 0 ? t("Hakuna maombi bado") : t("Hakuna ujumbe uliopatikana")}
          text={t("Ujumbe mpya kutoka kwenye fomu ya mawasiliano utaonekana hapa.")}
          icon={<Inbox className="h-6 w-6" />}
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("Mtumaji")}</TableHead>
                <TableHead>{t("Ujumbe")}</TableHead>
                <TableHead>{t("Hali")}</TableHead>
                <TableHead>{t("Imepokelewa")}</TableHead>
                <TableHead className="text-right">{t("Vitendo")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((row) => (
                <TableRow key={row.id} className="cursor-pointer" onClick={() => setActive(row)}>
                  <TableCell>
                    <p className="font-medium">{row.name}</p>
                    <p className="text-xs text-muted-foreground">{row.email}</p>
                  </TableCell>
                  <TableCell className="max-w-[360px]">
                    <p className="line-clamp-2 text-sm text-muted-foreground">{row.message}</p>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={row.status} />
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                    {formatDateTime(row.created_at, language)}
                  </TableCell>
                  <TableCell onClick={(event) => event.stopPropagation()}>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <ConfirmDialog
                        title={
                          row.status === "handled"
                            ? t("Fungua ujumbe tena?")
                            : t("Weka kama umeshughulikiwa?")
                        }
                        description={
                          row.status === "handled"
                            ? t("Ujumbe utarudi kwenye orodha ya maombi mapya.")
                            : t("Ujumbe utahifadhiwa kama umeshughulikiwa.")
                        }
                        confirmLabel={row.status === "handled" ? t("Fungua tena") : t("Weka alama")}
                        destructive={false}
                        onConfirm={() =>
                          setStatus(row, row.status === "handled" ? "new" : "handled")
                        }
                        trigger={
                          <Button type="button" size="sm" variant="outline">
                            {row.status === "handled" ? <RotateCcw /> : <Check />}
                            {row.status === "handled" ? t("Fungua") : t("Shughulikia")}
                          </Button>
                        }
                      />
                      <ConfirmDialog
                        title={t("Ondoa ujumbe?")}
                        description={t("Ujumbe huu utaondolewa kabisa na hauwezi kurejeshwa.")}
                        confirmLabel={t("Ondoa ujumbe")}
                        onConfirm={() => remove(row)}
                        trigger={
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 />
                            {t("Ondoa")}
                          </Button>
                        }
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <EnquiryDetail
        enquiry={active}
        onClose={() => setActive(null)}
        onSaveNotes={saveNotes}
        onToggleStatus={setStatus}
        onDelete={remove}
      />
    </div>
  );
}

function EnquiryDetail({
  enquiry,
  onClose,
  onSaveNotes,
  onToggleStatus,
  onDelete,
}: {
  enquiry: EnquiryRow | null;
  onClose: () => void;
  onSaveNotes: (row: EnquiryRow, notes: string) => Promise<void>;
  onToggleStatus: (row: EnquiryRow, status: EnquiryStatus) => Promise<void>;
  onDelete: (row: EnquiryRow) => Promise<void>;
}) {
  const { t, language } = useI18n();
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setNotes(enquiry?.admin_notes ?? "");
  }, [enquiry]);

  return (
    <Dialog open={enquiry !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        {enquiry ? (
          <>
            <DialogHeader>
              <DialogTitle className="font-display">{enquiry.name}</DialogTitle>
              <DialogDescription className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${enquiry.email}`}
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {enquiry.email}
                </a>
                <span>{formatDateTime(enquiry.created_at, language)}</span>
                <StatusBadge status={enquiry.status} />
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-lg border border-border bg-secondary/40 p-4 text-sm leading-relaxed">
              {enquiry.message}
            </div>

            <div className="space-y-2">
              <label htmlFor="enquiry-notes" className="text-sm font-medium">
                {t("Maelezo ya ndani")}
              </label>
              <Textarea
                id="enquiry-notes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={3}
                placeholder={t("Maelezo ya ndani kwa timu (hayaonekani kwa mteja).")}
              />
            </div>

            <DialogFooter className="flex-wrap gap-2 sm:justify-between">
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={busy}
                  onClick={() => {
                    setBusy(true);
                    void onToggleStatus(
                      enquiry,
                      enquiry.status === "handled" ? "new" : "handled",
                    ).finally(() => setBusy(false));
                  }}
                >
                  {enquiry.status === "handled" ? <RotateCcw /> : <Check />}
                  {enquiry.status === "handled" ? t("Fungua tena") : t("Weka alama")}
                </Button>
                <ConfirmDialog
                  title={t("Ondoa ujumbe?")}
                  description={t("Ujumbe huu utaondolewa kabisa na hauwezi kurejeshwa.")}
                  confirmLabel={t("Ondoa ujumbe")}
                  onConfirm={() => onDelete(enquiry)}
                  trigger={
                    <Button type="button" size="sm" variant="ghost" className="text-destructive">
                      <Trash2 />
                      {t("Ondoa")}
                    </Button>
                  }
                />
              </div>
              <Button
                type="button"
                size="sm"
                disabled={busy}
                onClick={() => {
                  setBusy(true);
                  void onSaveNotes(enquiry, notes).finally(() => setBusy(false));
                }}
              >
                {t("Hifadhi maelezo")}
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
