import { useState } from "react";
import { Check, GraduationCap, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n";
import { SKILL_LEVELS, interestIcon } from "@/lib/hub";
import type { HubInterestRow, HubSkillLevel } from "@/lib/db";
import { cn } from "@/lib/utils";

export type OnboardingValues = {
  interestIds: string[];
  skillLevel: HubSkillLevel;
  bio: string;
  institution: string;
  year: string;
};

export function OnboardingCard({
  interests,
  initial,
  saving,
  onSave,
  onSkip,
}: {
  interests: HubInterestRow[];
  initial?: Partial<OnboardingValues>;
  saving: boolean;
  onSave: (values: OnboardingValues) => Promise<void>;
  onSkip?: () => void;
}) {
  const { t } = useI18n();
  const [selected, setSelected] = useState<string[]>(initial?.interestIds ?? []);
  const [skillLevel, setSkillLevel] = useState<HubSkillLevel>(initial?.skillLevel ?? "mwanzo");
  const [bio, setBio] = useState(initial?.bio ?? "");
  const [institution, setInstitution] = useState(initial?.institution ?? "");
  const [year, setYear] = useState(initial?.year ?? "");

  function toggle(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  async function submit() {
    if (selected.length === 0) {
      toast.error(t("Chagua angalau jumuiya moja inayokuvutia."));
      return;
    }
    await onSave({
      interestIds: selected,
      skillLevel,
      bio: bio.trim(),
      institution: institution.trim(),
      year: year.trim(),
    });
  }

  return (
    <Card className="overflow-hidden">
      <div className="bg-linear-to-br from-primary/15 via-secondary to-background px-5 py-6 sm:px-6">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Sparkles className="h-5 w-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <CardTitle className="font-display text-xl sm:text-2xl">
              {t("Karibu kwenye Kituo cha Wanafunzi")}
            </CardTitle>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {t(
                "Chagua maeneo unayopenda ili tukuunganishe na wanafunzi wenzake na miradi inayokuvutia.",
              )}
            </p>
          </div>
        </div>
      </div>

      <CardContent className="space-y-7 px-5 pb-6 pt-6 sm:px-6">
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-base font-semibold">{t("Maeneo yanayokuvutia")}</h3>
            <span className="text-xs text-muted-foreground">
              {selected.length} {t("yamechaguliwa")}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {interests.map((interest) => {
              const Icon = interestIcon(interest.slug);
              const active = selected.includes(interest.id);
              return (
                <button
                  key={interest.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggle(interest.id)}
                  className={cn(
                    "flex min-h-11 items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                    active
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-card hover:border-primary/50 hover:bg-secondary/60",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-primary" : "text-muted-foreground",
                    )}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1 leading-tight">{t(interest.name)}</span>
                  {active ? <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden /> : null}
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <h3 className="font-display text-base font-semibold">{t("Kiwango chako")}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {SKILL_LEVELS.map((level) => (
              <button
                key={level.value}
                type="button"
                aria-pressed={skillLevel === level.value}
                onClick={() => setSkillLevel(level.value)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  skillLevel === level.value
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:bg-secondary",
                )}
              >
                {t(level.label)}
              </button>
            ))}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="hub-bio">{t("Kuhusu wewe kwa ufupi")}</Label>
            <Textarea
              id="hub-bio"
              value={bio}
              onChange={(event) => setBio(event.target.value)}
              rows={3}
              maxLength={400}
              placeholder={t("Mfano: ninapenda kutengeneza roboti na kujifunza IoT.")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="hub-institution">{t("Chuo au shule")}</Label>
            <div className="relative">
              <GraduationCap
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <Input
                id="hub-institution"
                value={institution}
                onChange={(event) => setInstitution(event.target.value)}
                placeholder={t("Mfano: DIT")}
                className="pl-9"
                maxLength={120}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="hub-year">{t("Mwaka wa masomo")}</Label>
            <Input
              id="hub-year"
              value={year}
              onChange={(event) => setYear(event.target.value)}
              placeholder={t("Mfano: Mwaka wa 2")}
              maxLength={40}
            />
          </div>
        </section>

        <div className="rounded-lg border border-border bg-secondary/50 p-4 text-sm">
          <p className="font-medium">{t("Kanuni za jumuiya")}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
            <li>{t("Heshimu wanafunzi wenzako na maoni yao.")}</li>
            <li>{t("Shiriki maarifa, si matangazo au spam.")}</li>
            <li>{t("Ripoti maudhui yasiyofaa kwa msimamizi.")}</li>
          </ul>
        </div>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          {onSkip ? (
            <Button type="button" variant="ghost" onClick={onSkip} disabled={saving}>
              {t("Nitaanza baadaye")}
            </Button>
          ) : null}
          <Button type="button" onClick={() => void submit()} disabled={saving}>
            {saving ? t("Inahifadhi...") : t("Hifadhi na uanze")}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
