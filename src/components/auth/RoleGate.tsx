import type { ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useRoles, type AppRole } from "@/lib/auth-roles";
import { useI18n } from "@/lib/i18n";

export function RoleGate({ allow, children }: { allow: AppRole[]; children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const { roles, loading: rolesLoading, dashboardPath, isAdmin, isStaff } = useRoles();
  const { t } = useI18n();
  const navigate = useNavigate();

  // Eneo la wanafunzi ni la wanafunzi pekee — hata kama admin/staff wana jukumu la student la zamani.
  const isStudentOnlyArea = allow.length === 1 && allow[0] === "student";
  const isAllowed = isStudentOnlyArea
    ? roles.includes("student") && !isAdmin && !isStaff
    : allow.some((role) => roles.includes(role));

  useEffect(() => {
    if (authLoading || rolesLoading) return;
    if (!user) {
      navigate({ to: "/login", replace: true });
      return;
    }
    if (!isAllowed) {
      navigate({ to: dashboardPath, replace: true });
    }
  }, [authLoading, rolesLoading, user, isAllowed, dashboardPath, navigate]);

  if (authLoading || rolesLoading) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20">
        <p className="text-muted-foreground">{t("Inapakia...")}</p>
      </div>
    );
  }

  if (!user || !isAllowed) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold">{t("Huna ruhusa")}</h1>
        <p className="mt-3 text-muted-foreground">{t("Huna ruhusa ya kufikia ukurasa huu.")}</p>
        <Button asChild className="mt-6">
          <Link to="/">{t("Rudi mwanzo")}</Link>
        </Button>
      </div>
    );
  }

  return <>{children}</>;
}
