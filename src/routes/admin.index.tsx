import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState, type ComponentType, type ReactNode } from "react";
import {
  BookOpen,
  ChevronRight,
  Inbox,
  MessagesSquare,
  Package,
  RefreshCw,
  ServerCog,
  ShieldCheck,
  ShoppingBag,
  UserCog,
  Users,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminPageHeader, EmptyState, SetupNotice, StatusBadge } from "@/components/admin/AdminUI";
import { db } from "@/lib/db";
import type { EnquiryRow, UserRole } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { tStatic, useI18n } from "@/lib/i18n";
import { isMissingTableMessage } from "@/lib/supabase-setup";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

type Counts = {
  users: number;
  admins: number;
  staff: number;
  students: number;
  projects: number;
  publishedProjects: number;
  products: number;
  services: number;
  courses: number;
  newEnquiries: number;
  discussions: number;
};

const EMPTY_COUNTS: Counts = {
  users: 0,
  admins: 0,
  staff: 0,
  students: 0,
  projects: 0,
  publishedProjects: 0,
  products: 0,
  services: 0,
  courses: 0,
  newEnquiries: 0,
  discussions: 0,
};

function AdminDashboard() {
  const { t, language } = useI18n();
  const [counts, setCounts] = useState<Counts>(EMPTY_COUNTS);
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [missingTables, setMissingTables] = useState<string[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    const [
      profiles,
      roles,
      projectsAll,
      projectsPublished,
      products,
      services,
      courses,
      enquiriesNew,
      enquiriesRecent,
      discussions,
    ] = await Promise.all([
      db.from("profiles").select("id", { count: "exact", head: true }),
      db.from("user_roles").select("role"),
      db.from("projects").select("id", { count: "exact", head: true }),
      db.from("projects").select("id", { count: "exact", head: true }).eq("status", "published"),
      db.from("products").select("id", { count: "exact", head: true }),
      db.from("services").select("id", { count: "exact", head: true }),
      db.from("courses").select("id", { count: "exact", head: true }),
      db.from("contact_inquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
      db
        .from("contact_inquiries")
        .select("id, name, email, message, status, handled_at, handled_by, admin_notes, created_at")
        .order("created_at", { ascending: false })
        .limit(5),
      db.from("discussions").select("id", { count: "exact", head: true }),
    ]);

    const results: { table: string; error: { message: string } | null }[] = [
      { table: "profiles", error: profiles.error },
      { table: "user_roles", error: roles.error },
      { table: "projects", error: projectsAll.error },
      { table: "projects", error: projectsPublished.error },
      { table: "products", error: products.error },
      { table: "services", error: services.error },
      { table: "courses", error: courses.error },
      { table: "contact_inquiries", error: enquiriesNew.error },
      { table: "contact_inquiries", error: enquiriesRecent.error },
      { table: "discussions", error: discussions.error },
    ];

    const missing = [
      ...new Set(
        results
          .filter((result) => isMissingTableMessage(result.error?.message))
          .map((result) => result.table),
      ),
    ];
    setMissingTables(missing);

    const errors = results.flatMap((result) => (result.error ? [result.error] : []));
    if (errors.length > 0 && missing.length === 0) {
      toast.error(errors[0]?.message ?? tStatic("Imeshindwa kupakia takwimu."));
    }

    const roleRows = (roles.data ?? []) as { role: UserRole }[];
    const countRole = (role: UserRole) => roleRows.filter((row) => row.role === role).length;

    setCounts({
      users: profiles.count ?? 0,
      admins: countRole("admin"),
      staff: countRole("staff"),
      students: countRole("student"),
      projects: projectsAll.count ?? 0,
      publishedProjects: projectsPublished.count ?? 0,
      products: products.count ?? 0,
      services: services.count ?? 0,
      courses: courses.count ?? 0,
      newEnquiries: enquiriesNew.count ?? 0,
      discussions: discussions.count ?? 0,
    });
    setEnquiries((enquiriesRecent.data ?? []) as EnquiryRow[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const userCards = [
    { label: "Watumiaji wote", value: counts.users, icon: Users, to: "/admin/users" },
    { label: "Admin", value: counts.admins, icon: ShieldCheck, to: "/admin/users" },
    { label: "Wafanyakazi", value: counts.staff, icon: UserCog, to: "/admin/users" },
    { label: "Wanafunzi", value: counts.students, icon: Users, to: "/admin/users" },
  ];

  const contentCards = [
    {
      label: "Miradi",
      value: counts.projects,
      hint: `${counts.publishedProjects} ${t("imechapishwa")}`,
      icon: Wrench,
      to: "/admin/projects",
    },
    { label: "Bidhaa", value: counts.products, icon: ShoppingBag, to: "/admin/products" },
    { label: "Huduma", value: counts.services, icon: ServerCog, to: "/admin/services" },
    { label: "Kozi za Academy", value: counts.courses, icon: BookOpen, to: "/admin/courses" },
    { label: "Maombi mapya", value: counts.newEnquiries, icon: Inbox, to: "/admin/enquiries" },
    {
      label: "Majadiliano",
      value: counts.discussions,
      icon: MessagesSquare,
      to: "/admin/moderation",
    },
  ];

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title={t("Dashibodi")}
        description={t("Muhtasari wa watumiaji, maudhui na maombi ya tovuti.")}
        action={
          <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
            <RefreshCw className={loading ? "animate-spin" : undefined} />
            {t("Sasisha")}
          </Button>
        }
      />

      {missingTables.length > 0 ? (
        <SetupNotice
          text={t(
            "Baadhi ya majedwali hayajapatikana. Endesha db/admin-and-projects.sql kwenye Supabase SQL Editor kisha sasisha ukurasa huu.",
          )}
          missing={missingTables}
          onRetry={() => void load()}
        />
      ) : null}

      <section aria-labelledby="users-heading" className="space-y-3">
        <h2 id="users-heading" className="font-display text-lg font-semibold">
          {t("Watumiaji kwa jukumu")}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {userCards.map((card) => (
            <StatCard key={card.label} {...card} loading={loading} />
          ))}
        </div>
      </section>

      <section aria-labelledby="content-heading" className="space-y-3">
        <h2 id="content-heading" className="font-display text-lg font-semibold">
          {t("Maudhui na maombi")}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {contentCards.map((card) => (
            <StatCard key={card.label} {...card} loading={loading} />
          ))}
        </div>
      </section>

      <section aria-labelledby="enquiries-heading">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
            <div>
              <CardTitle className="font-display text-lg" id="enquiries-heading">
                {t("Maombi ya hivi karibuni")}
              </CardTitle>
              <CardDescription>
                {t("Ujumbe mpya kutoka kwenye ukurasa wa mawasiliano.")}
              </CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link to="/admin/enquiries">
                {t("Zote")}
                <ChevronRight />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : enquiries.length === 0 ? (
              <EmptyState
                title={t("Hakuna maombi bado")}
                text={t("Ujumbe mpya utaonekana hapa mara moja.")}
                icon={<Inbox className="h-6 w-6" />}
              />
            ) : (
              <ul className="divide-y divide-border">
                {enquiries.map((enquiry) => (
                  <li key={enquiry.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                      <Inbox className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium">{enquiry.name}</p>
                        <StatusBadge status={enquiry.status} />
                      </div>
                      <p className="text-xs text-muted-foreground">{enquiry.email}</p>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                        {enquiry.message}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {formatDateTime(enquiry.created_at, language)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <QuickLink to="/admin/users" label={t("Simamia watumiaji")} icon={<Users />} />
        <QuickLink to="/admin/projects" label={t("Ongeza mradi")} icon={<Wrench />} />
        <QuickLink to="/admin/moderation" label={t("Dhibiti jamii")} icon={<MessagesSquare />} />
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  to,
  loading,
}: {
  label: string;
  value: number;
  hint?: string;
  icon: ComponentType<{ className?: string }>;
  to: string;
  loading: boolean;
}) {
  const { t } = useI18n();
  return (
    <Link
      to={to}
      className="group rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-card"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
          <Icon className="h-4 w-4" />
        </span>
        <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </div>
      <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {t(label)}
      </p>
      {loading ? (
        <Skeleton className="mt-1 h-8 w-16" />
      ) : (
        <p className="font-display text-3xl font-bold tabular-nums">{value}</p>
      )}
      {hint ? <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p> : null}
    </Link>
  );
}

function QuickLink({ to, label, icon }: { to: string; label: string; icon: ReactNode }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-sm font-medium transition-colors hover:border-primary/50"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary text-primary">
        {icon}
      </span>
      {label}
      <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
    </Link>
  );
}
