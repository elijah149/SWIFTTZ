import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { BadgeCheck, Users, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { tStatic, useI18n } from "@/lib/i18n";
import { db, type HubInterestRow, type HubSkillLevel } from "@/lib/db";
import { STUDY_YEARS } from "@/lib/hub";
import { TeamPicker } from "@/components/hub/TeamPicker";
import { photos } from "@/lib/photography";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: tStatic("Jisajili — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic("Jisajili kwenye SwiftTech Tz kama mwanafunzi na uchague timu yako."),
      },
    ],
  }),
  component: SignupPage,
});

const LEVELS: { value: HubSkillLevel; label: string }[] = [
  { value: "mwanzo", label: "Anayeanza" },
  { value: "kati", label: "Kati" },
  { value: "juu", label: "Mzoefu" },
];

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-card px-3 text-sm outline-hidden transition-shadow focus:ring-2 focus:ring-ring";

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  hint?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      {error && <p className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}

function StepTitle({ n, title }: { n: number; title: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
        {n}
      </span>
      <h2 className="font-display text-lg font-semibold">{title}</h2>
    </div>
  );
}

function SignupPage() {
  const { user, loading: authLoading, signUpWithPassword } = useAuth();
  const navigate = useNavigate();
  const { t } = useI18n();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [teams, setTeams] = useState<HubInterestRow[]>([]);
  const [teamsError, setTeamsError] = useState(false);
  const [team, setTeam] = useState<string | null>(null);
  const [skill, setSkill] = useState<HubSkillLevel>("mwanzo");

  useEffect(() => {
    if (!authLoading && user) navigate({ to: "/student-hub", replace: true });
  }, [authLoading, user, navigate]);

  useEffect(() => {
    let active = true;
    db.from("hub_interests")
      .select("*")
      .order("sort_order")
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setTeamsError(true);
        else setTeams((data ?? []) as HubInterestRow[]);
      });
    return () => {
      active = false;
    };
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const schema = z
      .object({
        fullName: z.string().trim().min(2, t("Jina lazima liwe angalau herufi 2")).max(100),
        email: z.string().trim().email(t("Tafadhali weka barua pepe sahihi")),
        phone: z
          .string()
          .trim()
          .max(20)
          .refine((v) => v === "" || /^[+0-9 ]{9,20}$/.test(v), t("Weka namba ya simu sahihi")),
        institution: z.string().trim().max(120),
        year: z.string().trim().max(40),
        password: z.string().min(6, t("Nenosiri lazima liwe angalau herufi 6")),
        confirmPassword: z.string().min(6, t("Thibitisha nenosiri")),
      })
      .refine((data) => data.password === data.confirmPassword, {
        message: t("Manenosiri hayalingani"),
        path: ["confirmPassword"],
      });
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(fd);
    const nextErrors: Record<string, string> = parsed.success
      ? {}
      : Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    if (teams.length > 0 && !team) nextErrors["team"] = t("Chagua timu yako");
    if (!parsed.success || Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error(t("Tafadhali rekebisha sehemu zilizowekwa alama."));
      return;
    }
    setErrors({});
    setSubmitting(true);
    const extra: Record<string, string> = {
      institution: parsed.data.institution,
      year_of_study: parsed.data.year,
      phone: parsed.data.phone,
      skill_level: skill,
    };
    if (team) extra["team"] = team;
    const { error, signedIn } = await signUpWithPassword(
      parsed.data.email,
      parsed.data.password,
      parsed.data.fullName,
      extra,
    );
    setSubmitting(false);
    if (error) {
      toast.error(error);
      return;
    }
    if (signedIn) {
      toast.success(t("Karibu! Akaunti yako na timu yako viko tayari."));
      navigate({ to: "/student-hub", replace: true });
      return;
    }
    setSuccess(true);
    toast.success(t("Akaunti imeundwa. Angalia barua pepe yako kwa uthibitisho."));
  };

  if (authLoading) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20">
        <p className="text-muted-foreground">{t("Inapakia...")}</p>
      </div>
    );
  }

  if (success) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 text-center">
        <img src="/favicon.png" alt="" width={64} height={64} className="mx-auto h-16 w-16" />
        <h1 className="mt-4 font-display text-3xl font-bold">{t("Karibu SwiftTech Tz")}</h1>
        <p className="mt-4 text-muted-foreground">
          {t(
            "Akaunti yako imeundwa. Tafadhali angalia barua pepe yako ili kuthibitisha akaunti kabla ya kuingia.",
          )}
        </p>
        <Button asChild className="mt-6">
          <Link to="/login">{t("Nenda kuingia")}</Link>
        </Button>
      </div>
    );
  }

  const selectedTeam = teams.find((x) => x.slug === team);

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:py-14">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden rounded-3xl bg-ink text-ink-foreground lg:block">
        <img
          src={photos.students.src}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div
          className="absolute inset-0 bg-linear-to-b from-ink/40 via-ink/80 to-ink"
          aria-hidden
        />
        <div className="relative flex h-full flex-col p-8">
          <div className="flex items-center gap-3">
            <img src="/favicon.png" alt="" width={44} height={44} className="h-11 w-11" />
            <span className="font-display text-xl font-bold">SwiftTech Tz</span>
          </div>
          <div className="mt-auto pt-24">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              {t("Kituo cha Mwanafunzi")}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight">
              {t("Jiunge na timu. Jenga kwa pamoja.")}
            </h2>
            <ul className="mt-6 space-y-4 text-sm">
              {[
                [Users, "Ungana na wanafunzi wenye malengo kama yako katika timu yako."],
                [Lightbulb, "Shiriki mawazo, maswali na miradi na wenzako."],
                [BadgeCheck, "Pata mwongozo, vipengele na mafunzo ya vitendo."],
              ].map(([Icon, text]) => {
                const I = Icon as typeof Users;
                return (
                  <li key={text as string} className="flex gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                      <I className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="pt-1.5 opacity-90">{t(text as string)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </aside>

      {/* Form */}
      <div className="min-w-0">
        <h1 className="font-display text-3xl font-bold md:text-4xl">{t("Jisajili")}</h1>
        <p className="mt-2 text-muted-foreground">
          {t("Unda akaunti yako ya mwanafunzi na uchague timu unayotaka kujiunga nayo.")}
        </p>

        <form className="mt-8 space-y-8" noValidate onSubmit={onSubmit}>
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
            <StepTitle n={1} title={t("Taarifa zako")} />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field id="fullName" label={t("Jina kamili")} error={errors["fullName"]}>
                  <input id="fullName" name="fullName" autoComplete="name" className={inputClass} />
                </Field>
              </div>
              <Field id="email" label={t("Barua pepe")} error={errors["email"]}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={inputClass}
                />
              </Field>
              <Field
                id="phone"
                label={t("Namba ya simu (si lazima)")}
                error={errors["phone"]}
                hint={t("Mfano 0712 345 678")}
              >
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
            <StepTitle n={2} title={t("Masomo yako")} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="institution" label={t("Chuo / Taasisi")} error={errors["institution"]}>
                <input
                  id="institution"
                  name="institution"
                  defaultValue="DIT"
                  className={inputClass}
                />
              </Field>
              <Field id="year" label={t("Mwaka wa masomo")}>
                <NiceSelect id="year" name="year" defaultValue="" className={inputClass}>
                  <option value="">{t("Chagua...")}</option>
                  {STUDY_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {t(y)}
                    </option>
                  ))}
                </NiceSelect>
              </Field>
              <div className="sm:col-span-2">
                <span className="mb-1.5 block text-sm font-medium">{t("Kiwango chako")}</span>
                <div className="flex flex-wrap gap-2" role="radiogroup">
                  {LEVELS.map((level) => (
                    <button
                      key={level.value}
                      type="button"
                      role="radio"
                      aria-checked={skill === level.value}
                      onClick={() => setSkill(level.value)}
                      className={cn(
                        "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                        skill === level.value
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card hover:border-primary/50",
                      )}
                    >
                      {t(level.label)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            className={cn(
              "rounded-2xl border bg-card p-5 shadow-card sm:p-6",
              errors["team"] ? "border-destructive" : "border-border",
            )}
          >
            <StepTitle n={3} title={t("Chagua timu yako")} />
            <p className="-mt-2 mb-4 text-sm text-muted-foreground">
              {t(
                "Timu ndiyo jumuiya yako kuu kwenye Kituo cha Mwanafunzi. Unaweza kujiunga na timu nyingine baadaye.",
              )}
            </p>
            {teamsError ? (
              <p className="rounded-lg bg-secondary p-4 text-sm text-muted-foreground">
                {t(
                  "Orodha ya timu haikupakia. Endelea kujisajili — utachagua timu ukiingia kwenye Kituo cha Mwanafunzi.",
                )}
              </p>
            ) : teams.length === 0 ? (
              <p className="text-sm text-muted-foreground">{t("Inapakia timu...")}</p>
            ) : (
              <TeamPicker
                teams={teams}
                selected={team ? [team] : []}
                onToggle={(slug) => setTeam(slug)}
              />
            )}
            {errors["team"] && <p className="mt-3 text-sm text-destructive">{errors["team"]}</p>}
            {selectedTeam && (
              <p className="mt-4 text-sm">
                {t("Timu uliyochagua")}: <strong>{selectedTeam.name}</strong>
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
            <StepTitle n={4} title={t("Nenosiri")} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="password" label={t("Nenosiri")} error={errors["password"]}>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  className={inputClass}
                />
              </Field>
              <Field
                id="confirmPassword"
                label={t("Thibitisha nenosiri")}
                error={errors["confirmPassword"]}
              >
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-sm text-muted-foreground">
              {t("Tayari una akaunti?")}{" "}
              <Link to="/login" className="font-medium text-primary hover:underline">
                {t("Ingia")}
              </Link>
            </p>
            <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting}>
              {submitting ? t("Inaunda akaunti...") : t("Unda akaunti")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
