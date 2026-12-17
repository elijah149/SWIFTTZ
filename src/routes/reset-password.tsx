import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { tStatic, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: tStatic("Weka upya nenosiri — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic("Tuma ombi la kuweka upya nenosiri la akaunti yako ya SwiftTech Tz."),
      },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { resetPasswordForEmail, updatePassword } = useAuth();
  const { t } = useI18n();
  const [mode, setMode] = useState<"request" | "update">(() => {
    if (typeof window === "undefined") return "request";
    const hash = window.location.hash;
    return hash.includes("type=recovery") || window.location.search.includes("type=recovery")
      ? "update"
      : "request";
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [updated, setUpdated] = useState(false);

  const requestReset = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailSchema = z.object({
      email: z.string().trim().email(t("Tafadhali weka barua pepe sahihi")),
    });
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = emailSchema.safeParse(fd);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setSubmitting(true);
    const { error } = await resetPasswordForEmail(parsed.data.email);
    setSubmitting(false);
    if (error) {
      toast.error(error);
      return;
    }
    setSent(true);
    toast.success(t("Tumetuma link ya kuweka upya nenosiri kwenye barua pepe yako."));
  };

  const update = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const passwordSchema = z
      .object({
        newPassword: z.string().min(6, t("Nenosiri lazima liwe angalau herufi 6")),
        confirmPassword: z.string().min(6, t("Thibitisha nenosiri")),
      })
      .refine((data) => data.newPassword === data.confirmPassword, {
        message: t("Manenosiri hayalingani"),
        path: ["confirmPassword"],
      });
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = passwordSchema.safeParse(fd);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setSubmitting(true);
    const { error } = await updatePassword(parsed.data.newPassword);
    setSubmitting(false);
    if (error) {
      toast.error(error);
      return;
    }
    setUpdated(true);
    toast.success(t("Nenosiri limesasishwa."));
  };

  if (updated) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 text-center">
        <h1 className="font-display text-3xl font-bold">{t("Nenosiri limesasishwa")}</h1>
        <p className="mt-4 text-muted-foreground">
          {t("Sasa unaweza kuingia kwenye akaunti yako.")}
        </p>
        <Button asChild className="mt-6">
          <Link to="/login">{t("Ingia")}</Link>
        </Button>
      </div>
    );
  }

  if (mode === "update") {
    return (
      <div className="mx-auto max-w-md px-4 py-14">
        <h1 className="font-display text-3xl font-bold">{t("Weka upya nenosiri")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("Weka nenosiri jipya kwa akaunti yako.")}
        </p>
        <form className="mt-8 space-y-4" noValidate onSubmit={update}>
          <div>
            <label htmlFor="newPassword" className="mb-1 block text-sm font-medium">
              {t("Nenosiri jipya")}
            </label>
            <input
              id="newPassword"
              name="newPassword"
              type="password"
              autoComplete="new-password"
              className="h-11 w-full rounded-lg border border-input bg-card px-3"
            />
            {errors["newPassword"] && (
              <p className="mt-1 text-sm text-destructive">{errors["newPassword"]}</p>
            )}
          </div>
          <div>
            <label htmlFor="confirmPassword" className="mb-1 block text-sm font-medium">
              {t("Thibitisha nenosiri")}
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              className="h-11 w-full rounded-lg border border-input bg-card px-3"
            />
            {errors["confirmPassword"] && (
              <p className="mt-1 text-sm text-destructive">{errors["confirmPassword"]}</p>
            )}
          </div>
          <Button type="submit" className="w-full" size="lg" disabled={submitting}>
            {submitting ? t("Inasasisha...") : t("Sasisha nenosiri")}
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-display text-3xl font-bold">{t("Umesahau nenosiri?")}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {t("Weka barua pepe yako. Tutakutumia link ya kuweka upya nenosiri.")}
      </p>
      {sent ? (
        <div className="mt-6 rounded-xl border border-border bg-card p-5">
          <p className="text-sm">
            {t("Tumetuma link. Angalia barua pepe yako (na folda ya spam ikiwa haitaonekana).")}
          </p>
          <Button asChild variant="outline" className="mt-4">
            <Link to="/login">{t("Rudi kuingia")}</Link>
          </Button>
        </div>
      ) : (
        <form className="mt-8 space-y-4" noValidate onSubmit={requestReset}>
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
          <Button type="submit" className="w-full" size="lg" disabled={submitting}>
            {submitting ? t("Inatuma...") : t("Tuma link ya kuweka upya")}
          </Button>
        </form>
      )}
    </div>
  );
}
