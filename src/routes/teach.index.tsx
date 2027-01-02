import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { RoleGate } from "@/components/auth/RoleGate";
import { StaffWorkspace } from "@/components/classroom/StaffWorkspace";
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
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="flex items-center gap-2 font-display text-3xl font-bold">
        <GraduationCap className="h-7 w-7 text-primary" aria-hidden /> {t("Eneo langu la kazi")}
      </h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {t("Kozi na timu ulizopangiwa, pamoja na jukumu lako kwenye kila moja.")}
      </p>
      <StaffWorkspace />
    </div>
  );
}
