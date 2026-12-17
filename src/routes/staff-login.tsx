import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ShieldCheck, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useRoles } from "@/lib/auth-roles";
import { tStatic, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/staff-login")({
  head: () => ({
    meta: [
      { title: tStatic("Ingia kama Mfanyakazi au Admin — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic("Ingia kwenye mfumo wa wafanyakazi au admin wa SwiftTech Tz."),
      },
    ],
  }),
  component: StaffLoginPage,
});

function StaffLoginPage() {
  const { user, loading: authLoading, signInWithPassword } = useAuth();
  const { isAdmin, isStaff, isStudent, loading: rolesLoading, dashboardPath } = useRoles();
  const navigate = useNavigate();
  const { t } = useI18n();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [entry, setEntry] = useState<"staff" | "admin" | null>(null);

  useEffect(() => {
    if (authLoading || rolesLoading) return;
    if (!user) return;
    // If student tries to use staff login area, send them to student area or login
    if (isStudent && !isAdmin && !isStaff) {
      toast.error(t("Akaunti hii ni ya mwanafunzi/mteja. Tumia ukurasa wa kuingia kwa wanafunzi."));
      navigate({ to: "/login", replace: true });
      return;
    }
    if (isAdmin) {
      navigate({ to: "/admin", replace: true });
      return;
    }
    if (isStaff) {
      navigate({ to: "/staff", replace: true });
      return;
    }
    // no role assigned
    toast.error(t("Huna ruhusa ya kufikia mfumo wa wafanyakazi."));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading, rolesLoading, isAdmin, isStaff, isStudent, navigate]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!entry) {
      toast.error(t("Chagua kama unaingia kama mfanyakazi au admin."));
      return;
    }
    const schema = z.object({
      email: z.string().trim().email(t("Tafadhali weka barua pepe sahihi")),
      password: z.string().min(6, t("Nenosiri lazima liwe angalau herufi 6")),
    });
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(fd);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setSubmitting(true);
    const { error } = await signInWithPassword(parsed.data.email, parsed.data.password);
    setSubmitting(false);
    if (error) {
      toast.error(error);
      return;
    }
    toast.success(t("Umeingia kwa mafanikio."));
    // redirect handled by useEffect after roles load
  };

  if (authLoading || (user && rolesLoading)) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20">
        <p className="text-muted-foreground">{t("Inapakia...")}</p>
      </div>
    );
  }

  if (user && !rolesLoading && (isAdmin || isStaff)) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20">
        <p className="text-muted-foreground">{t("Inaelekeza...")}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-display text-3xl font-bold">{t("Ingia kama Mfanyakazi au Admin")}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {t(
          "Ukurasa huu ni wa wafanyakazi na admin wa SwiftTech Tz pekee. Chagua aina ya akaunti yako, kisha weka barua pepe na nenosiri lako la kazi.",
        )}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3" role="group" aria-label={t("Aina ya akaunti")}>
        {[
          { key: "staff" as const, label: "Mfanyakazi", icon: UserCog },
          { key: "admin" as const, label: "Admin", icon: ShieldCheck },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            aria-pressed={entry === key}
            onClick={() => setEntry(key)}
            className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-sm font-semibold transition-colors ${
              entry === key
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground"
            }`}
          >
            <Icon className="h-6 w-6" aria-hidden />
            {t(label)}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        {t(
          "Baada ya kuingia, mfumo utakutuma kwenye dashibodi yako halisi: Admin → /admin, Mfanyakazi → /staff.",
        )}
      </p>

      <form className="mt-8 space-y-4" noValidate onSubmit={onSubmit}>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            {t("Barua pepe")}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="h-11 w-full rounded-lg border border-input bg-card px-3"
          />
          {errors["email"] && <p className="mt-1 text-sm text-destructive">{errors["email"]}</p>}
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            {t("Nenosiri")}
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            className="h-11 w-full rounded-lg border border-input bg-card px-3"
          />
          {errors["password"] && (
            <p className="mt-1 text-sm text-destructive">{errors["password"]}</p>
          )}
        </div>
        <Button type="submit" className="w-full" size="lg" disabled={submitting}>
          {submitting
            ? t("Inajaza...")
            : entry
              ? `${t("Ingia kama")} ${t(entry === "admin" ? "Admin" : "Mfanyakazi")}`
              : t("Ingia")}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t("Wewe ni mwanafunzi au mteja?")}{" "}
        <Link to="/login" className="font-medium text-primary hover:underline">
          {t("Ingia hapa")}
        </Link>
      </p>
    </div>
  );
}
