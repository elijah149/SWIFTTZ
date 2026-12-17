import { useMemo, useState } from "react";
import { GraduationCap, Search, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { HubInterestRow, HubMemberRow } from "@/lib/db";
import { skillLabel } from "@/lib/hub";
import { useI18n } from "@/lib/i18n";
import { HubAvatar } from "./HubAvatar";

export function MemberDirectory({
  members,
  interests,
  currentUserId,
  myInterestSlugs,
}: {
  members: HubMemberRow[];
  interests: HubInterestRow[];
  currentUserId: string;
  myInterestSlugs: string[];
}) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [interestSlug, setInterestSlug] = useState("all");
  const [institution, setInstitution] = useState("all");

  const institutions = useMemo(() => {
    const values = new Set<string>();
    for (const member of members) {
      if (member.institution?.trim()) values.add(member.institution.trim());
    }
    return Array.from(values).sort((a, b) => a.localeCompare(b));
  }, [members]);

  const suggested = useMemo(
    () =>
      members
        .filter(
          (member) =>
            member.user_id !== currentUserId &&
            member.interest_slugs.some((slug) => myInterestSlugs.includes(slug)),
        )
        .slice(0, 6),
    [members, currentUserId, myInterestSlugs],
  );

  const needle = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      members.filter((member) => {
        if (member.user_id === currentUserId) return false;
        if (interestSlug !== "all" && !member.interest_slugs.includes(interestSlug)) return false;
        if (institution !== "all" && member.institution?.trim() !== institution) return false;
        if (!needle) return true;
        return (
          member.full_name.toLowerCase().includes(needle) ||
          (member.institution ?? "").toLowerCase().includes(needle) ||
          (member.bio ?? "").toLowerCase().includes(needle) ||
          member.interests.some((interest) => interest.toLowerCase().includes(needle))
        );
      }),
    [members, currentUserId, interestSlug, institution, needle],
  );

  return (
    <div className="space-y-6">
      {suggested.length > 0 ? (
        <section>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" aria-hidden />
            <h2 className="font-display text-lg font-semibold">
              {t("Wanafunzi wanaokufanana nawe")}
            </h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("Wanashiriki maeneo unayopenda. Anza mazungumzo kwenye jumuiya yenu.")}
          </p>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
            {suggested.map((member) => (
              <MemberCard key={member.user_id} member={member} compact />
            ))}
          </div>
        </section>
      ) : null}

      <section className="space-y-4">
        <div>
          <h2 className="font-display text-lg font-semibold">{t("Wanafunzi wote")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("Tafuta wanafunzi kwa jina, chuo au eneo la masomo.")}
          </p>
        </div>

        <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto]">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("Tafuta jina au chuo...")}
              aria-label={t("Tafuta wanafunzi")}
              className="pl-9"
            />
          </div>
          <Select value={interestSlug} onValueChange={setInterestSlug}>
            <SelectTrigger className="sm:w-48" aria-label={t("Chuja kwa eneo")}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("Maeneo yote")}</SelectItem>
              {interests.map((interest) => (
                <SelectItem key={interest.id} value={interest.slug}>
                  {t(interest.name)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={institution} onValueChange={setInstitution}>
            <SelectTrigger className="sm:w-48" aria-label={t("Chuja kwa chuo")}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("Vyuo vyote")}</SelectItem>
              {institutions.map((value) => (
                <SelectItem key={value} value={value}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-secondary/30 p-8 text-center">
            <Users className="mx-auto h-7 w-7 text-muted-foreground" aria-hidden />
            <p className="mt-3 font-medium">{t("Hakuna mwanafunzi aliyepatikana")}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("Badilisha utafutaji au vichujio, au waalike wanafunzi wenzako kujiunga.")}
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((member) => (
              <MemberCard key={member.user_id} member={member} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function MemberCard({ member, compact = false }: { member: HubMemberRow; compact?: boolean }) {
  const { t } = useI18n();
  return (
    <Card className={compact ? "w-64 shrink-0" : undefined}>
      <CardContent className="space-y-3 p-4">
        <div className="flex items-center gap-3">
          <HubAvatar name={member.full_name} src={member.avatar_url} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{member.full_name}</p>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <GraduationCap className="h-3 w-3 shrink-0" aria-hidden />
              <span className="truncate">
                {member.institution || t("Chuo hakijatajwa")}
                {member.year_of_study ? ` · ${t(member.year_of_study)}` : ""}
              </span>
            </p>
          </div>
          <Badge variant="secondary" className="shrink-0 text-[11px]">
            {t(skillLabel(member.skill_level))}
          </Badge>
        </div>
        {member.bio ? (
          <p className="line-clamp-2 text-sm text-muted-foreground">{member.bio}</p>
        ) : null}
        {member.interests.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {member.interests.slice(0, 3).map((interest) => (
              <Badge key={interest} variant="outline" className="text-[11px]">
                {t(interest)}
              </Badge>
            ))}
            {member.interests.length > 3 ? (
              <Badge variant="outline" className="text-[11px]">
                +{member.interests.length - 3}
              </Badge>
            ) : null}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
