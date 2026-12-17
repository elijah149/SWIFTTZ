import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useRoles } from "@/lib/auth-roles";
import { tStatic, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: tStatic("Ingia — SwiftTech Tz") },
      { name: "description", content: tStatic("Ingia kwenye akaunti yako ya SwiftTech Tz.") },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { user, loading: authLoading, signInWithPassword } = useAuth();
  const { isAdmin, isStaff, loading: rolesLoading, dashboardPath } = useRoles();
  const navigate = useNavigate();
  const { t } = useI18n();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) return;
    if (isAdmin || isStaff) {
      // Admin/staff are not served by the student/client login page.
      navigate({ to: dashboardPath, replace: true });
      return;
    }
    if (!rolesLoading) {
      navigate({ to: "/student-hub", replace: true });
    }
  }, [user, authLoading, rolesLoading, isAdmin, isStaff, dashboardPath, navigate]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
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
    // useEffect moves the user to their dashboard
  };

  if (authLoading || (user && (rolesLoading || isAdmin || isStaff))) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20">
        <p className="text-muted-foreground">{t("Inapakia...")}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-display text-3xl font-bold">{t("Ingia")}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {t("Karibu tena. Ingia ili uendelee kwenye akaunti yako.")}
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
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor="password" className="block text-sm font-medium">
              {t("Nenosiri")}
            </label>
            <Link to="/reset-password" className="text-xs font-medium text-primary hover:underline">
              {t("Umesahau nenosiri?")}
            </Link>
          </div>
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
          {submitting ? t("Inajaza...") : t("Ingia")}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t("Bado huna akaunti?")}{" "}
        <Link to="/signup" className="font-medium text-primary hover:underline">
          {t("Jisajili")}
        </Link>
      </p>
    </div>
  );
}
