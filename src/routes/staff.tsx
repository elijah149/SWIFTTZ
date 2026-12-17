import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { RoleGate } from "@/components/auth/RoleGate";
import { tStatic, useI18n } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { useTeachingCourses, useTeachingTeams } from "@/lib/classroom";
import { TeachingCourseGrid, TeachingTeamGrid } from "@/components/classroom/TeachingCourseGrid";

export const Route = createFileRoute("/staff")({
  head: () => ({
    meta: [
      { title: tStatic("Dashibodi ya Wafanyakazi — SwiftTech Tz") },
      { name: "description", content: tStatic("Zana za wafanyakazi wa SwiftTech Tz.") },
    ],
  }),
  component: () => (
    <RoleGate allow={["staff"]}>
      <StaffDashboard />
    </RoleGate>
  ),
});

type InquiryRow = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

function StaffDashboard() {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const { courses: teaching } = useTeachingCourses(!!user);
  const { teams } = useTeachingTeams(!!user);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("contact_inquiries")
      .select("id, name, email, message, created_at")
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) toast.error(error.message);
    setInquiries(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold">{t("Dashibodi ya Wafanyakazi")}</h1>
      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-xl font-semibold">{t("Kozi ninazofundisha")}</h2>
          <Link to="/messages" className="text-sm font-medium text-primary hover:underline">
            {t("Fungua ujumbe")} →
          </Link>
        </div>
        <TeachingCourseGrid courses={teaching} hasTeams={(teams?.length ?? 0) > 0} />
        {teams && teams.length > 0 && (
          <>
            <h2 className="mt-10 font-display text-xl font-semibold">{t("Timu ninazoongoza")}</h2>
            <TeachingTeamGrid teams={teams} />
          </>
        )}
      </section>
      <h2 className="mt-12 font-display text-xl font-semibold">{t("Maombi ya mawasiliano")}</h2>
      <p className="mt-1 text-muted-foreground">
        {t("Maombi yaliyotumwa kwenye ukurasa wa mawasiliano.")}
      </p>
      {loading ? (
        <p className="mt-8 text-muted-foreground">{t("Inapakia...")}</p>
      ) : inquiries.length === 0 ? (
        <p className="mt-8 text-muted-foreground">{t("Hakuna maombi bado.")}</p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {inquiries.map((q) => (
            <article key={q.id} className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-semibold">{q.name}</h2>
                <span className="text-xs text-muted-foreground">
                  {new Date(q.created_at).toLocaleDateString(language === "sw" ? "sw-TZ" : "en-GB")}
                </span>
              </div>
              <p className="mt-1 text-sm text-primary">{q.email}</p>
              <p className="mt-3 text-sm text-muted-foreground">{q.message}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
