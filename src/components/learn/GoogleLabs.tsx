import { CalendarDays, Link2, Paperclip, Send, UserPlus, Video, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import type {
  CalendarLab as CalSpec,
  MailLab as MailSpec,
  ShareLab as ShareSpec,
  ShareRole,
} from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

const has = (a: string, b: string) => a.toLowerCase().includes(b.toLowerCase());

// ---- Gmail compose ------------------------------------------------------------

type Mail = { to: string; cc: string; bcc: string; subject: string; body: string; files: string[] };
const EMPTY_MAIL: Mail = { to: "", cc: "", bcc: "", subject: "", body: "", files: [] };
const FILES = ["CV_Asha_Mwakyusa.pdf", "Ripoti_ya_Mauzo.xlsx", "Picha_ya_mradi.jpg"];

function checkMail(spec: MailSpec, m: Mail, sent: boolean): boolean[] {
  return spec.checks.map((c) => {
    if (!sent) return false;
    if (c.field === "attachment") return m.files.some((f) => has(f, c.includes));
    return has(m[c.field], c.includes);
  });
}

export function MailLab({ spec, onPass }: { spec: MailSpec; onPass: () => void }) {
  const { t } = useI18n();
  const [m, setM] = useState<Mail>(EMPTY_MAIL);
  const [showCc, setShowCc] = useState(false);
  const [sent, setSent] = useState(false);
  const [pick, setPick] = useState(false);
  const [results, setResults] = useState<boolean[] | null>(null);
  const reset = () => {
    setM(EMPTY_MAIL);
    setSent(false);
    setResults(null);
    setShowCc(false);
  };
  useEffect(reset, [spec]);
  const check = (isSent = sent) => {
    const r = checkMail(spec, m, isSent);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };
  const set = (k: keyof Mail) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSent(false);
    setM((x) => ({ ...x, [k]: e.target.value }));
  };
  const row = "flex items-center gap-2 border-b px-3 py-1.5 text-sm";
  const inp = "h-8 min-w-0 flex-1 bg-transparent outline-none";

  return (
    <LabShell
      task={spec.task}
      app="Gmail · SwiftTech"
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={() => check()}
      onReset={reset}
      hint={spec.hint}
    >
      <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border bg-background shadow-lg">
        <div className="flex items-center justify-between bg-[#404040] px-3 py-2 text-sm text-white">
          <span>{t("Ujumbe mpya")}</span>
          <X className="size-4 opacity-70" />
        </div>
        <label className={row}>
          <span className="w-16 shrink-0 text-muted-foreground">{t("Kwa")}</span>
          <input className={inp} value={m.to} onChange={set("to")} placeholder="name@example.com" />
          {!showCc && (
            <button
              type="button"
              onClick={() => setShowCc(true)}
              className="text-xs text-muted-foreground hover:underline"
            >
              Cc Bcc
            </button>
          )}
        </label>
        {showCc && (
          <>
            <label className={row}>
              <span className="w-16 shrink-0 text-muted-foreground">Cc</span>
              <input className={inp} value={m.cc} onChange={set("cc")} />
            </label>
            <label className={row}>
              <span className="w-16 shrink-0 text-muted-foreground">Bcc</span>
              <input className={inp} value={m.bcc} onChange={set("bcc")} />
            </label>
          </>
        )}
        <label className={row}>
          <span className="w-16 shrink-0 text-muted-foreground">{t("Kichwa cha barua")}</span>
          <input className={inp} value={m.subject} onChange={set("subject")} />
        </label>
        <textarea
          value={m.body}
          onChange={set("body")}
          rows={7}
          className="w-full resize-y bg-transparent px-3 py-2 text-sm outline-none"
          placeholder={t("Andika ujumbe wako hapa...")}
        />
        {m.files.length > 0 && (
          <div className="flex flex-wrap gap-2 px-3 pb-2">
            {m.files.map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-1 rounded border bg-muted/50 px-2 py-1 text-xs"
              >
                <Paperclip className="size-3" /> {f}
                <button
                  type="button"
                  aria-label={t("Ondoa")}
                  onClick={() => setM((x) => ({ ...x, files: x.files.filter((y) => y !== f) }))}
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="relative flex items-center gap-2 border-t px-3 py-2">
          <Button
            className="rounded-full bg-[#0b57d0] hover:bg-[#0b57d0]/90"
            onClick={() => {
              setSent(true);
              check(true);
            }}
          >
            <Send /> {t("Tuma")}
          </Button>
          <button
            type="button"
            onClick={() => setPick((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-full hover:bg-muted"
            aria-label={t("Ambatisha faili")}
            title={t("Ambatisha faili")}
          >
            <Paperclip className="size-4" />
          </button>
          {pick && (
            <div className="absolute bottom-12 left-16 z-10 w-64 rounded-lg border bg-popover p-1 shadow-lg">
              <p className="px-2 py-1 text-[11px] text-muted-foreground">
                {t("Chagua faili kutoka kompyuta")}
              </p>
              {FILES.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setM((x) => (x.files.includes(f) ? x : { ...x, files: [...x.files, f] }));
                    setPick(false);
                    setSent(false);
                  }}
                  className="block w-full rounded px-2 py-1.5 text-left text-sm hover:bg-muted"
                >
                  {f}
                </button>
              ))}
            </div>
          )}
          {sent && (
            <span className="ml-auto text-xs text-emerald-600">
              {t("Ujumbe umetumwa (mazoezi)")}
            </span>
          )}
        </div>
      </div>
    </LabShell>
  );
}

// ---- Drive sharing ------------------------------------------------------------

type Share = {
  people: { email: string; role: ShareRole }[];
  access: "restricted" | "anyone";
  linkRole: ShareRole;
};
const ROLE_LABEL: Record<ShareRole, string> = {
  viewer: "Mtazamaji",
  commenter: "Mtoa maoni",
  editor: "Mhariri",
};

function checkShare(spec: ShareSpec, s: Share): boolean[] {
  return spec.checks.map((c) => {
    if (c.type === "person")
      return s.people.some(
        (p) => p.email.toLowerCase() === c.email.toLowerCase() && p.role === c.role,
      );
    if (c.type === "notInvited")
      return !s.people.some((p) => p.email.toLowerCase() === c.email.toLowerCase());
    return s.access === c.access && (!c.role || s.linkRole === c.role);
  });
}

export function ShareLab({ spec, onPass }: { spec: ShareSpec; onPass: () => void }) {
  const { t } = useI18n();
  const blank: Share = { people: [], access: "restricted", linkRole: "viewer" };
  const [s, setS] = useState<Share>(blank);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<ShareRole>("editor");
  const [results, setResults] = useState<boolean[] | null>(null);
  const reset = () => {
    setS(blank);
    setEmail("");
    setResults(null);
  };
  useEffect(reset, [spec]); // eslint-disable-line react-hooks/exhaustive-deps
  const add = () => {
    const e = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(e)) return;
    setS((x) => ({ ...x, people: [...x.people.filter((p) => p.email !== e), { email: e, role }] }));
    setEmail("");
  };
  const check = () => {
    const r = checkShare(spec, s);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };
  const sel = "h-9 rounded-md border bg-background px-2 text-sm";
  return (
    <LabShell
      task={spec.task}
      app="Google Drive · SwiftTech"
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={check}
      onReset={reset}
      hint={spec.hint}
    >
      <div className="mx-auto max-w-xl rounded-2xl border bg-background p-5 shadow-lg">
        <h4 className="text-lg font-medium">
          {t("Shiriki")} “{spec.file}”
        </h4>
        <div className="mt-3 flex flex-wrap gap-2">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder={t("Ongeza watu kwa barua pepe")}
            className="h-9 min-w-0 flex-1 rounded-md border bg-background px-3 text-sm"
          />
          <NiceSelect
            value={role}
            onChange={(e) => setRole(e.target.value as ShareRole)}
            className={sel}
            aria-label={t("Ruhusa")}
          >
            {(Object.keys(ROLE_LABEL) as ShareRole[]).map((r) => (
              <option key={r} value={r}>
                {t(ROLE_LABEL[r])}
              </option>
            ))}
          </NiceSelect>
          <Button onClick={add} className="bg-[#0b57d0] hover:bg-[#0b57d0]/90">
            <UserPlus /> {t("Ongeza")}
          </Button>
        </div>
        <p className="mt-4 text-sm font-medium">{t("Watu wenye ruhusa")}</p>
        <ul className="mt-2 space-y-2 text-sm">
          <li className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold">
              W
            </span>
            <span className="flex-1">{t("Wewe (mmiliki)")}</span>
            <span className="text-xs text-muted-foreground">{t("Mmiliki")}</span>
          </li>
          {s.people.map((p) => (
            <li key={p.email} className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-sky-100 text-xs font-semibold text-sky-800">
                {p.email[0]?.toUpperCase()}
              </span>
              <span className="min-w-0 flex-1 truncate">{p.email}</span>
              <NiceSelect
                value={p.role}
                onChange={(e) =>
                  setS((x) => ({
                    ...x,
                    people: x.people.map((y) =>
                      y.email === p.email ? { ...y, role: e.target.value as ShareRole } : y,
                    ),
                  }))
                }
                className={cn(sel, "h-8 text-xs")}
              >
                {(Object.keys(ROLE_LABEL) as ShareRole[]).map((r) => (
                  <option key={r} value={r}>
                    {t(ROLE_LABEL[r])}
                  </option>
                ))}
              </NiceSelect>
              <button
                type="button"
                aria-label={t("Ondoa")}
                onClick={() =>
                  setS((x) => ({ ...x, people: x.people.filter((y) => y.email !== p.email) }))
                }
              >
                <X className="size-4 text-muted-foreground" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm font-medium">{t("Ufikiaji wa jumla")}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2 rounded-lg bg-muted/50 p-3 text-sm">
          <Link2 className="size-4" />
          <NiceSelect
            value={s.access}
            onChange={(e) => setS((x) => ({ ...x, access: e.target.value as Share["access"] }))}
            className={sel}
          >
            <option value="restricted">{t("Imezuiliwa (walioongezwa tu)")}</option>
            <option value="anyone">{t("Yeyote mwenye kiungo")}</option>
          </NiceSelect>
          {s.access === "anyone" && (
            <NiceSelect
              value={s.linkRole}
              onChange={(e) => setS((x) => ({ ...x, linkRole: e.target.value as ShareRole }))}
              className={sel}
            >
              {(Object.keys(ROLE_LABEL) as ShareRole[]).map((r) => (
                <option key={r} value={r}>
                  {t(ROLE_LABEL[r])}
                </option>
              ))}
            </NiceSelect>
          )}
        </div>
      </div>
    </LabShell>
  );
}

// ---- Calendar event -----------------------------------------------------------

type Ev = {
  title: string;
  date: string;
  start: string;
  end: string;
  guests: string[];
  meet: boolean;
};

const mins = (h: string) => {
  const [a, b] = h.split(":").map(Number);
  return (a ?? 0) * 60 + (b ?? 0);
};

function checkCal(spec: CalSpec, e: Ev, saved: boolean): boolean[] {
  return spec.checks.map((c) => {
    if (!saved) return false;
    switch (c.type) {
      case "title":
        return has(e.title, c.includes);
      case "date":
        return e.date === c.value;
      case "time":
        return e.start === c.start && mins(e.end) - mins(e.start) === c.minutes;
      case "guest":
        return e.guests.some((g) => g.toLowerCase() === c.email.toLowerCase());
      case "meet":
        return e.meet;
    }
  });
}

export function CalendarLab({ spec, onPass }: { spec: CalSpec; onPass: () => void }) {
  const { t } = useI18n();
  const blank: Ev = {
    title: "",
    date: spec.date,
    start: "09:00",
    end: "10:00",
    guests: [],
    meet: false,
  };
  const [e, setE] = useState<Ev>(blank);
  const [guest, setGuest] = useState("");
  const [saved, setSaved] = useState(false);
  const [results, setResults] = useState<boolean[] | null>(null);
  const reset = () => {
    setE(blank);
    setGuest("");
    setSaved(false);
    setResults(null);
  };
  useEffect(reset, [spec]); // eslint-disable-line react-hooks/exhaustive-deps
  const check = (isSaved = saved) => {
    const r = checkCal(spec, e, isSaved);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };
  const upd = (patch: Partial<Ev>) => {
    setSaved(false);
    setE((x) => ({ ...x, ...patch }));
  };
  const addGuest = () => {
    const g = guest.trim();
    if (/^\S+@\S+\.\S+$/.test(g)) upd({ guests: [...e.guests.filter((x) => x !== g), g] });
    setGuest("");
  };
  const times = Array.from(
    { length: 24 * 2 },
    (_, i) => `${String(Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`,
  );
  const sel = "h-9 rounded-md border bg-background px-2 text-sm";
  return (
    <LabShell
      task={spec.task}
      app="Google Calendar · SwiftTech"
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={() => check()}
      onReset={reset}
      hint={spec.hint}
    >
      <div className="mx-auto max-w-xl space-y-3 rounded-2xl border bg-background p-5 shadow-lg">
        <input
          value={e.title}
          onChange={(x) => upd({ title: x.target.value })}
          placeholder={t("Ongeza kichwa")}
          className="h-11 w-full border-b-2 border-[#0b57d0]/40 bg-transparent text-xl outline-none focus:border-[#0b57d0]"
        />
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <CalendarDays className="size-4 text-muted-foreground" />
          <input
            type="date"
            value={e.date}
            onChange={(x) => upd({ date: x.target.value })}
            className={sel}
            aria-label={t("Tarehe")}
          />
          <NiceSelect
            value={e.start}
            onChange={(x) => upd({ start: x.target.value })}
            className={sel}
            aria-label={t("Kuanza")}
          >
            {times.map((h) => (
              <option key={h}>{h}</option>
            ))}
          </NiceSelect>
          <span>–</span>
          <NiceSelect
            value={e.end}
            onChange={(x) => upd({ end: x.target.value })}
            className={sel}
            aria-label={t("Kuisha")}
          >
            {times.map((h) => (
              <option key={h}>{h}</option>
            ))}
          </NiceSelect>
        </div>
        <Button
          variant={e.meet ? "secondary" : "outline"}
          onClick={() => upd({ meet: !e.meet })}
          className={cn(e.meet && "text-[#0b57d0]")}
        >
          <Video />{" "}
          {e.meet ? "meet.google.com/swt-prac-tis" : t("Ongeza mkutano wa video wa Google Meet")}
        </Button>
        <div className="flex gap-2">
          <input
            value={guest}
            onChange={(x) => setGuest(x.target.value)}
            onKeyDown={(x) => x.key === "Enter" && addGuest()}
            placeholder={t("Ongeza wageni (barua pepe)")}
            className="h-9 min-w-0 flex-1 rounded-md border bg-background px-3 text-sm"
          />
          <Button variant="outline" onClick={addGuest}>
            <UserPlus /> {t("Ongeza")}
          </Button>
        </div>
        {e.guests.length > 0 && (
          <ul className="flex flex-wrap gap-2 text-xs">
            {e.guests.map((g) => (
              <li
                key={g}
                className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1"
              >
                {g}
                <button
                  type="button"
                  aria-label={t("Ondoa")}
                  onClick={() => upd({ guests: e.guests.filter((x) => x !== g) })}
                >
                  <X className="size-3" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center justify-end gap-3 pt-1">
          {saved && (
            <span className="text-xs text-emerald-600">{t("Tukio limehifadhiwa (mazoezi)")}</span>
          )}
          <Button
            className="bg-[#0b57d0] hover:bg-[#0b57d0]/90"
            onClick={() => {
              setSaved(true);
              check(true);
            }}
          >
            {t("Hifadhi")}
          </Button>
        </div>
      </div>
    </LabShell>
  );
}
