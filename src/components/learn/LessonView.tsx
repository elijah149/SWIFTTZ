import { AlertTriangle, CheckCircle2, Copy, Lightbulb, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CameraLab } from "@/components/learn/CameraLab";
import { CodeLab } from "@/components/learn/CodeLab";
import { DesignLab } from "@/components/learn/DesignLab";
import { DocLab } from "@/components/learn/DocLab";
import { FormsLab } from "@/components/learn/FormsLab";
import { CalcLab, MatchLab, OrderLab, WriteLab } from "@/components/learn/GenericLabs";
import { CalendarLab, MailLab, ShareLab } from "@/components/learn/GoogleLabs";
import { MergeLab } from "@/components/learn/MergeLab";
import { PdfLab } from "@/components/learn/PdfLab";
import { SheetLab } from "@/components/learn/SheetLab";
import { SlideLab } from "@/components/learn/SlideLab";
import { TimelineLab } from "@/components/learn/TimelineLab";
import { useI18n } from "@/lib/i18n";
import { pick, type Block, type L, type Lab, type QuickCheck } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

export function Notes({ blocks }: { blocks: Block[] }) {
  const { t, language } = useI18n();
  const p = (x: L) => pick(x, language);
  return (
    <div className="learn-notes space-y-5 text-[16px] leading-[1.7]">
      {blocks.map((b, i) => {
        switch (b.k) {
          case "p":
            return (
              <p key={i} className="text-foreground/90">
                {p(b.t)}
              </p>
            );
          case "h":
            return (
              <h3 key={i} className="pt-3 font-display text-xl font-semibold tracking-tight">
                {p(b.t)}
              </h3>
            );
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag
                key={i}
                className={cn(
                  "space-y-1.5 pl-6 text-foreground/90",
                  b.ordered ? "list-decimal" : "list-disc marker:text-primary",
                )}
              >
                {b.items.map((it, j) => (
                  <li key={j} className="pl-1">
                    {p(it)}
                  </li>
                ))}
              </Tag>
            );
          }
          case "tip":
            return (
              <div
                key={i}
                className="flex gap-3 rounded-xl border-l-4 border-primary bg-primary/8 px-4 py-3 text-[15px]"
              >
                <Lightbulb className="mt-1 size-4 shrink-0 text-primary" />
                <p>{p(b.t)}</p>
              </div>
            );
          case "warn":
            return (
              <div
                key={i}
                className="flex gap-3 rounded-xl border-l-4 border-amber-500 bg-amber-50 px-4 py-3 text-[15px] text-amber-950 dark:bg-amber-500/10 dark:text-amber-100"
              >
                <AlertTriangle className="mt-1 size-4 shrink-0 text-amber-600" />
                <p>{p(b.t)}</p>
              </div>
            );
          case "code":
            return <CodeBox key={i} code={b.code} caption={b.t ? p(b.t) : undefined} />;
          case "keys":
            return (
              <div key={i} className="overflow-hidden rounded-xl border">
                <div className="bg-muted/60 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {t("Njia za mkato")}
                </div>
                <table className="w-full text-sm">
                  <tbody>
                    {b.rows.map(([k, a], j) => (
                      <tr key={j} className="border-t">
                        <td className="w-1/2 px-4 py-2">
                          <kbd>{k}</kbd>
                        </td>
                        <td className="px-4 py-2">{typeof a === "string" ? a : p(a)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-xl border">
                <table className="w-full min-w-[480px] text-sm">
                  <thead className="bg-muted/60 text-left">
                    <tr>
                      {b.head.map((h, j) => (
                        <th key={j} className="px-4 py-2.5 font-semibold">
                          {typeof h === "string" ? h : p(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, j) => (
                      <tr key={j} className="border-t align-top">
                        {row.map((c, k) => (
                          <td
                            key={k}
                            className={cn(
                              "px-4 py-2.5",
                              typeof c === "string" && "font-mono text-[13px]",
                            )}
                          >
                            {typeof c === "string" ? c : p(c)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}

function CodeBox({ code, caption }: { code: string; caption?: string | undefined }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  return (
    <figure className="overflow-hidden rounded-xl border bg-[#f4f8f6] dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3 border-b px-4 py-1.5 text-xs text-muted-foreground">
        <span>{caption ?? t("Mfano")}</span>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(code).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            });
          }}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-black/5 dark:hover:bg-white/10"
        >
          <Copy className="size-3" /> {copied ? t("Imenakiliwa") : t("Nakili")}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-[15px] text-emerald-800 dark:text-emerald-300">
        {code}
      </pre>
    </figure>
  );
}

export function LabView({ lab, onPass }: { lab: Lab; onPass: () => void }) {
  switch (lab.kind) {
    case "sheet":
      return <SheetLab spec={lab} onPass={onPass} />;
    case "doc":
      return <DocLab spec={lab} onPass={onPass} />;
    case "pdf":
      return <PdfLab spec={lab} onPass={onPass} />;
    case "gmail":
      return <MailLab spec={lab} onPass={onPass} />;
    case "share":
      return <ShareLab spec={lab} onPass={onPass} />;
    case "calendar":
      return <CalendarLab spec={lab} onPass={onPass} />;
    case "merge":
      return <MergeLab spec={lab} onPass={onPass} />;
    case "slides":
      return <SlideLab spec={lab} onPass={onPass} />;
    case "forms":
      return <FormsLab spec={lab} onPass={onPass} />;
    case "order":
      return <OrderLab spec={lab} onPass={onPass} />;
    case "match":
      return <MatchLab spec={lab} onPass={onPass} />;
    case "calc":
      return <CalcLab spec={lab} onPass={onPass} />;
    case "code":
      return <CodeLab spec={lab} onPass={onPass} />;
    case "write":
      return <WriteLab spec={lab} onPass={onPass} />;
    case "design":
      return <DesignLab spec={lab} onPass={onPass} />;
    case "timeline":
      return <TimelineLab spec={lab} onPass={onPass} />;
    case "camera":
      return <CameraLab spec={lab} onPass={onPass} />;
  }
}

export function QuickQuiz({
  id,
  quiz,
  onPass,
}: {
  id: string;
  quiz: QuickCheck[];
  onPass: () => void;
}) {
  const { t, language } = useI18n();
  const [ans, setAns] = useState<(number | null)[]>(() => quiz.map(() => null));
  const [shown, setShown] = useState(false);
  useEffect(() => {
    setAns(quiz.map(() => null));
    setShown(false);
  }, [id, quiz]);
  const score = ans.filter((a, i) => a === quiz[i]?.answer).length;
  return (
    <div className="space-y-4">
      {quiz.map((q, i) => (
        <fieldset key={i} className="rounded-xl border bg-card p-4">
          <legend className="sr-only">{pick(q.q, language)}</legend>
          <p className="font-medium">
            {i + 1}. {pick(q.q, language)}
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {q.options.map((o, j) => {
              const chosen = ans[i] === j;
              const right = shown && j === q.answer;
              const wrong = shown && chosen && j !== q.answer;
              return (
                <label
                  key={j}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition",
                    chosen && !shown && "border-primary bg-primary/8",
                    right && "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10",
                    wrong && "border-destructive bg-destructive/8",
                  )}
                >
                  <input
                    type="radio"
                    name={`${id}-${i}`}
                    className="accent-[var(--primary)]"
                    checked={chosen}
                    onChange={() => {
                      setShown(false);
                      setAns((a) => a.map((x, k) => (k === i ? j : x)));
                    }}
                  />
                  {pick(o, language)}
                  {right && <CheckCircle2 className="ml-auto size-4 text-emerald-600" />}
                  {wrong && <XCircle className="ml-auto size-4 text-destructive" />}
                </label>
              );
            })}
          </div>
          {shown && <p className="mt-3 text-sm text-muted-foreground">{pick(q.why, language)}</p>}
        </fieldset>
      ))}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          onClick={() => {
            setShown(true);
            if (ans.every((a, i) => a === quiz[i]?.answer)) onPass();
          }}
          disabled={ans.some((a) => a === null)}
        >
          <CheckCircle2 /> {t("Angalia majibu")}
        </Button>
        {shown && (
          <span
            className={cn(
              "text-sm font-medium",
              score === quiz.length ? "text-emerald-600" : "text-muted-foreground",
            )}
          >
            {score}/{quiz.length} {t("sahihi")}
            {score === quiz.length ? ` · ${t("Safi sana!")}` : ` · ${t("Soma tena kisha ujaribu")}`}
          </span>
        )}
      </div>
    </div>
  );
}
