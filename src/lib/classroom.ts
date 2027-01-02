import { useCallback, useEffect, useRef, useState } from "react";
import { db } from "@/lib/db";

/**
 * Course classroom: teachers, announcements, live meetings and private
 * student ↔ teacher messages. Tables and functions live in
 * supabase/migrations/20261213000001_classroom.sql; RLS decides who sees what.
 * The tables are newer than the generated types, so calls go through `raw`.
 */

export type TeacherRole = "lead" | "instructor" | "assistant";

export type CourseTeacher = {
  user_id: string;
  role: TeacherRole;
  full_name: string;
  avatar_url: string | null;
};

export type CourseAnnouncement = {
  id: string;
  course_id: string;
  title: string;
  body: string;
  pinned: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type CourseMeeting = {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  meet_url: string;
  starts_at: string;
  ends_at: string;
  status: "scheduled" | "cancelled";
  created_by: string | null;
  created_at: string;
};

export type ThreadSummary = {
  id: string;
  /** Where the conversation belongs: a course or a student team. */
  place?: "course" | "team";
  interest_id?: string | null;
  course_id: string | null;
  course_slug: string;
  course_title: string;
  course_title_en: string | null;
  my_side: "student" | "teacher";
  other_id: string;
  other_name: string;
  other_avatar: string | null;
  last_message_at: string | null;
  last_message_preview: string | null;
  last_sender_id: string | null;
  can_write: boolean;
  unread: number;
};

export type ThreadMessage = {
  id: string;
  thread_id: string;
  sender_id: string;
  body: string;
  created_at: string;
};

export type TeachingCourse = {
  course_id: string;
  slug: string;
  title: string;
  title_en: string | null;
  role: TeacherRole;
  students: number;
  next_meeting: string | null;
  unread: number;
};

export type TeachingTeam = {
  interest_id: string;
  slug: string;
  name: string;
  role: TeacherRole;
  members: number;
  next_meeting: string | null;
  unread: number;
};

export type RosterStudent = {
  user_id: string;
  full_name: string;
  avatar_url: string | null;
  status: string;
  progress_percent: number;
  enrolled_at: string;
  completed_at: string | null;
};

export type StaffMember = {
  user_id: string;
  full_name: string;
  email: string | null;
  avatar_url: string | null;
  is_admin: boolean;
};

// The generated client does not know these tables yet.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const raw = db as any;

type RpcResult<T> = { data: T | null; error: { message: string } | null };

export async function rpc<T>(
  fn: string,
  args: Record<string, unknown> = {},
): Promise<RpcResult<T>> {
  const { data, error } = (await raw.rpc(fn, args)) as RpcResult<T>;
  return { data, error };
}

/** Links we accept for live classes. Keep in step with the SQL check. */
export const MEETING_URL_RE =
  /^https:\/\/(meet\.google\.com|([a-z0-9-]+\.)?zoom\.us|teams\.microsoft\.com|teams\.live\.com|meet\.jit\.si)\//i;

export function meetingPlatform(url: string): string {
  if (/meet\.google\.com/i.test(url)) return "Google Meet";
  if (/zoom\.us/i.test(url)) return "Zoom";
  if (/teams\.(microsoft|live)\.com/i.test(url)) return "Microsoft Teams";
  if (/meet\.jit\.si/i.test(url)) return "Jitsi";
  return "Meeting";
}

/** Tell every unread badge on the page to refresh now. */
export function announceMessagesChanged() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("swift:messages-changed"));
}

/** Re-run `fn` every `ms` while the tab is visible. */
function usePoll(fn: () => void, ms: number, enabled = true) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") ref.current();
    }, ms);
    return () => window.clearInterval(id);
  }, [ms, enabled]);
}

export function useCourseTeachers(courseId: string | undefined) {
  const [teachers, setTeachers] = useState<CourseTeacher[] | null>(null);
  const load = useCallback(async () => {
    if (!courseId) return;
    const { data } = await rpc<CourseTeacher[]>("course_teachers", { p_course_id: courseId });
    setTeachers(data ?? []);
  }, [courseId]);
  useEffect(() => {
    void load();
  }, [load]);
  return { teachers, reload: load };
}

