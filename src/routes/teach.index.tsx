import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, Users } from "lucide-react";
import { RoleGate } from "@/components/auth/RoleGate";
import { useAuth } from "@/lib/auth";
import { TeachingCourseGrid, TeachingTeamGrid } from "@/components/classroom/TeachingCourseGrid";
import { useTeachingCourses, useTeachingTeams } from "@/lib/classroom";
import { tStatic, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/teach/")({
  head: () => ({
    meta: [
      { title: tStatic("Kozi ninazofundisha — SwiftTech Tz") },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <RoleGate allow={["staff", "admin"]}>
      <TeachHome />
    </RoleGate>
  ),
});

function TeachHome() {
  const { t } = useI18n();
  const { user } = useAuth();
  const { courses } = useTeachingCourses(!!user);
  const { teams } = useTeachingTeams(!!user);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="flex items-center gap-2 font-display text-3xl font-bold">
        <GraduationCap className="h-7 w-7 text-primary" aria-hidden /> {t("Kozi ninazofundisha")}
      </h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {t(
          "Simamia darasa la kila kozi uliyopangiwa: tuma matangazo, panga madarasa ya moja kwa moja, fuatilia maendeleo ya wanafunzi na ujibu ujumbe wao.",
        )}
      </p>
      <TeachingCourseGrid courses={courses} hasTeams={(teams?.length ?? 0) > 0} />
      {teams && teams.length > 0 && (
        <section className="mt-12">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
            <Users className="h-6 w-6 text-primary" aria-hidden /> {t("Timu ninazoongoza")}
          </h2>
          <p className="mt-1 text-muted-foreground">
            {t(
              "Panga mikutano, tuma matangazo na ujibu ujumbe wa wanachama kwenye ukurasa wa timu.",
            )}
          </p>
          <TeachingTeamGrid teams={teams} />
        </section>
      )}
    </div>
  );
}
