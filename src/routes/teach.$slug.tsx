import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Megaphone,
  MessageSquare,
  MessagesSquare,
  Search,
  Users,
} from "lucide-react";
import { RoleGate } from "@/components/auth/RoleGate";
import { Button } from "@/components/ui/button";
import { HubAvatar } from "@/components/hub/HubAvatar";
import { CourseClassroom } from "@/components/classroom/CourseClassroom";
import { TeacherList, useStartChat } from "@/components/classroom/ClassroomParts";
import { useAuth } from "@/lib/auth";
import {
  useCourseTeachers,
  useIsCourseTeacher,
  useMyThreads,
  useRoster,
  type RosterStudent,
} from "@/lib/classroom";
import { courseText } from "@/lib/academy";
import { db, type CourseRow } from "@/lib/db";
import { tStatic, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/teach/$slug")({
  head: () => ({
    meta: [
      { title: tStatic("Simamia darasa — SwiftTech Tz") },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <RoleGate allow={["staff", "admin"]}>
      <TeachCourse />
    </RoleGate>
  ),
});

type Tab = "class" | "students" | "messages";

function TeachCourse() {
  const { slug } = Route.useParams();
  const { t, language } = useI18n();
  const { user } = useAuth();
  const [course, setCourse] = useState<CourseRow | null | undefined>(undefined);
  const [tab, setTab] = useState<Tab>("class");

  useEffect(() => {
    let live = true;
    void db
      .from("courses")
      .select("*")
      .eq("slug", slug)
      .maybeSingle()
      .then(({ data }) => {
        if (live) setCourse((data as CourseRow | null) ?? null);
      });
    return () => {
      live = false;
    };
  }, [slug]);

  const teacherCheck = useIsCourseTeacher(course?.id, user?.id);
  const isTeacher = teacherCheck === true;
  const { teachers } = useCourseTeachers(course?.id);
  const { students } = useRoster(course?.id, isTeacher);
  const { threads } = useMyThreads(!!user);
  const courseThreads = useMemo(
    () => (threads ?? []).filter((x) => x.course_id === course?.id),
    [threads, course?.id],
  );
  const unread = courseThreads.reduce((n, x) => n + x.unread, 0);

  if (course === undefined || (course && teacherCheck === null)) {
    return (
      <div className="mx-auto mt-10 h-72 max-w-6xl animate-pulse rounded-3xl bg-secondary/60" />
    );
  }
  if (!course || !isTeacher || !user) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <GraduationCap className="mx-auto h-12 w-12 text-muted-foreground" aria-hidden />
        <h1 className="mt-4 font-display text-2xl font-bold">{t("Hufundishi kozi hii")}</h1>
        <p className="mt-2 text-muted-foreground">
          {t("Ni walimu waliopangiwa kozi hii na admin pekee wanaoweza kusimamia darasa lake.")}
        </p>
        <Button asChild className="mt-6">
          <Link to="/teach">
            <ArrowLeft /> {t("Kozi ninazofundisha")}
          </Link>
        </Button>
      </div>
    );
  }

  const title = courseText(course, language).title;
  const active = (students ?? []).filter((s) => s.status === "active" || s.status === "completed");
  const avg = active.length
    ? Math.round(active.reduce((n, s) => n + (s.progress_percent ?? 0), 0) / active.length)
    : 0;
  const done = active.filter((s) => s.status === "completed").length;

  const tabs: { id: Tab; label: string; icon: typeof Users; badge?: number }[] = [
    { id: "class", label: t("Matangazo na madarasa"), icon: Megaphone },
    { id: "students", label: t("Wanafunzi"), icon: Users, badge: active.length },
    { id: "messages", label: t("Ujumbe"), icon: MessagesSquare, badge: unread },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link
        to="/teach"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> {t("Kozi ninazofundisha")}
      </Link>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-primary">{t("Darasa la kozi")}</p>
          <h1 className="font-display text-3xl font-bold">{title}</h1>
        </div>
        <Button asChild variant="outline">
          <Link to="/academy/$slug" params={{ slug: course.slug }}>
            <ExternalLink /> {t("Ona kama mwanafunzi")}
          </Link>
        </Button>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          [t("Wanafunzi"), String(active.length)],
          [t("Wastani wa maendeleo"), `${avg}%`],
          [t("Wamemaliza"), String(done)],
          [t("Ujumbe mpya"), String(unread)],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-border bg-card p-4 shadow-card">
            <dt className="text-xs text-muted-foreground">{k}</dt>
            <dd className="mt-1 font-display text-2xl font-bold">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex gap-1 overflow-x-auto border-b border-border" role="tablist">
        {tabs.map(({ id, label, icon: I, badge }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors",
              tab === id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <I className="h-4 w-4" aria-hidden /> {label}
            {!!badge && (
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs",
                  id === "messages" ? "bg-primary text-primary-foreground" : "bg-secondary",
                )}
              >
                {badge}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "class" && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
            <CourseClassroom
              courseId={course.id}
              courseSlug={course.slug}
              userId={user.id}
              isTeacher
              teachers={teachers ?? []}
            />
            <aside className="h-fit rounded-2xl border border-border bg-card p-5">
              <h2 className="font-display font-semibold">{t("Timu ya walimu")}</h2>
              <div className="mt-4">
                <TeacherList
                  courseId={course.id}
                  teachers={teachers ?? []}
                  canMessage={false}
                  userId={user.id}
                />
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                {t("Admin ndiye anayeongeza au kuondoa walimu wa kozi.")}
              </p>
            </aside>
          </div>
        )}
        {tab === "students" && <Roster courseId={course.id} students={students} />}
        {tab === "messages" && (
          <div className="rounded-2xl border border-border bg-card">
            {courseThreads.length === 0 ? (
              <p className="p-6 text-sm text-muted-foreground">
                {t(
                  "Hakuna mazungumzo bado. Wanafunzi wakikutumia ujumbe, au ukimwandikia mwanafunzi kutoka kichupo cha Wanafunzi, yataonekana hapa.",
                )}
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {courseThreads.map((x) => (
                  <li key={x.id}>
                    <Link
                      to="/messages"
                      search={{ thread: x.id }}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/60"
                    >
                      <HubAvatar name={x.other_name} src={x.other_avatar} className="h-10 w-10" />
                      <span className="min-w-0 flex-1">
                        <span className={cn("block text-sm", x.unread > 0 && "font-bold")}>
                          {x.other_name}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {x.last_message_preview ?? t("Hakuna ujumbe bado")}
                        </span>
                      </span>
                      {x.unread > 0 && (
                        <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                          {x.unread}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Roster({ courseId, students }: { courseId: string; students: RosterStudent[] | null }) {
  const { t, language } = useI18n();
  const { start, busy } = useStartChat();
  const [q, setQ] = useState("");
  const list = (students ?? []).filter((s) =>
    s.full_name.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const statusText: Record<string, string> = {
    active: "Anasoma",
    completed: "Amemaliza",
    waitlist: "Anasubiri",
  };

  if (students === null) return <div className="h-40 animate-pulse rounded-2xl bg-secondary/60" />;
  if (students.length === 0)
    return (
      <p className="rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
        {t("Bado hakuna mwanafunzi aliyejiandikisha kwenye kozi hii.")}
      </p>
    );

  return (
    <div className="rounded-2xl border border-border bg-card">
      <div className="border-b border-border p-3">
        <label className="relative block max-w-sm">
          <span className="sr-only">{t("Tafuta mwanafunzi")}</span>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("Tafuta mwanafunzi")}
            className="h-10 w-full rounded-full border border-input bg-secondary pl-9 pr-3 text-sm outline-hidden focus:ring-2 focus:ring-ring"
          />
        </label>
      </div>
      <ul className="divide-y divide-border">
        {list.map((s) => {
          const canChat = s.status === "active" || s.status === "completed";
          return (
            <li key={s.user_id} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <HubAvatar name={s.full_name} src={s.avatar_url} className="h-10 w-10" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{s.full_name}</p>
                <p className="text-xs text-muted-foreground">
                  {t(statusText[s.status] ?? s.status)} · {t("Alijiunga")}{" "}
                  {new Date(s.enrolled_at).toLocaleDateString(
                    language === "en" ? "en-GB" : "sw-TZ",
                    { day: "numeric", month: "short", year: "numeric" },
                  )}
                </p>
              </div>
              <div className="flex w-36 items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${s.progress_percent ?? 0}%` }}
                  />
                </div>
                <span className="w-9 text-right text-xs font-semibold">
                  {s.status === "completed" ? (
                    <CheckCircle2
                      className="ml-auto h-4 w-4 text-primary"
                      aria-label={t("Amemaliza")}
                    />
                  ) : (
                    `${s.progress_percent ?? 0}%`
                  )}
                </span>
              </div>
              {canChat && (
                <Button
                  size="sm"
                  variant="outline"
                  disabled={busy === s.user_id}
                  onClick={() => void start(courseId, s.user_id)}
                >
                  <MessageSquare /> {t("Ujumbe")}
                </Button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
