import { Copy, Eye, GraduationCap, Plus, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";
import type { FormCheck, FormQType, FormsLab as Spec } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

type Q = {
  id: number;
  title: string;
  type: FormQType;
  options: string[];
  required: boolean;
  answer: number | null;
  points: number;
  email: boolean;
};
type Form = { title: string; desc: string; quiz: boolean; qs: Q[] };

const TYPES: { id: FormQType; sw: string; en: string }[] = [
  { id: "short", sw: "Jibu fupi", en: "Short answer" },
  { id: "paragraph", sw: "Aya", en: "Paragraph" },
  { id: "multiple", sw: "Chaguo moja (Multiple choice)", en: "Multiple choice" },
  { id: "checkbox", sw: "Visanduku (Checkboxes)", en: "Checkboxes" },
  { id: "dropdown", sw: "Orodha (Dropdown)", en: "Dropdown" },
  { id: "scale", sw: "Kipimo (Linear scale)", en: "Linear scale" },
  { id: "date", sw: "Tarehe", en: "Date" },
];
const withOptions = (t: FormQType) => t === "multiple" || t === "checkbox" || t === "dropdown";
let qid = 1;
const newQ = (): Q => ({
  id: qid++,
  title: "",
  type: "multiple",
  options: ["Option 1"],
  required: false,
  answer: null,
  points: 0,
  email: false,
});

function checkForm(checks: FormCheck[], f: Form) {
  return checks.map((c) => {
    switch (c.type) {
      case "title":
        return f.title.toLowerCase().includes(c.includes.toLowerCase());
      case "count":
        return f.qs.filter((q) => q.title.trim()).length >= c.min;
      case "question":
        return f.qs.some(
          (q) =>
            q.type === c.qtype &&
            q.title.trim() &&
            (!c.minOptions || q.options.filter((o) => o.trim()).length >= c.minOptions),
        );
      case "required":
        return f.qs.filter((q) => q.required).length >= c.min;
      case "quiz":
        return f.quiz && f.qs.some((q) => withOptions(q.type) && q.answer !== null && q.points > 0);
      case "validation":
        return f.qs.some((q) => q.type === "short" && q.email);
    }
  });
}

/** A Google Forms builder: questions, types, required, quiz answer keys and email validation. */
export function FormsLab({ spec, onPass }: { spec: Spec; onPass: () => void }) {
  const { t, language } = useI18n();
  const blank = (): Form => ({ title: "", desc: "", quiz: false, qs: [newQ()] });
  const [f, setF] = useState<Form>(blank);
  const [preview, setPreview] = useState(false);
  const [results, setResults] = useState<boolean[] | null>(null);
  const reset = () => {
    setF(blank());
    setPreview(false);
    setResults(null);
  };
  useEffect(reset, [spec]);
  const updQ = (id: number, patch: Partial<Q>) =>
    setF((x) => ({ ...x, qs: x.qs.map((q) => (q.id === id ? { ...q, ...patch } : q)) }));
  const check = () => {
    const r = checkForm(spec.checks, f);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };

  return (
    <LabShell
      task={spec.task}
      app="Google Forms · SwiftTech"
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={check}
      onReset={reset}
      hint={spec.hint}
    >
      <div className="rounded-xl border bg-[#f0ebf8] p-3 sm:p-5 dark:bg-violet-950/30">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-sm">
          <label className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1.5">
            <GraduationCap className="size-4 text-[#673ab7]" />
            {t("Fanya kuwa jaribio (Quiz)")}
            <Switch checked={f.quiz} onCheckedChange={(v) => setF((x) => ({ ...x, quiz: v }))} />
          </label>
          <Button
            size="sm"
            variant="outline"
            className="ml-auto bg-background"
            onClick={() => setPreview((v) => !v)}
          >
            <Eye /> {preview ? t("Rudi kuhariri") : t("Hakiki")}
          </Button>
        </div>

        <div className="mx-auto max-w-2xl space-y-3">
          <div className="rounded-lg border-t-8 border-[#673ab7] bg-background p-4 shadow-sm">
            {preview ? (
              <>
                <h4 className="text-2xl font-medium">{f.title || t("Fomu isiyo na jina")}</h4>
                {f.desc && <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>}
              </>
            ) : (
              <>
                <input
                  value={f.title}
                  onChange={(e) => setF((x) => ({ ...x, title: e.target.value }))}
                  placeholder={t("Kichwa cha fomu")}
                  aria-label={t("Kichwa cha fomu")}
                  className="w-full border-b bg-transparent py-1 text-2xl outline-none focus:border-[#673ab7]"
                />
                <input
                  value={f.desc}
                  onChange={(e) => setF((x) => ({ ...x, desc: e.target.value }))}
                  placeholder={t("Maelezo ya fomu")}
                  className="mt-2 w-full border-b bg-transparent py-1 text-sm outline-none"
                />
              </>
            )}
          </div>

          {f.qs.map((q, qi) =>
            preview ? (
              <div key={q.id} className="rounded-lg bg-background p-4 text-sm shadow-sm">
                <p className="font-medium">
                  {q.title || `${t("Swali")} ${qi + 1}`}{" "}
                  {q.required && <span className="text-destructive">*</span>}
                  {f.quiz && q.points > 0 && (
                    <span className="ml-2 text-xs text-muted-foreground">({q.points} pt)</span>
                  )}
                </p>
                <div className="mt-2 space-y-1.5">
                  {withOptions(q.type) ? (
                    q.type === "dropdown" ? (
                      <NiceSelect className="h-9 rounded border px-2">
                        {q.options.map((o, i) => (
                          <option key={i}>{o}</option>
                        ))}
                      </NiceSelect>
                    ) : (
                      q.options.map((o, i) => (
                        <label key={i} className="flex items-center gap-2">
                          <input
                            type={q.type === "checkbox" ? "checkbox" : "radio"}
                            name={`p${q.id}`}
                          />{" "}
                          {o}
                        </label>
                      ))
                    )
                  ) : q.type === "scale" ? (
                    <div className="flex gap-3">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <label key={n} className="flex flex-col items-center text-xs">
                          {n}
                          <input type="radio" name={`p${q.id}`} />
                        </label>
                      ))}
                    </div>
                  ) : (
                    <input
                      type={q.type === "date" ? "date" : q.email ? "email" : "text"}
                      className="h-9 w-full max-w-sm border-b bg-transparent outline-none"
                      placeholder={q.email ? "name@example.com" : ""}
                    />
                  )}
                </div>
              </div>
            ) : (
              <div
                key={q.id}
                className="rounded-lg border-l-4 border-[#4285f4] bg-background p-4 shadow-sm"
              >
                <div className="flex flex-wrap gap-2">
                  <input
                    value={q.title}
                    onChange={(e) => updQ(q.id, { title: e.target.value })}
                    placeholder={`${t("Swali")} ${qi + 1}`}
                    aria-label={`${t("Swali")} ${qi + 1}`}
                    className="h-10 min-w-0 flex-1 rounded bg-muted/50 px-3 text-sm outline-none focus:bg-muted"
                  />
                  <NiceSelect
                    value={q.type}
                    onChange={(e) => updQ(q.id, { type: e.target.value as FormQType })}
                    className="h-10 rounded border bg-background px-2 text-sm"
                    aria-label={t("Aina ya swali")}
                  >
                    {TYPES.map((x) => (
                      <option key={x.id} value={x.id}>
                        {language === "en" ? x.en : x.sw}
                      </option>
                    ))}
                  </NiceSelect>
                </div>
                {withOptions(q.type) && (
                  <ul className="mt-3 space-y-1.5">
                    {q.options.map((o, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <span
                          className={cn(
                            "size-4 shrink-0 border-2 border-muted-foreground/50",
                            q.type === "checkbox" ? "rounded-sm" : "rounded-full",
                          )}
                        />
                        <input
                          value={o}
                          onChange={(e) =>
                            updQ(q.id, {
                              options: q.options.map((x, k) => (k === i ? e.target.value : x)),
                            })
                          }
                          aria-label={`${t("Chaguo")} ${i + 1}`}
                          className="h-8 min-w-0 flex-1 border-b bg-transparent outline-none"
                        />
                        {f.quiz && (
                          <button
                            type="button"
                            onClick={() => updQ(q.id, { answer: i })}
                            className={cn(
                              "rounded px-1.5 py-0.5 text-[11px]",
                              q.answer === i
                                ? "bg-emerald-100 text-emerald-800"
                                : "text-muted-foreground hover:bg-muted",
                            )}
                          >
                            {q.answer === i ? `✓ ${t("Jibu sahihi")}` : t("Weka jibu")}
                          </button>
                        )}
                        <button
                          type="button"
                          aria-label={t("Ondoa")}
                          onClick={() =>
                            updQ(q.id, { options: q.options.filter((_, k) => k !== i) })
                          }
                        >
                          <X className="size-4 text-muted-foreground" />
                        </button>
                      </li>
                    ))}
                    <li>
                      <button
                        type="button"
                        onClick={() =>
                          updQ(q.id, { options: [...q.options, `Option ${q.options.length + 1}`] })
                        }
                        className="text-sm text-muted-foreground hover:underline"
                      >
                        + {t("Ongeza chaguo")}
                      </button>
                    </li>
                  </ul>
                )}
                {q.type === "short" && (
                  <label className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <Switch checked={q.email} onCheckedChange={(v) => updQ(q.id, { email: v })} />{" "}
                    Response validation: {t("lazima iwe barua pepe")}
                  </label>
                )}
                <div className="mt-3 flex flex-wrap items-center justify-end gap-3 border-t pt-3 text-sm">
                  {f.quiz && withOptions(q.type) && (
                    <label className="mr-auto flex items-center gap-1 text-xs">
                      {t("Alama")}
                      <input
                        type="number"
                        min={0}
                        value={q.points}
                        onChange={(e) => updQ(q.id, { points: Number(e.target.value) })}
                        className="h-8 w-16 rounded border bg-background px-2"
                      />
                    </label>
                  )}
                  <button
                    type="button"
                    aria-label={t("Nakili swali")}
                    onClick={() => setF((x) => ({ ...x, qs: [...x.qs, { ...q, id: qid++ }] }))}
                  >
                    <Copy className="size-4 text-muted-foreground" />
                  </button>
                  <button
                    type="button"
                    aria-label={t("Futa swali")}
                    onClick={() => setF((x) => ({ ...x, qs: x.qs.filter((y) => y.id !== q.id) }))}
                  >
                    <Trash2 className="size-4 text-muted-foreground" />
                  </button>
                  <label className="flex items-center gap-2 text-xs">
                    {t("Lazima (Required)")}
                    <Switch
                      checked={q.required}
                      onCheckedChange={(v) => updQ(q.id, { required: v })}
                    />
                  </label>
                </div>
              </div>
            ),
          )}
          {!preview && (
            <Button
              variant="outline"
              className="w-full bg-background"
              onClick={() => setF((x) => ({ ...x, qs: [...x.qs, newQ()] }))}
            >
              <Plus /> {t("Ongeza swali")}
            </Button>
          )}
        </div>
      </div>
    </LabShell>
  );
}
