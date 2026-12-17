import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Eye, EyeOff, Pencil, Plus, RefreshCw, Search, Star, Trash2, Wrench } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  ImageThumb,
  SetupNotice,
  StatusBadge,
  TableLoading,
} from "@/components/admin/AdminUI";
import { asImages, BUCKETS, db } from "@/lib/db";
import type { ContentStatus, ProjectRow } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { deleteUploadedImages } from "@/lib/image-upload";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/admin/projects/")({
  component: AdminProjectsPage,
});

export function AdminProjectsPage() {
  const { t, language } = useI18n();
  const [rows, setRows] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [setupMissing, setSetupMissing] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ContentStatus>("all");

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await db
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      const missing = /does not exist|42P01|PGRST205|schema cache/i.test(error.message);
      setSetupMissing(missing);
      if (!missing) toast.error(error.message);
    } else {
      setSetupMissing(false);
    }
    setRows((data ?? []) as ProjectRow[]);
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
        row.title.toLowerCase().includes(needle) ||
        row.slug.toLowerCase().includes(needle) ||
        (row.category ?? "").toLowerCase().includes(needle);
      const matchesStatus = statusFilter === "all" || row.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [rows, query, statusFilter]);

  const togglePublished = async (row: ProjectRow) => {
    const next: ContentStatus = row.status === "published" ? "draft" : "published";
    const { error } = await db.from("projects").update({ status: next }).eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(next === "published" ? t("Mradi umechapishwa.") : t("Mradi umefichwa."));
    await load();
  };

  const remove = async (row: ProjectRow) => {
    const { error } = await db.from("projects").delete().eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    const paths = [
      row.cover_image ?? "",
      ...asImages(row.images).map((image) => image.path),
    ].filter((path) => path.length > 0);
    try {
      await deleteUploadedImages(BUCKETS.projects, paths);
    } catch {
      // The row is already gone; orphaned files are harmless.
    }
    toast.success(t("Mradi umeondolewa."));
    await load();
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Miradi")}
        description={t(
          "Unda na uhariri miradi, vipengele vyake na picha nyingi. Machapisho yanaonekana kwenye ukurasa wa umma.",
        )}
        action={
          <>
            <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
              <RefreshCw className={loading ? "animate-spin" : undefined} />
              {t("Sasisha")}
            </Button>
            <Button asChild size="sm">
              <Link to="/admin/projects/$projectId" params={{ projectId: "new" }}>
                <Plus />
                {t("Mradi mpya")}
              </Link>
            </Button>
          </>
        }
      />

      {setupMissing ? (
        <SetupNotice
          text={t(
            "Jedwali la miradi halijapatikana. Endesha db/admin-and-projects.sql kwenye Supabase SQL Editor kisha sasisha.",
          )}
        />
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Tafuta mradi...")}
            aria-label={t("Tafuta miradi")}
            className="pl-9"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as "all" | ContentStatus)}
        >
          <SelectTrigger className="w-[170px]" aria-label={t("Chuja kwa hali")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("Hali zote")}</SelectItem>
            <SelectItem value="published">{t("Imechapishwa")}</SelectItem>
            <SelectItem value="draft">{t("Rasimu")}</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="outline" className="h-9 px-3 text-xs">
          {filtered.length} / {rows.length}
        </Badge>
      </div>

      {loading ? (
        <TableLoading rows={5} columns={5} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={rows.length === 0 ? t("Hakuna miradi bado") : t("Hakuna mradi uliopatikana")}
          text={
            rows.length === 0
              ? t("Anza kwa kuunda mradi wa kwanza na uichapishe kwenye tovuti.")
              : t("Badilisha utafutaji au kichujio cha hali.")
          }
          icon={<Wrench className="h-6 w-6" />}
          action={
            <Button asChild>
              <Link to="/admin/projects/$projectId" params={{ projectId: "new" }}>
                <Plus />
                {t("Mradi mpya")}
              </Link>
            </Button>
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("Mradi")}</TableHead>
                <TableHead>{t("Kategoria")}</TableHead>
                <TableHead>{t("Hali")}</TableHead>
                <TableHead>{t("Imesasishwa")}</TableHead>
                <TableHead className="text-right">{t("Vitendo")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <ImageThumb
                        bucket={BUCKETS.projects}
                        path={row.cover_image}
                        alt={row.title}
                        className="h-11 w-16 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 truncate font-medium">
                          {row.title}
                          {row.featured ? (
                            <Star
                              className="h-3.5 w-3.5 fill-primary text-primary"
                              aria-label={t("Iliyochaguliwa")}
                            />
                          ) : null}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">/{row.slug}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {asImages(row.images).length} {t("picha")} ·{" "}
                          {Array.isArray(row.components) ? row.components.length : 0}{" "}
                          {t("vipengele")}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {row.category ?? "—"}
                    {row.difficulty ? (
                      <span className="block text-xs">{row.difficulty}</span>
                    ) : null}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={row.status} />
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                    {formatDateTime(row.updated_at, language)}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <Button asChild size="sm" variant="outline">
                        <Link to="/admin/projects/$projectId" params={{ projectId: row.id }}>
                          <Pencil />
                          {t("Hariri")}
                        </Link>
                      </Button>
                      <ConfirmDialog
                        title={
                          row.status === "published" ? t("Ficha mradi?") : t("Chapisha mradi?")
                        }
                        description={
                          row.status === "published"
                            ? t(
                                "Mradi utaondolewa kwenye ukurasa wa umma hadi utakapouchapisha tena.",
                              )
                            : t("Mradi utaonekana kwa wageni kwenye ukurasa wa miradi.")
                        }
                        confirmLabel={
                          row.status === "published" ? t("Ficha mradi") : t("Chapisha mradi")
                        }
                        destructive={row.status === "published"}
                        onConfirm={() => togglePublished(row)}
                        trigger={
                          <Button type="button" size="sm" variant="outline">
                            {row.status === "published" ? <EyeOff /> : <Eye />}
                            {row.status === "published" ? t("Ficha") : t("Chapisha")}
                          </Button>
                        }
                      />
                      <ConfirmDialog
                        title={t("Ondoa mradi?")}
                        description={`${t("Mradi")} "${row.title}" ${t(
                          "utaondolewa kabisa pamoja na picha zake.",
                        )}`}
                        confirmLabel={t("Ondoa mradi")}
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
    </div>
  );
}
