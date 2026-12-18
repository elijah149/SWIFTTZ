import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { GraduationCap, Trash2, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { HubAvatar } from "@/components/hub/HubAvatar";
import { roleLabel, useClassError } from "@/components/classroom/ClassroomParts";
import {
  raw,
  rpc,
  useCourseTeachers,
  useTeamTeachers,
  type StaffMember,
  type TeacherRole,
} from "@/lib/classroom";
import { courseText } from "@/lib/academy";
import type { CourseRow } from "@/lib/db";
import { useI18n } from "@/lib/i18n";
import { NiceSelect } from "@/components/ui/nice-select";

const ROLES: TeacherRole[] = ["lead", "instructor", "assistant"];

type Target = { kind: "course"; course: CourseRow } | { kind: "team"; id: string; name: string };

/** Admin: choose which staff members teach a course or a team, and their role. */
export function CourseTeachersDialog({
  course,
  team,
  onClose,
}: {
  course?: CourseRow;
  team?: { id: string; name: string };
  onClose: (changed: boolean) => void;
}) {
  const { t, language } = useI18n();
  const errorText = useClassError();
  const target: Target = course ? { kind: "course", course } : { kind: "team", ...team! };
  const isTeam = target.kind === "team";
  const placeId = target.kind === "course" ? target.course.id : target.id;
  const placeName =
    target.kind === "course" ? courseText(target.course, language).title : t(target.name);
  const table = isTeam ? "team_teachers" : "course_instructors";
  const key = isTeam ? "interest_id" : "course_id";
  const courseList = useCourseTeachers(isTeam ? undefined : placeId);
  const teamList = useTeamTeachers(isTeam ? placeId : undefined);
  const { teachers, reload } = isTeam ? teamList : courseList;
  const [staff, setStaff] = useState<StaffMember[] | null>(null);
  const [staffError, setStaffError] = useState<string | null>(null);
  const [pick, setPick] = useState("");
  const [role, setRole] = useState<TeacherRole>("instructor");
  const [busy, setBusy] = useState(false);
  const [changed, setChanged] = useState(false);

  const loadStaff = useCallback(async () => {
    const { data, error } = await rpc<StaffMember[]>("staff_directory");
    setStaffError(error ? errorText(error, "Orodha ya wafanyakazi haikupakia.") : null);
    setStaff(data ?? []);
  }, [errorText]);
  useEffect(() => {
    void loadStaff();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const assigned = useMemo(() => new Set((teachers ?? []).map((x) => x.user_id)), [teachers]);
  const options = (staff ?? []).filter((s) => !assigned.has(s.user_id));

  async function add() {
    if (!pick) return;
    setBusy(true);
    const { error } = await raw.from(table).insert({ [key]: placeId, user_id: pick, role });
    setBusy(false);
    if (error) return void toast.error(errorText(error, "Mwalimu hakuongezwa."));
    toast.success(
      isTeam ? t("Mwalimu ameongezwa kwenye timu.") : t("Mwalimu ameongezwa kwenye kozi."),
    );
    setPick("");
    setChanged(true);
    void reload();
  }

  async function setTeacherRole(userId: string, next: TeacherRole) {
    const { error } = await raw
      .from(table)
      .update({ role: next })
      .eq(key, placeId)
      .eq("user_id", userId);
    if (error) return void toast.error(errorText(error, "Imeshindikana."));
    setChanged(true);
    void reload();
  }

  async function remove(userId: string) {
    const { error } = await raw.from(table).delete().eq(key, placeId).eq("user_id", userId);
    if (error) return void toast.error(errorText(error, "Imeshindikana."));
    toast.success(
      isTeam ? t("Mwalimu ameondolewa kwenye timu.") : t("Mwalimu ameondolewa kwenye kozi."),
    );
    setChanged(true);
    void reload();
  }

  const select =
    "h-10 rounded-lg border border-input bg-background px-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20";

  return (
    <Dialog open onOpenChange={(o) => !o && onClose(changed)}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" aria-hidden />{" "}
            {isTeam ? t("Walimu wa timu") : t("Walimu wa kozi")}
          </DialogTitle>
          <DialogDescription>
            {placeName} —{" "}
            {isTeam
              ? t(
                  "walimu wa timu wanapanga mikutano, wanatuma matangazo na wanapokea ujumbe binafsi wa wanachama.",
                )
              : t(
                  "walimu wanaweza kutuma matangazo, kupanga madarasa, kuona wanafunzi na kupokea ujumbe wao binafsi.",
                )}
          </DialogDescription>
        </DialogHeader>

        <section>
          <h3 className="text-sm font-semibold">{t("Walimu sasa")}</h3>
          {teachers === null ? (
            <div className="mt-3 h-14 animate-pulse rounded-xl bg-secondary/60" />
          ) : teachers.length === 0 ? (
            <p className="mt-2 rounded-xl border border-dashed border-border p-4 text-sm text-muted-foreground">
              {isTeam
                ? t(
                    "Timu hii bado haina mwalimu. Wanachama hawataweza kutuma ujumbe hadi uongeze mmoja.",
                  )
                : t(
                    "Kozi hii bado haina mwalimu. Wanafunzi hawataweza kutuma ujumbe hadi uongeze mmoja.",
                  )}
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-border rounded-xl border border-border">
              {teachers.map((tc) => (
                <li key={tc.user_id} className="flex items-center gap-3 px-3 py-2.5">
                  <HubAvatar name={tc.full_name} src={tc.avatar_url} className="h-9 w-9" />
                  <span className="min-w-0 flex-1 truncate text-sm font-medium">
                    {tc.full_name}
                  </span>
                  <NiceSelect
                    className={select}
                    value={tc.role}
                    aria-label={t("Nafasi")}
                    onChange={(e) => void setTeacherRole(tc.user_id, e.target.value as TeacherRole)}
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {t(roleLabel(r))}
                      </option>
                    ))}
                  </NiceSelect>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive"
                    aria-label={t("Ondoa")}
                    onClick={() => void remove(tc.user_id)}
                  >
                    <Trash2 />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-border bg-secondary/30 p-4">
          <h3 className="text-sm font-semibold">{t("Ongeza mwalimu")}</h3>
          {staff === null ? (
            <div className="mt-3 h-10 animate-pulse rounded-lg bg-secondary/60" />
          ) : staffError ? (
            <p
              role="alert"
              className="mt-3 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
            >
              {staffError}
            </p>
          ) : options.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              {staff.length === 0
                ? t("Hakuna mfanyakazi (staff) bado.")
                : isTeam
                  ? t("Wafanyakazi wote tayari ni walimu wa timu hii.")
                  : t("Wafanyakazi wote tayari ni walimu wa kozi hii.")}{" "}
              <Link to="/admin/users" className="font-medium text-primary hover:underline">
                {t("Mpe mtumiaji nafasi ya staff kwenye Watumiaji")}
              </Link>
            </p>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              <NiceSelect
                className={`${select} min-w-0 flex-1`}
                value={pick}
                aria-label={t("Chagua mfanyakazi")}
                onChange={(e) => setPick(e.target.value)}
              >
                <option value="">{t("Chagua mfanyakazi...")}</option>
                {options.map((s) => (
                  <option key={s.user_id} value={s.user_id}>
                    {s.full_name}
                    {s.email ? ` · ${s.email}` : ""}
                    {s.is_admin ? ` (${t("Admin")})` : ""}
                  </option>
                ))}
              </NiceSelect>
              <NiceSelect
                className={select}
                value={role}
                aria-label={t("Nafasi")}
                onChange={(e) => setRole(e.target.value as TeacherRole)}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {t(roleLabel(r))}
                  </option>
                ))}
              </NiceSelect>
              <Button disabled={!pick || busy} onClick={() => void add()}>
                <UserPlus /> {t("Ongeza")}
              </Button>
            </div>
          )}
          <p className="mt-3 text-xs text-muted-foreground">
            {t(
              "Ni watumiaji wenye nafasi ya staff au admin pekee wanaoweza kuwa walimu. Ukimwondolea mtu nafasi ya staff, anaondolewa kwenye kozi zote moja kwa moja.",
            )}
          </p>
        </section>
      </DialogContent>
    </Dialog>
  );
}
