import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Megaphone, MessagesSquare, Plus, Settings2, UserRound, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNow } from "@/components/hub/TeamMeetings";
import {
  raw,
  useClassroom,
  type CourseAnnouncement,
  type CourseMeeting,
  type CourseTeacher,
} from "@/lib/classroom";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  AnnouncementCard,
  AnnouncementDialog,
  CourseMeetingCard,
  CourseMeetingDialog,
  TeacherList,
  courseMeetingState,
  useClassError,
} from "./ClassroomParts";

type Tab = "announcements" | "meetings";

/**
 * The classroom on a course page: announcements and live classes from the
 * course's teachers. Shown to enrolled students and to the course's teachers;
 * teachers also get the tools to post and schedule.
 */
export function CourseClassroom({
  courseId,
  courseSlug,
  userId,
  isTeacher,
  teachers,
}: {
  courseId: string;
  courseSlug: string;
  userId: string;
  isTeacher: boolean;
  teachers: CourseTeacher[];
}) {
  const { t } = useI18n();
  const now = useNow();
  const { announcements, meetings, reload } = useClassroom(courseId, true);
  const [tab, setTab] = useState<Tab>("announcements");
  const [annOpen, setAnnOpen] = useState(false);
  const [annEdit, setAnnEdit] = useState<CourseAnnouncement | null>(null);
  const [meetOpen, setMeetOpen] = useState(false);
  const [meetEdit, setMeetEdit] = useState<CourseMeeting | null>(null);
  const errorText = useClassError();

  const byId = useMemo(() => new Map(teachers.map((x) => [x.user_id, x])), [teachers]);
  const upcoming = (meetings ?? []).filter((m) =>
    ["live", "soon", "upcoming"].includes(courseMeetingState(m, now)),
  );
  const past = (meetings ?? [])
    .filter((m) => ["ended", "cancelled"].includes(courseMeetingState(m, now)))
    .reverse();
  const live = upcoming.find((m) => courseMeetingState(m, now) === "live");

  async function cancel(m: CourseMeeting) {
    const { error } = await raw
      .from("course_meetings")
      .update({ status: "cancelled" })
      .eq("id", m.id);
    if (error) toast.error(errorText(error, "Imeshindikana."));
    else {
      toast.success(t("Darasa limeahirishwa."));
      void reload();
    }
  }

  const tabs: { id: Tab; label: string; icon: typeof Megaphone; count: number }[] = [
    {
      id: "announcements",
      label: t("Matangazo"),
      icon: Megaphone,
      count: announcements?.length ?? 0,
    },
    { id: "meetings", label: t("Madarasa ya moja kwa moja"), icon: Video, count: upcoming.length },
  ];

  return (
    <section
      id="classroom"
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-card shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-linear-to-r from-primary/10 via-card to-card px-5 py-4">
        <div>
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <MessagesSquare className="h-5 w-5 text-primary" aria-hidden /> {t("Darasa la kozi")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {isTeacher
              ? t("Unafundisha kozi hii. Tuma matangazo na upange madarasa kwa wanafunzi wako.")
              : t("Matangazo na madarasa ya moja kwa moja kutoka kwa walimu wako.")}
          </p>
        </div>
        {isTeacher && (
          <Button asChild size="sm" variant="outline">
            <Link to="/teach/$slug" params={{ slug: courseSlug }}>
              <Settings2 /> {t("Simamia darasa")}
            </Link>
          </Button>
        )}
      </div>

      {live && (
        <a
          href={live.meet_url}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 bg-red-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
        >
          <span className="h-2 w-2 animate-ping rounded-full bg-white" aria-hidden />
          {t("Darasa linaendelea sasa")}: {live.title}
          <span className="ml-auto underline">{t("Jiunge")}</span>
        </a>
      )}

      <div className="flex gap-1 border-b border-border px-3" role="tablist">
        {tabs.map(({ id, label, icon: I, count }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "flex items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition-colors",
              tab === id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <I className="h-4 w-4" aria-hidden /> {label}
            {count > 0 && (
              <span className="rounded-full bg-secondary px-1.5 text-xs text-foreground">
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="p-5">
        {tab === "announcements" ? (
          <div className="space-y-3">
            {isTeacher && (
              <Button
                size="sm"
                onClick={() => {
                  setAnnEdit(null);
                  setAnnOpen(true);
                }}
              >
                <Plus /> {t("Tangazo jipya")}
              </Button>
            )}
            {announcements === null ? (
              <div className="h-24 animate-pulse rounded-2xl bg-secondary/60" />
            ) : announcements.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border p-5 text-sm text-muted-foreground">
                {isTeacher
                  ? t("Bado hujatuma tangazo. Karibisha wanafunzi au wape kazi ya wiki.")
                  : t("Hakuna matangazo bado. Walimu wakituma, yataonekana hapa.")}
              </p>
            ) : (
              announcements.map((a) => (
                <AnnouncementCard
                  key={a.id}
                  item={a}
                  author={a.created_by ? byId.get(a.created_by) : undefined}
                  canManage={isTeacher}
                  onEdit={() => {
                    setAnnEdit(a);
                    setAnnOpen(true);
                  }}
                  onChanged={() => void reload()}
                />
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {isTeacher && (
              <Button
                size="sm"
                onClick={() => {
                  setMeetEdit(null);
                  setMeetOpen(true);
                }}
              >
                <Plus /> {t("Panga darasa")}
              </Button>
            )}
            {meetings === null ? (
              <div className="h-24 animate-pulse rounded-2xl bg-secondary/60" />
            ) : upcoming.length === 0 && past.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border p-5 text-sm text-muted-foreground">
                {t("Hakuna darasa lililopangwa kwa sasa.")}
              </p>
            ) : (
              <>
                <ul className="grid gap-4 md:grid-cols-2">
                  {upcoming.map((m) => (
                    <li key={m.id}>
                      <CourseMeetingCard
                        meeting={m}
                        now={now}
                        canManage={isTeacher}
                        onEdit={() => {
                          setMeetEdit(m);
                          setMeetOpen(true);
                        }}
                        onCancel={() => void cancel(m)}
                      />
                    </li>
                  ))}
                </ul>
                {past.length > 0 && (
                  <details className="group">
                    <summary className="cursor-pointer text-sm font-medium text-muted-foreground">
                      {t("Madarasa yaliyopita")} ({past.length})
                    </summary>
                    <ul className="mt-3 grid gap-4 md:grid-cols-2">
                      {past.map((m) => (
                        <li key={m.id}>
                          <CourseMeetingCard meeting={m} now={now} canManage={false} />
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {isTeacher && (
        <>
          <AnnouncementDialog
            open={annOpen}
            onOpenChange={setAnnOpen}
            courseId={courseId}
            userId={userId}
            item={annEdit}
            onSaved={() => void reload()}
          />
          <CourseMeetingDialog
            open={meetOpen}
            onOpenChange={setMeetOpen}
            courseId={courseId}
            userId={userId}
            meeting={meetEdit}
            onSaved={() => void reload()}
          />
        </>
      )}
    </section>
  );
}

/** Side card on the course page: who teaches it, and a way to message them. */
export function CourseTeachersCard({
  courseId,
  teachers,
  enrolled,
  userId,
}: {
  courseId: string;
  teachers: CourseTeacher[];
  enrolled: boolean;
  userId?: string | undefined;
}) {
  const { t } = useI18n();
  if (teachers.length === 0) return null;
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h3 className="flex items-center gap-2 font-display font-semibold">
        <UserRound className="h-4 w-4 text-primary" aria-hidden />
        {teachers.length > 1 ? t("Walimu wa kozi") : t("Mwalimu wa kozi")}
      </h3>
      <div className="mt-4">
        <TeacherList
          courseId={courseId}
          teachers={teachers}
          canMessage={enrolled}
          userId={userId}
        />
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        {enrolled
          ? t("Ujumbe wako unaonekana kwako na mwalimu pekee.")
          : t("Jiandikishe kwenye kozi ili uweze kumtumia mwalimu ujumbe binafsi.")}
      </p>
    </div>
  );
}