/** Announcements and meetings of a course the user belongs to. */
export function useClassroom(courseId: string | undefined, enabled: boolean) {
  const [announcements, setAnnouncements] = useState<CourseAnnouncement[] | null>(null);
  const [meetings, setMeetings] = useState<CourseMeeting[] | null>(null);
  const load = useCallback(async () => {
    if (!courseId || !enabled) {
      setAnnouncements([]);
      setMeetings([]);
      return;
    }
    const since = new Date(Date.now() - 14 * 24 * 3600_000).toISOString();
    const [a, m] = await Promise.all([
      raw
        .from("course_announcements")
        .select("*")
        .eq("course_id", courseId)
        .order("pinned", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(50),
      raw
        .from("course_meetings")
        .select("*")
        .eq("course_id", courseId)
        .gte("ends_at", since)
        .order("starts_at", { ascending: true })
        .limit(50),
    ]);
    setAnnouncements((a.data ?? []) as CourseAnnouncement[]);
    setMeetings((m.data ?? []) as CourseMeeting[]);
  }, [courseId, enabled]);
  useEffect(() => {
    void load();
  }, [load]);
  usePoll(() => void load(), 60_000, enabled && !!courseId);
  return { announcements, meetings, reload: load };
}

export function useMyThreads(enabled: boolean) {
  const [threads, setThreads] = useState<ThreadSummary[] | null>(null);
  const load = useCallback(async () => {
    if (!enabled) return;
    const { data } = await rpc<ThreadSummary[]>("my_course_threads");
    setThreads(data ?? []);
  }, [enabled]);
  useEffect(() => {
    void load();
    const on = () => void load();
    window.addEventListener("swift:messages-changed", on);
    return () => window.removeEventListener("swift:messages-changed", on);
  }, [load]);
  usePoll(() => void load(), 15_000, enabled);
  return { threads, reload: load };
}

export function useThreadMessages(threadId: string | null) {
  const [messages, setMessages] = useState<ThreadMessage[] | null>(null);
  const load = useCallback(async () => {
    if (!threadId) {
      setMessages(null);
      return;
    }
    const { data } = await raw
      .from("course_messages")
      .select("*")
      .eq("thread_id", threadId)
      .order("created_at", { ascending: true })
      .limit(500);
    setMessages((prev) => {
      const next = (data ?? []) as ThreadMessage[];
      // Avoid re-rendering (and re-scrolling) when nothing changed.
      if (prev && prev.length === next.length && prev.at(-1)?.id === next.at(-1)?.id) return prev;
      return next;
    });
  }, [threadId]);
  useEffect(() => {
    setMessages(null);
    void load();
  }, [load]);
  usePoll(() => void load(), 5_000, !!threadId);
  return { messages, reload: load };
}

/** Total unread private messages, for the header badge. */
export function useUnreadMessages(enabled: boolean) {
  const [count, setCount] = useState(0);
  const load = useCallback(async () => {
    if (!enabled) {
      setCount(0);
      return;
    }
    const { data } = await rpc<number>("my_unread_messages");
    setCount(typeof data === "number" ? data : 0);
  }, [enabled]);
  useEffect(() => {
    void load();
    const on = () => void load();
    window.addEventListener("swift:messages-changed", on);
    return () => window.removeEventListener("swift:messages-changed", on);
  }, [load]);
  usePoll(() => void load(), 30_000, enabled);
  return count;
}

export function useTeachingCourses(enabled: boolean) {
  const [courses, setCourses] = useState<TeachingCourse[] | null>(null);
  const load = useCallback(async () => {
    if (!enabled) {
      setCourses([]);
      return;
    }
    const { data } = await rpc<TeachingCourse[]>("my_teaching_courses");
    setCourses(data ?? []);
  }, [enabled]);
  useEffect(() => {
    void load();
  }, [load]);
  return { courses, reload: load };
}

export function useRoster(courseId: string | undefined, enabled: boolean) {
  const [students, setStudents] = useState<RosterStudent[] | null>(null);
  const load = useCallback(async () => {
    if (!courseId || !enabled) return;
    const { data } = await rpc<RosterStudent[]>("course_roster", { p_course_id: courseId });
    setStudents(data ?? []);
  }, [courseId, enabled]);
  useEffect(() => {
    void load();
  }, [load]);
  return { students, reload: load };
}

export function useTeamTeachers(interestId: string | undefined) {
  const [teachers, setTeachers] = useState<CourseTeacher[] | null>(null);
  const load = useCallback(async () => {
    if (!interestId) return;
    const { data } = await rpc<CourseTeacher[]>("team_teacher_list", { p_interest_id: interestId });
    setTeachers(data ?? []);
  }, [interestId]);
  useEffect(() => {
    void load();
  }, [load]);
  return { teachers, reload: load };
}

export function useTeachingTeams(enabled: boolean) {
  const [teams, setTeams] = useState<TeachingTeam[] | null>(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(async () => {
    if (!enabled) {
      setTeams([]);
      return;
    }
    const { data, error } = await rpc<TeachingTeam[]>("my_teaching_teams");
    setFailed(!!error);
    setTeams(data ?? []);
  }, [enabled]);
  useEffect(() => {
    void load();
  }, [load]);
  return { teams, failed, reload: load };
}

/** Is the signed-in user a teacher of the course (or an admin)? */
export function useIsCourseTeacher(courseId: string | undefined, userId: string | undefined) {
  // null while checking.
  const [isTeacher, setIsTeacher] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    if (!userId) {
      setIsTeacher(false);
      return;
    }
    if (!courseId) return;
    setIsTeacher(null);
    void rpc<boolean>("is_course_teacher", { p_course_id: courseId }).then(({ data }) => {
      if (live) setIsTeacher(data === true);
    });
    return () => {
      live = false;
    };
  }, [courseId, userId]);
  return isTeacher;
}

/** Open (or find) the private conversation with someone in a course. */
export async function openThread(courseId: string, otherId: string) {
  return rpc<string>("open_course_thread", { p_course_id: courseId, p_other: otherId });
}

/** Open (or find) the private conversation with someone in a student team. */
export async function openTeamThread(interestId: string, otherId: string) {
  return rpc<string>("open_team_thread", { p_interest_id: interestId, p_other: otherId });
}

export async function markThreadRead(threadId: string) {
  await rpc("mark_course_thread_read", { p_thread_id: threadId });
  announceMessagesChanged();
}
