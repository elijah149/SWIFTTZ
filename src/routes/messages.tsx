import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  BookOpen,
  Inbox,
  Lock,
  MessagesSquare,
  Search,
  SendHorizontal,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HubAvatar } from "@/components/hub/HubAvatar";
import { useClassError } from "@/components/classroom/ClassroomParts";
import { useAuth } from "@/lib/auth";
import {
  announceMessagesChanged,
  markThreadRead,
  raw,
  useMyThreads,
  useThreadMessages,
  type ThreadMessage,
  type ThreadSummary,
} from "@/lib/classroom";
import { tStatic, useI18n, type Language } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Search = { thread?: string };

export const Route = createFileRoute("/messages")({
  validateSearch: (s: Record<string, unknown>): Search =>
    typeof s["thread"] === "string" && /^[0-9a-f-]{36}$/i.test(s["thread"])
      ? { thread: s["thread"] }
      : {},
  head: () => ({
    meta: [
      { title: tStatic("Ujumbe — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic("Mazungumzo binafsi kati ya wanafunzi na walimu wa kozi."),
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: MessagesPage,
});

function locale(lang: Language) {
  return lang === "en" ? "en-GB" : "sw-TZ";
}

function shortWhen(iso: string | null, lang: Language) {
  if (!iso) return "";
  const d = new Date(iso);
  const now = new Date();
  if (d.toDateString() === now.toDateString())
    return d.toLocaleTimeString(locale(lang), { hour: "2-digit", minute: "2-digit" });
  if (now.getTime() - d.getTime() < 6 * 24 * 3600_000)
    return d.toLocaleDateString(locale(lang), { weekday: "short" });
  return d.toLocaleDateString(locale(lang), { day: "numeric", month: "short" });
}

function MessagesPage() {
  const { t } = useI18n();
  const { user, loading } = useAuth();
  const { thread: threadId } = Route.useSearch();
  const navigate = useNavigate();
  const { threads, reload } = useMyThreads(!!user);
  const [query, setQuery] = useState("");
  const { language } = useI18n();

  const active = threads?.find((x) => x.id === threadId) ?? null;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return threads ?? [];
    return (threads ?? []).filter((x) =>
      `${x.other_name} ${x.course_title} ${x.course_title_en ?? ""}`.toLowerCase().includes(q),
    );
  }, [threads, query]);

  if (loading) {
    return <div className="mx-auto h-[70dvh] max-w-6xl animate-pulse px-4 py-10" />;
  }
  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <MessagesSquare className="mx-auto h-12 w-12 text-primary" aria-hidden />
        <h1 className="mt-4 font-display text-2xl font-bold">{t("Ujumbe")}</h1>
        <p className="mt-2 text-muted-foreground">
          {t("Ingia ili uone mazungumzo yako na walimu au wanafunzi.")}
        </p>
        <Button asChild className="mt-6">
          <Link to="/login">{t("Ingia")}</Link>
        </Button>
      </div>
    );
  }

  const open = (id: string) => void navigate({ to: "/messages", search: { thread: id } });

  return (
    <div className="mx-auto max-w-6xl px-0 py-0 sm:px-4 sm:py-8">
      <div className="flex h-[calc(100dvh-4rem)] min-h-[480px] overflow-hidden sm:h-[calc(100dvh-11rem)] border-border bg-card sm:rounded-3xl sm:border sm:shadow-card">
        {/* Conversation list */}
        <aside
          className={cn(
            "flex w-full flex-col border-border md:w-80 md:shrink-0 md:border-r",
            threadId && "hidden md:flex",
          )}
        >
          <div className="border-b border-border p-4">
            <h1 className="flex items-center gap-2 font-display text-xl font-bold">
              <MessagesSquare className="h-5 w-5 text-primary" aria-hidden /> {t("Ujumbe wangu")}
            </h1>
            <label className="relative mt-3 block">
              <span className="sr-only">{t("Tafuta mazungumzo")}</span>
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Tafuta jina au kozi")}
                className="h-10 w-full rounded-full border border-input bg-secondary pl-9 pr-3 text-sm outline-hidden focus:ring-2 focus:ring-ring"
              />
            </label>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            {threads === null ? (
              <div className="space-y-2 p-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-16 animate-pulse rounded-xl bg-secondary/60" />
                ))}
              </div>
            ) : threads.length === 0 ? (
              <EmptyInbox />
            ) : (
              <ul className="p-2">
                {filtered.map((x) => (
                  <li key={x.id}>
                    <button
                      type="button"
                      onClick={() => open(x.id)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors",
                        x.id === threadId ? "bg-primary/10" : "hover:bg-secondary/70",
                      )}
                    >
                      <HubAvatar name={x.other_name} src={x.other_avatar} className="h-11 w-11" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span
                            className={cn(
                              "truncate text-sm",
                              x.unread > 0 ? "font-bold" : "font-medium",
                            )}
                          >
                            {x.other_name}
                          </span>
                          <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">
                            {shortWhen(x.last_message_at, language)}
                          </span>
                        </span>
                        <span className="block truncate text-xs text-primary">
                          {x.my_side === "student" ? t("Mwalimu") : t("Mwanafunzi")} ·{" "}
                          {x.place === "team"
                            ? `${t("Timu")} ${t(x.course_title)}`
                            : language === "en" && x.course_title_en
                              ? x.course_title_en
                              : x.course_title}
                        </span>
                        <span className="flex items-center gap-2">
                          <span
                            className={cn(
                              "truncate text-xs",
                              x.unread > 0 ? "text-foreground" : "text-muted-foreground",
                            )}
                          >
                            {x.last_message_preview
                              ? `${x.last_sender_id === user.id ? `${t("Wewe")}: ` : ""}${x.last_message_preview}`
                              : t("Hakuna ujumbe bado")}
                          </span>
                          {x.unread > 0 && (
                            <span className="ml-auto flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-primary-foreground">
                              {x.unread}
                            </span>
                          )}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>

        {/* Conversation */}
        <section className={cn("min-w-0 flex-1 flex-col", threadId ? "flex" : "hidden md:flex")}>
          {active ? (
            <Conversation
              key={active.id}
              thread={active}
              userId={user.id}
              onBack={() => void navigate({ to: "/messages", search: {} })}
              onSent={() => void reload()}
            />
          ) : threadId && threads !== null ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center text-muted-foreground">
              <p>{t("Mazungumzo haya hayakupatikana.")}</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => void navigate({ to: "/messages", search: {} })}
              >
                <ArrowLeft /> {t("Rudi kwenye ujumbe")}
              </Button>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Inbox className="h-8 w-8" aria-hidden />
              </span>
              <p className="mt-4 font-display text-lg font-semibold">{t("Chagua mazungumzo")}</p>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                {t("Ujumbe wako na walimu au wanafunzi wa kozi unaonekana kwenu wawili tu.")}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function EmptyInbox() {
  const { t } = useI18n();
  return (
    <div className="p-6 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <MessagesSquare className="h-7 w-7" aria-hidden />
      </span>
      <p className="mt-4 font-medium">{t("Bado huna mazungumzo")}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {t(
          "Fungua kozi uliyojiandikisha au timu yako, kisha bonyeza 'Ujumbe' karibu na jina la mwalimu ili kuanza.",
        )}
      </p>
      <Button asChild variant="outline" size="sm" className="mt-4">
        <Link to="/academy">
          <BookOpen /> {t("Nenda Academy")}
        </Link>
      </Button>
    </div>
  );
}

function dayLabel(iso: string, lang: Language, t: (s: string) => string) {
  const d = new Date(iso);
  const today = new Date();
  const yesterday = new Date(Date.now() - 24 * 3600_000);
  if (d.toDateString() === today.toDateString()) return t("Leo");
  if (d.toDateString() === yesterday.toDateString()) return t("Jana");
  return d.toLocaleDateString(locale(lang), { weekday: "long", day: "numeric", month: "long" });
}

function Conversation({
  thread,
  userId,
  onBack,
  onSent,
}: {
  thread: ThreadSummary;
  userId: string;
  onBack: () => void;
  onSent: () => void;
}) {
  const { t, language } = useI18n();
  const errorText = useClassError();
  const { messages, reload } = useThreadMessages(thread.id);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [pending, setPending] = useState<ThreadMessage[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);

  const all = useMemo(() => [...(messages ?? []), ...pending], [messages, pending]);
  const lastId = all.at(-1)?.id;

  // Keep the newest message in view, and mark the conversation read.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lastId]);
  useEffect(() => {
    if (messages) void markThreadRead(thread.id);
  }, [thread.id, messages]);

  async function send() {
    const body = draft.trim();
    if (!body || sending) return;
    if (body.length > 2000) {
      toast.error(t("Ujumbe usizidi herufi 2000."));
      return;
    }
    setSending(true);
    const temp: ThreadMessage = {
      id: `pending-${Date.now()}`,
      thread_id: thread.id,
      sender_id: userId,
      body,
      created_at: new Date().toISOString(),
    };
    setPending((p) => [...p, temp]);
    setDraft("");
    const { error } = await raw
      .from("course_messages")
      .insert({ thread_id: thread.id, sender_id: userId, body });
    setSending(false);
    if (error) {
      setPending((p) => p.filter((m) => m.id !== temp.id));
      setDraft(body);
      toast.error(errorText(error, "Ujumbe haukutumwa."));
      return;
    }
    await reload();
    setPending((p) => p.filter((m) => m.id !== temp.id));
    onSent();
    announceMessagesChanged();
    box.current?.focus();
  }

  const isTeam = thread.place === "team";
  const courseTitle = isTeam
    ? `${t("Timu")} ${t(thread.course_title)}`
    : language === "en" && thread.course_title_en
      ? thread.course_title_en
      : thread.course_title;

  let lastDay = "";
  return (
    <>
      <header className="flex items-center gap-3 border-b border-border px-3 py-3 sm:px-5">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={t("Rudi")}
          onClick={onBack}
        >
          <ArrowLeft />
        </Button>
        <HubAvatar name={thread.other_name} src={thread.other_avatar} className="h-10 w-10" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{thread.other_name}</p>
          <Link
            to={isTeam ? "/team/$slug" : "/academy/$slug"}
            params={{ slug: thread.course_slug }}
            className="block truncate text-xs text-primary hover:underline"
          >
            {thread.my_side === "student"
              ? t("Mwalimu")
              : isTeam
                ? t("Mwanachama")
                : t("Mwanafunzi")}{" "}
            · {courseTitle}
          </Link>
        </div>
      </header>

      <div
        ref={scroller}
        className="min-h-0 flex-1 overflow-y-auto bg-secondary/30 px-3 py-4 sm:px-6"
      >
        <p className="mx-auto mb-4 flex max-w-md items-center justify-center gap-2 rounded-full bg-card px-3 py-1.5 text-center text-xs text-muted-foreground shadow-sm">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
          {t("Mazungumzo binafsi: wewe na")} {thread.other_name} {t("pekee ndio mnayaona.")}
        </p>
        {messages === null ? (
          <div className="space-y-3">
            <div className="h-10 w-1/2 animate-pulse rounded-2xl bg-secondary" />
            <div className="ml-auto h-10 w-1/3 animate-pulse rounded-2xl bg-secondary" />
          </div>
        ) : all.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            {thread.my_side === "student"
              ? t("Andika swali lako kwa mwalimu. Eleza unachohitaji na ulichojaribu tayari.")
              : t("Andika ujumbe wa kwanza kwa mwanafunzi.")}
          </p>
        ) : (
          <ol className="space-y-1.5">
            {all.map((m, i) => {
              const mine = m.sender_id === userId;
              const day = new Date(m.created_at).toDateString();
              const showDay = day !== lastDay;
              lastDay = day;
              const next = all[i + 1];
              const tail = !next || next.sender_id !== m.sender_id;
              return (
                <li key={m.id}>
                  {showDay && (
                    <p className="my-3 text-center text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                      {dayLabel(m.created_at, language, t)}
                    </p>
                  )}
                  <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
                    <div
                      className={cn(
                        "max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2 text-sm shadow-sm sm:max-w-[70%]",
                        mine ? "bg-primary text-primary-foreground" : "bg-card text-foreground",
                        tail && (mine ? "rounded-br-md" : "rounded-bl-md"),
                        m.id.startsWith("pending-") && "opacity-60",
                      )}
                    >
                      {m.body}
                      <span
                        className={cn(
                          "mt-0.5 block text-right text-[10px]",
                          mine ? "text-primary-foreground/75" : "text-muted-foreground",
                        )}
                      >
                        {new Date(m.created_at).toLocaleTimeString(locale(language), {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {thread.can_write ? (
        <form
          className="flex items-end gap-2 border-t border-border bg-card p-3"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <label className="min-w-0 flex-1">
            <span className="sr-only">{t("Andika ujumbe")}</span>
            <textarea
              ref={box}
              rows={1}
              value={draft}
              maxLength={2000}
              onChange={(e) => {
                setDraft(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  void send();
                }
              }}
              placeholder={t("Andika ujumbe...")}
              title={t("Enter kutuma, Shift+Enter mstari mpya")}
              className="block max-h-40 min-h-11 w-full resize-none rounded-2xl border border-input bg-background px-4 py-2.5 text-sm outline-hidden focus:ring-2 focus:ring-ring"
            />
          </label>
          <Button
            type="submit"
            size="icon"
            className="h-11 w-11 shrink-0 rounded-full"
            disabled={!draft.trim() || sending}
            aria-label={t("Tuma")}
          >
            <SendHorizontal />
          </Button>
        </form>
      ) : (
        <p className="flex items-center justify-center gap-2 border-t border-border bg-card p-4 text-center text-sm text-muted-foreground">
          <Lock className="h-4 w-4" aria-hidden />
          {t(
            "Mazungumzo haya yamefungwa kwa sababu mwanafunzi ameondoka kwenye kozi au timu, au mwalimu hafundishi tena hapo.",
          )}
        </p>
      )}
    </>
  );
}
