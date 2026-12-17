import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  Check,
  Lock,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
  UserPlus,
  UserX,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  Field,
  RoleBadge,
  SetupNotice,
  StatusBadge,
  TableLoading,
} from "@/components/admin/AdminUI";
import { useAuth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { ProfileRow, UserRole, UserRoleRow } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { createStaffAccount } from "@/lib/staff-accounts.functions";
import { createStaffSchema } from "@/lib/staff-accounts";

export const Route = createFileRoute("/admin/users")({
  component: AdminUsersPage,
});

type UserWithRoles = ProfileRow & { roles: UserRole[] };

const ROLE_OPTIONS: UserRole[] = ["admin", "staff", "student"];

const ROLE_LABEL: Record<UserRole, string> = {
  admin: "Admin",
  staff: "Mfanyakazi",
  student: "Mwanafunzi",
};

export function AdminUsersPage() {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const [users, setUsers] = useState<UserWithRoles[]>([]);
  const [loading, setLoading] = useState(true);
  const [setupMissing, setSetupMissing] = useState(false);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | UserRole>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [pendingRole, setPendingRole] = useState<{ user: UserWithRoles; role: UserRole } | null>(
    null,
  );
  const [roleBusy, setRoleBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const [profilesResult, rolesResult] = await Promise.all([
      db
        .from("profiles")
        .select(
          "id, full_name, phone, avatar_url, email, is_active, deactivated_at, deactivated_by, created_at, updated_at",
        )
        .order("created_at", { ascending: false }),
      db.from("user_roles").select("user_id, role"),
    ]);

    const missing = [profilesResult.error, rolesResult.error].some((error) =>
      /does not exist|42703|PGRST20[45]|schema cache/i.test(error?.message ?? ""),
    );
    setSetupMissing(missing);

    if (profilesResult.error && !missing) {
      toast.error(profilesResult.error.message);
    }

    const rolesByUser = new Map<string, UserRole[]>();
    for (const row of (rolesResult.data ?? []) as UserRoleRow[]) {
      const list = rolesByUser.get(row.user_id) ?? [];
      list.push(row.role);
      rolesByUser.set(row.user_id, list);
    }

    setUsers(
      ((profilesResult.data ?? []) as ProfileRow[]).map((profile) => ({
        ...profile,
        roles: rolesByUser.get(profile.id) ?? [],
      })),
    );
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return users.filter((row) => {
      const matchesQuery =
        !needle ||
        (row.full_name ?? "").toLowerCase().includes(needle) ||
        (row.email ?? "").toLowerCase().includes(needle) ||
        (row.phone ?? "").toLowerCase().includes(needle);
      const matchesRole = roleFilter === "all" || row.roles.includes(roleFilter);
      const matchesStatus =
        statusFilter === "all" || (statusFilter === "active" ? row.is_active : !row.is_active);
      return matchesQuery && matchesRole && matchesStatus;
    });
  }, [users, query, roleFilter, statusFilter]);

  const changeRole = async () => {
    if (!pendingRole) return;
    setRoleBusy(true);
    let error: { message: string } | null = null;
    try {
      ({ error } = await db.rpc("admin_set_user_role", {
        _user_id: pendingRole.user.id,
        _role: pendingRole.role,
      }));
    } catch (err) {
      error = { message: err instanceof Error ? err.message : String(err) };
    }
    setRoleBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(
      `${t("Jukumu la")} ${pendingRole.user.full_name ?? pendingRole.user.email ?? ""} ${t(
        "limebadilishwa kuwa",
      )} ${t(ROLE_LABEL[pendingRole.role])}.`,
    );
    setPendingRole(null);
    await load();
  };

  const setActive = async (target: UserWithRoles, active: boolean) => {
    const { error } = await db.rpc("admin_set_user_active", {
      _user_id: target.id,
      _active: active,
    });
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(
      `${target.full_name ?? target.email ?? ""} ${active ? t("amewashwa tena.") : t("amezimwa.")}`,
    );
    await load();
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Watumiaji na Majukumu")}
        description={t(
          "Tafuta watumiaji, badilisha jukumu kwa uthibitisho, na wasimamie akaunti za wafanyakazi.",
        )}
        action={
          <>
            <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
              <RefreshCw className={loading ? "animate-spin" : undefined} />
              {t("Sasisha")}
            </Button>
            <Button size="sm" onClick={() => setInviteOpen(true)}>
              <UserPlus />
              {t("Alika mfanyakazi")}
            </Button>
          </>
        }
      />

      {setupMissing ? (
        <SetupNotice
          text={t(
            "Jedwali la watumiaji halijakamilika. Endesha db/admin-and-projects.sql kwenye Supabase SQL Editor ili kuongeza barua pepe na hali ya akaunti.",
          )}
        />
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Tafuta jina, barua pepe au simu...")}
            aria-label={t("Tafuta watumiaji")}
            className="pl-9"
          />
        </div>
        <Select
          value={roleFilter}
          onValueChange={(value) => setRoleFilter(value as "all" | UserRole)}
        >
          <SelectTrigger className="w-[160px]" aria-label={t("Chuja kwa jukumu")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("Majukumu yote")}</SelectItem>
            {ROLE_OPTIONS.map((role) => (
              <SelectItem key={role} value={role}>
                {t(ROLE_LABEL[role])}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as "all" | "active" | "inactive")}
        >
          <SelectTrigger className="w-[160px]" aria-label={t("Chuja kwa hali")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("Hali zote")}</SelectItem>
            <SelectItem value="active">{t("Hai")}</SelectItem>
            <SelectItem value="inactive">{t("Imezimwa")}</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="outline" className="h-9 px-3 text-xs">
          {filtered.length} / {users.length}
        </Badge>
      </div>

      {loading ? (
        <TableLoading rows={6} columns={4} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={t("Hakuna watumiaji waliopatikana")}
          text={t("Badilisha utafutaji au vichujio, au alika mfanyakazi mpya.")}
          icon={<UserX className="h-6 w-6" />}
          action={
            <Button variant="outline" onClick={() => setInviteOpen(true)}>
              <UserPlus />
              {t("Alika mfanyakazi")}
            </Button>
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <Table className="block md:table">
            <TableHeader className="hidden md:table-header-group">
              <TableRow>
                <TableHead>{t("Mtumiaji")}</TableHead>
                <TableHead>{t("Jukumu")}</TableHead>
                <TableHead>{t("Hali")}</TableHead>
                <TableHead>{t("Alijiunga")}</TableHead>
                <TableHead className="text-right">{t("Vitendo")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="block md:table-row-group">
              {filtered.map((row) => {
                const isSelf = row.id === user?.id;
                const currentRole =
                  (["admin", "staff", "student"] as const).find((r) => row.roles.includes(r)) ??
                  row.roles[0] ??
                  null;
                const name = row.full_name?.trim() || row.email || t("Bila jina");
                return (
                  <TableRow
                    key={row.id}
                    className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 p-3 md:table-row md:p-0"
                  >
                    <TableCell className="col-span-2 p-0 md:p-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                          {name.slice(0, 1).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium">
                            {name}
                            {isSelf ? (
                              <span className="ml-2 text-xs font-normal text-muted-foreground">
                                ({t("wewe")})
                              </span>
                            ) : null}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {row.email ?? t("Barua pepe haipo")}
                          </p>
                          {row.phone ? (
                            <p className="truncate text-xs text-muted-foreground">{row.phone}</p>
                          ) : null}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="p-0 md:p-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {row.roles.length === 0 ? (
                          <span className="text-xs text-muted-foreground">
                            {t("Hakuna jukumu")}
                          </span>
                        ) : (
                          row.roles.map((role) => <RoleBadge key={role} role={role} />)
                        )}
                        {isSelf ? (
                          <Lock
                            className="h-3.5 w-3.5 text-muted-foreground"
                            aria-label={t("Hauwezi kubadilisha jukumu lako")}
                          />
                        ) : null}
                      </div>
                    </TableCell>
                    <TableCell className="p-0 text-right md:p-2 md:text-left">
                      <StatusBadge status={row.is_active ? "active" : "inactive"} />
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-sm text-muted-foreground md:table-cell">
                      {formatDate(row.created_at, language)}
                    </TableCell>
                    <TableCell className="col-span-2 p-0 md:p-2">
                      <div className="flex flex-wrap items-center gap-2 md:justify-end">
                        <Select
                          value={currentRole ?? ""}
                          disabled={isSelf || roleBusy}
                          onValueChange={(value) => {
                            if (value !== currentRole) {
                              setPendingRole({ user: row, role: value as UserRole });
                            }
                          }}
                        >
                          <SelectTrigger
                            className="h-8 w-[130px] text-xs"
                            aria-label={t("Badilisha jukumu")}
                            title={
                              isSelf ? t("Hauwezi kubadilisha jukumu lako mwenyewe") : undefined
                            }
                          >
                            <SelectValue placeholder={t("Weka jukumu")} />
                          </SelectTrigger>
                          <SelectContent>
                            {ROLE_OPTIONS.map((role) => (
                              <SelectItem
                                key={role}
                                value={role}
                                disabled={isSelf && role !== "admin"}
                              >
                                {t(ROLE_LABEL[role])}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        <ConfirmDialog
                          title={row.is_active ? t("Zima akaunti?") : t("Washa akaunti?")}
                          description={
                            row.is_active
                              ? `${name} ${t(
                                  "hataweza kuandika maudhui wala kuingia kwenye vitendo vya usimamizi hadi utakapomwashia tena.",
                                )}`
                              : `${name} ${t("ataweza kuingia na kutumia akaunti yake tena.")}`
                          }
                          confirmLabel={row.is_active ? t("Zima akaunti") : t("Washa akaunti")}
                          destructive={row.is_active}
                          onConfirm={() => setActive(row, !row.is_active)}
                          trigger={
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              disabled={isSelf}
                              title={isSelf ? t("Hauwezi kuzima akaunti yako") : undefined}
                            >
                              {row.is_active ? <UserX /> : <UserCheck />}
                              {row.is_active ? t("Zima") : t("Washa")}
                            </Button>
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      <AlertDialog
        open={pendingRole !== null}
        onOpenChange={(open) => {
          if (!open && !roleBusy) setPendingRole(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("Badilisha jukumu?")}</AlertDialogTitle>
            <AlertDialogDescription>
              {pendingRole
                ? `${t("Jukumu la")} ${
                    pendingRole.user.full_name ?? pendingRole.user.email ?? ""
                  } ${t("litakuwa")} ${t(ROLE_LABEL[pendingRole.role])}. ${t(
                    "Jukumu la sasa litabadilishwa.",
                  )}`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={roleBusy}>{t("Ghairi")}</AlertDialogCancel>
            <AlertDialogAction
              disabled={roleBusy}
              onClick={(event) => {
                event.preventDefault();
                void changeRole();
              }}
            >
              {roleBusy ? t("Inabadilisha...") : t("Thibitisha")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <InviteStaffDialog
        open={inviteOpen}
        onOpenChange={setInviteOpen}
        onCreated={() => void load()}
      />
    </div>
  );
}

function InviteStaffDialog({
  open,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}) {
  const { t } = useI18n();
  const create = useServerFn(createStaffAccount);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) nextErrors["fullName"] = t("Jaza jina kamili.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors["email"] = t("Weka barua pepe sahihi.");
    }
    if (form.password.length < 8) {
      nextErrors["password"] = t("Nenosiri lihitaji herufi 8 au zaidi.");
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error(t("Kagua sehemu zilizowekwa alama."));
      return;
    }
    const parsed = createStaffSchema.safeParse(form);
    if (!parsed.success) {
      toast.error(t("Data ya fomu si sahihi."));
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      const result = await create({ data: parsed.data });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success(`${t("Akaunti ya mfanyakazi imetengenezwa:")} ${result.email}`);
      setForm({ fullName: "", email: "", phone: "", password: "" });
      onCreated();
      onOpenChange(false);
    } catch (err) {
      const reason = err instanceof Error ? err.message : "";
      toast.error(
        reason
          ? `${t("Imeshindwa kutengeneza akaunti.")} ${reason}`
          : t("Imeshindwa kutengeneza akaunti."),
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !busy && onOpenChange(next)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">{t("Alika mfanyakazi")}</DialogTitle>
          <DialogDescription>
            {t(
              "Tengeneza akaunti ya mfanyakazi. Atatumia barua pepe na nenosiri hili kuingia kupitia ukurasa wa wafanyakazi.",
            )}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("Jina kamili")} htmlFor="invite-name" error={errors["fullName"]}>
              <Input
                id="invite-name"
                value={form.fullName}
                onChange={(event) => setForm({ ...form, fullName: event.target.value })}
                autoComplete="name"
              />
            </Field>
            <Field label={t("Barua pepe")} htmlFor="invite-email" error={errors["email"]}>
              <Input
                id="invite-email"
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                autoComplete="email"
              />
            </Field>
            <Field label={t("Simu (si lazima)")} htmlFor="invite-phone">
              <Input
                id="invite-phone"
                value={form.phone}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
                autoComplete="tel"
              />
            </Field>
            <Field
              label={t("Nenosiri la mwanzo")}
              htmlFor="invite-password"
              error={errors["password"]}
              hint={t("Herufi 8 au zaidi.")}
            >
              <Input
                id="invite-password"
                type="text"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                autoComplete="new-password"
              />
            </Field>
          </div>
          <p className="flex items-start gap-2 rounded-lg bg-secondary/60 p-3 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            {t(
              "Akaunti hii itapewa jukumu la mfanyakazi na itaondolewa kwenye orodha ya wanafunzi.",
            )}
          </p>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={busy}
            >
              {t("Ghairi")}
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? <Check className="animate-pulse" /> : <UserPlus />}
              {busy ? t("Inatengeneza...") : t("Tengeneza akaunti")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
