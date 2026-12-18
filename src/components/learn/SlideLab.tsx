import {
  ArrowDown,
  ArrowUp,
  Copy,
  ImagePlus,
  MonitorPlay,
  Palette,
  Plus,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import type { SlideCheck, SlideLab as Spec, SlideLayout } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

type Anim = { target: "title" | "body" | "image"; effect: string };
type Slide = {
  id: number;
  layout: SlideLayout;
  title: string;
  body: string;
  notes: string;
  image: boolean;
  transition: string;
  anims: Anim[];
};

const THEMES = {
  office: { name: "Office", bg: "#ffffff", fg: "#1f2937", accent: "#2b579a", sub: "#6b7280" },
  savanna: { name: "Savanna", bg: "#0f3d2e", fg: "#fdf6e3", accent: "#f5b041", sub: "#c9d8cf" },
  ion: {
    name: "Ion",
    bg: "linear-gradient(135deg,#0e7490,#155e75)",
    fg: "#ffffff",
    accent: "#fde047",
    sub: "#cffafe",
  },
  night: { name: "Night", bg: "#111827", fg: "#f9fafb", accent: "#38bdf8", sub: "#9ca3af" },
  kitenge: {
    name: "Kitenge",
    bg: "repeating-linear-gradient(135deg,#fff7ed 0 22px,#ffedd5 22px 44px)",
    fg: "#7c2d12",
    accent: "#ea580c",
    sub: "#9a3412",
  },
} as const;
type ThemeId = keyof typeof THEMES;
const LAYOUTS: { id: SlideLayout; sw: string; en: string }[] = [
  { id: "title", sw: "Slaidi ya kichwa", en: "Title Slide" },
  { id: "title-content", sw: "Kichwa na maudhui", en: "Title and Content" },
  { id: "two-content", sw: "Maudhui mawili", en: "Two Content" },
  { id: "section", sw: "Kichwa cha sehemu", en: "Section Header" },
  { id: "title-only", sw: "Kichwa tu", en: "Title Only" },
  { id: "blank", sw: "Tupu", en: "Blank" },
];
const TRANSITIONS = ["None", "Fade", "Push", "Wipe", "Morph"];
const EFFECTS = ["Appear", "Fade", "Fly In", "Zoom", "Wipe"];

let seq = 1;
const mk = (s: Partial<Slide>): Slide => ({
  id: seq++,
  layout: "title-content",
  title: "",
  body: "",
  notes: "",
  image: false,
  transition: "None",
  anims: [],
  ...s,
});
const bullets = (s: Slide) =>
  s.body
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
const has = (a: string, b: string) => a.toLowerCase().includes(b.toLowerCase());

function checkSlides(checks: SlideCheck[], slides: Slide[], theme: ThemeId, presented: boolean) {
  return checks.map((c) => {
    const s = "index" in c ? slides[c.index] : undefined;
    switch (c.type) {
      case "count":
        return slides.length >= c.min;
      case "layout":
        return s?.layout === c.layout;
      case "title":
        return !!s && has(s.title, c.includes);
      case "bullets":
        return !!s && bullets(s).length >= c.min;
      case "maxBullets":
        return slides.every((x) => bullets(x).length <= c.max);
      case "theme":
        return theme !== "office";
      case "transition": {
        const pool = c.all ? slides : slides.slice(1);
        return (
          pool.length > 0 &&
          pool.every((x) => x.transition !== "None" && (!c.effect || x.transition === c.effect))
        );
      }
      case "animation":
        return !!s?.anims.some(
          (a) => a.target === c.target && (!c.effect || a.effect === c.effect),
        );
      case "animOrder":
        return s?.anims[0]?.target === c.first;
      case "notes":
        return !!s && s.notes.trim().length >= c.min;
      case "order":
        return c.titles.every((tt, i) => has(slides[i]?.title ?? "", tt));
      case "image":
        return !!s?.image;
      case "presented":
        return presented;
    }
  });
}

/** A small PowerPoint / Google Slides editor with themes, transitions, animations and a slide show. */
export function SlideLab({ spec, onPass }: { spec: Spec; onPass: () => void }) {
  const { t, language } = useI18n();
  const gs = spec.flavor === "gslides";
  const [slides, setSlides] = useState<Slide[]>([]);
  const [cur, setCur] = useState(0);
  const [theme, setTheme] = useState<ThemeId>("office");
  const [tab, setTab] = useState<"design" | "transitions" | "animations">("design");
  const [show, setShow] = useState<{ i: number; step: number } | null>(null);
  const [presented, setPresented] = useState(false);
  const [results, setResults] = useState<boolean[] | null>(null);
  const [newAnim, setNewAnim] = useState<Anim>({ target: "title", effect: "Fade" });

  const reset = () => {
    setSlides(
      spec.slides.map((s) =>
        mk({
          ...s,
          title: s.title ?? "",
          body: s.body ?? "",
          notes: s.notes ?? "",
          image: !!s.image,
        }),
      ),
    );
    setCur(0);
    setTheme("office");
    setShow(null);
    setPresented(false);
    setResults(null);
  };
  useEffect(reset, [spec]);

  const s = slides[cur];
  const upd = (patch: Partial<Slide>) =>
    setSlides((all) => all.map((x, i) => (i === cur ? { ...x, ...patch } : x)));
  const move = (d: number) =>
    setSlides((all) => {
      const j = cur + d;
      if (j < 0 || j >= all.length) return all;
      const n = [...all];
      [n[cur], n[j]] = [n[j]!, n[cur]!];
      setCur(j);
      return n;
    });
  const check = (p = presented) => {
    const r = checkSlides(spec.checks, slides, theme, p);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };

  const T = THEMES[theme];
  const layoutName = (l: SlideLayout) => {
    const x = LAYOUTS.find((y) => y.id === l)!;
    return language === "en" ? x.en : x.sw;
  };

  // How many animation steps are visible in the slide show.
  const visible = (sl: Slide, step: number, target: Anim["target"]) => {
    const k = sl.anims.findIndex((a) => a.target === target);
    return k < 0 || k < step;
  };

  const showNext = () => {
    if (!show) return;
    const sl = slides[show.i]!;
    if (show.step < sl.anims.length) return setShow({ ...show, step: show.step + 1 });
    if (show.i + 1 < slides.length) return setShow({ i: show.i + 1, step: 0 });
    setPresented(true);
    setShow(null);
  };

  return (
    <LabShell
      task={spec.task}
      app={gs ? "Google Slides · SwiftTech" : "PowerPoint · SwiftTech"}
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={() => check()}
      onReset={reset}
      hint={spec.hint}
    >
      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div
          className={cn(
            "flex flex-wrap items-center gap-1 border-b px-2 py-1.5 text-xs",
            gs ? "bg-[#fef7e0] dark:bg-amber-500/10" : "bg-[#c43e1c] text-white",
          )}
        >
          <NiceSelect
            aria-label={t("Slaidi mpya")}
            value=""
            onChange={(e) => {
              if (!e.target.value) return;
              const sl = mk({ layout: e.target.value as SlideLayout });
              setSlides((all) => [...all.slice(0, cur + 1), sl, ...all.slice(cur + 1)]);
              setCur(cur + 1);
            }}
            className="h-8 rounded bg-white/95 px-2 text-xs text-slate-900"
          >
            <option value="">+ {t("Slaidi mpya")} ▾</option>
            {LAYOUTS.map((l) => (
              <option key={l.id} value={l.id}>
                {language === "en" ? l.en : l.sw}
              </option>
            ))}
          </NiceSelect>
          <IconBtn
            label={t("Nakili slaidi")}
            onClick={() =>
              s &&
              (setSlides((all) => [...all.slice(0, cur + 1), mk({ ...s }), ...all.slice(cur + 1)]),
              setCur(cur + 1))
            }
          >
            <Copy className="size-4" />
          </IconBtn>
          <IconBtn
            label={t("Futa slaidi")}
            onClick={() =>
              slides.length > 1 &&
              (setSlides((all) => all.filter((_, i) => i !== cur)), setCur(Math.max(0, cur - 1)))
            }
          >
            <Trash2 className="size-4" />
          </IconBtn>
          <IconBtn label={t("Sogeza juu")} onClick={() => move(-1)}>
            <ArrowUp className="size-4" />
          </IconBtn>
          <IconBtn label={t("Sogeza chini")} onClick={() => move(1)}>
            <ArrowDown className="size-4" />
          </IconBtn>
          <IconBtn label={t("Ingiza picha")} onClick={() => s && upd({ image: !s.image })}>
            <ImagePlus className="size-4" />
          </IconBtn>
          <button
            type="button"
            onClick={() => setShow({ i: 0, step: 0 })}
            className={cn(
              "ml-auto inline-flex h-8 items-center gap-1 rounded px-2.5 font-semibold",
              gs ? "bg-[#fbbc04] text-slate-900" : "bg-white/20 hover:bg-white/30",
            )}
          >
            <MonitorPlay className="size-4" /> {t("Onyesha (F5)")}
          </button>
        </div>

        <div className="grid md:grid-cols-[150px_minmax(0,1fr)_240px]">
          {/* thumbnails */}
          <ol className="flex gap-2 overflow-x-auto border-b bg-muted/30 p-2 md:max-h-[520px] md:flex-col md:overflow-y-auto md:border-b-0 md:border-r">
            {slides.map((sl, i) => (
              <li key={sl.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setCur(i)}
                  className={cn(
                    "flex w-32 items-start gap-1.5 text-left text-[10px]",
                    i === cur && "font-semibold",
                  )}
                  aria-current={i === cur ? "true" : undefined}
                >
                  <span className="pt-0.5 text-muted-foreground">{i + 1}</span>
                  <span
                    className={cn(
                      "aspect-video w-full overflow-hidden rounded border p-1.5 leading-tight",
                      i === cur && "ring-2 ring-[#c43e1c]",
                    )}
                    style={{ background: T.bg, color: T.fg }}
                  >
                    <span className="line-clamp-2 block font-semibold">{sl.title || "—"}</span>
                    {sl.transition !== "None" && (
                      <span className="mt-0.5 block text-[8px] opacity-70">★ {sl.transition}</span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          {/* canvas + editors */}
          <div className="min-w-0 space-y-3 bg-[#e8eaed] p-3 dark:bg-slate-800">
            {s && <SlideView slide={s} theme={theme} step={99} visible={visible} />}
            {s && (
              <div className="grid gap-2 rounded-lg bg-background p-3 text-sm">
                <div className="flex flex-wrap gap-2">
                  <NiceSelect
                    value={s.layout}
                    onChange={(e) => upd({ layout: e.target.value as SlideLayout })}
                    className="h-9 rounded-md border bg-background px-2"
                    aria-label="Layout"
                  >
                    {LAYOUTS.map((l) => (
                      <option key={l.id} value={l.id}>
                        {layoutName(l.id)}
                      </option>
                    ))}
                  </NiceSelect>
                  <input
                    value={s.title}
                    onChange={(e) => upd({ title: e.target.value })}
                    placeholder={t("Kichwa cha slaidi")}
                    aria-label={t("Kichwa cha slaidi")}
                    className="h-9 min-w-0 flex-1 rounded-md border bg-background px-3"
                  />
                </div>
                {s.layout !== "blank" && s.layout !== "title-only" && (
                  <textarea
                    value={s.body}
                    onChange={(e) => upd({ body: e.target.value })}
                    rows={3}
                    placeholder={
                      s.layout === "title"
                        ? t("Kichwa kidogo (subtitle)")
                        : t("Pointi moja kwa kila mstari")
                    }
                    aria-label={t("Maudhui ya slaidi")}
                    className="w-full resize-y rounded-md border bg-background px-3 py-2"
                  />
                )}
                <textarea
                  value={s.notes}
                  onChange={(e) => upd({ notes: e.target.value })}
                  rows={2}
                  placeholder={t("Bofya kuongeza Speaker Notes")}
                  aria-label="Speaker notes"
                  className="w-full resize-y rounded-md border border-dashed bg-muted/30 px-3 py-2 text-xs"
                />
              </div>
            )}
          </div>

          {/* side panel */}
          <div className="border-t p-3 text-sm md:border-l md:border-t-0">
            <div className="mb-3 grid grid-cols-3 gap-1 rounded-lg bg-muted p-1 text-[11px] font-medium">
              {(
                [
                  ["design", t("Muundo"), Palette],
                  ["transitions", "Transitions", Wand2],
                  ["animations", "Animations", Sparkles],
                ] as const
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={cn(
                    "flex flex-col items-center gap-0.5 rounded-md px-1 py-1.5",
                    tab === id && "bg-background shadow-sm",
                  )}
                >
                  <Icon className="size-3.5" /> {label}
                </button>
              ))}
            </div>
            {tab === "design" && (
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(THEMES) as ThemeId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTheme(id)}
                    className={cn(
                      "aspect-video rounded-md border p-1.5 text-left text-[10px] font-semibold",
                      theme === id && "ring-2 ring-primary",
                    )}
                    style={{ background: THEMES[id].bg, color: THEMES[id].fg }}
                  >
                    {THEMES[id].name}
                    <span
                      className="mt-1 block h-1 w-6 rounded"
                      style={{ background: THEMES[id].accent }}
                    />
                  </button>
                ))}
              </div>
            )}
            {tab === "transitions" && s && (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {TRANSITIONS.map((tr) => (
                    <Button
                      key={tr}
                      size="sm"
                      variant={s.transition === tr ? "default" : "outline"}
                      onClick={() => upd({ transition: tr })}
                    >
                      {tr}
                    </Button>
                  ))}
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  className="w-full"
                  onClick={() =>
                    setSlides((all) => all.map((x) => ({ ...x, transition: s.transition })))
                  }
                >
                  {t("Tumia kwa slaidi zote")}
                </Button>
              </div>
            )}
            {tab === "animations" && s && (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  <NiceSelect
                    value={newAnim.target}
                    onChange={(e) =>
                      setNewAnim((a) => ({ ...a, target: e.target.value as Anim["target"] }))
                    }
                    className="h-8 rounded border bg-background px-1.5 text-xs"
                    aria-label={t("Kitu")}
                  >
                    <option value="title">{t("Kichwa")}</option>
                    <option value="body">{t("Maudhui")}</option>
                    <option value="image">{t("Picha")}</option>
                  </NiceSelect>
                  <NiceSelect
                    value={newAnim.effect}
                    onChange={(e) => setNewAnim((a) => ({ ...a, effect: e.target.value }))}
                    className="h-8 rounded border bg-background px-1.5 text-xs"
                    aria-label={t("Athari")}
                  >
                    {EFFECTS.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </NiceSelect>
                  <Button
                    size="sm"
                    onClick={() =>
                      upd({
                        anims: [...s.anims.filter((a) => a.target !== newAnim.target), newAnim],
                      })
                    }
                  >
                    <Plus /> {t("Ongeza")}
                  </Button>
                </div>
                <p className="text-[11px] font-semibold text-muted-foreground">Animation Pane</p>
                <ol className="space-y-1">
                  {s.anims.map((a, i) => (
                    <li
                      key={a.target}
                      className="flex items-center gap-1 rounded border px-2 py-1 text-xs"
                    >
                      <span className="w-4 text-muted-foreground">{i + 1}</span>
                      <span className="flex-1">
                        {a.effect} ·{" "}
                        {a.target === "title"
                          ? t("Kichwa")
                          : a.target === "body"
                            ? t("Maudhui")
                            : t("Picha")}
                      </span>
                      <button
                        type="button"
                        aria-label={t("Sogeza juu")}
                        onClick={() =>
                          i > 0 &&
                          upd({
                            anims: s.anims.map((x, k) =>
                              k === i - 1 ? s.anims[i]! : k === i ? s.anims[i - 1]! : x,
                            ),
                          })
                        }
                      >
                        <ArrowUp className="size-3" />
                      </button>
                      <button
                        type="button"
                        aria-label={t("Ondoa")}
                        onClick={() => upd({ anims: s.anims.filter((_, k) => k !== i) })}
                      >
                        <X className="size-3" />
                      </button>
                    </li>
                  ))}
                  {s.anims.length === 0 && (
                    <li className="text-xs text-muted-foreground">
                      {t("Hakuna animation kwenye slaidi hii.")}
                    </li>
                  )}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>

      {show && slides[show.i] && (
        <div
          role="dialog"
          aria-label={t("Onyesho la slaidi")}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
          onClick={showNext}
          onKeyDown={(e) => {
            if (e.key === "Escape") setShow(null);
            else if (["ArrowRight", " ", "Enter", "PageDown"].includes(e.key)) showNext();
          }}
          tabIndex={-1}
          ref={(el) => el?.focus()}
        >
          <div
            key={show.i}
            className={cn(
              "w-full max-w-4xl",
              slides[show.i]!.transition !== "None" && "animate-fade-up",
            )}
          >
            <SlideView
              slide={slides[show.i]!}
              theme={theme}
              step={show.step}
              visible={visible}
              big
            />
          </div>
          <p className="mt-3 text-xs text-white/60">
            {show.i + 1}/{slides.length} · {t("Bofya au bonyeza → kuendelea, Esc kutoka")}
          </p>
        </div>
      )}
    </LabShell>
  );
}

function SlideView({
  slide,
  theme,
  step,
  visible,
  big,
}: {
  slide: Slide;
  theme: ThemeId;
  step: number;
  visible: (s: Slide, step: number, target: Anim["target"]) => boolean;
  big?: boolean;
}) {
  const T = THEMES[theme];
  const b = bullets(slide);
  const show = (k: Anim["target"]) => visible(slide, step, k);
  const fade = (k: Anim["target"]) =>
    cn("transition-opacity duration-500", show(k) ? "opacity-100" : "opacity-0");
  const image = slide.image && (
    <div
      className={cn("flex items-center justify-center rounded-lg", fade("image"))}
      style={{ background: `${T.accent}33` }}
    >
      <svg viewBox="0 0 120 80" className="h-full max-h-40 w-full" aria-hidden>
        <circle cx="88" cy="22" r="10" fill={T.accent} />
        <path d="M5 75 L40 30 L62 55 L78 40 L115 75 Z" fill={T.accent} opacity="0.85" />
      </svg>
    </div>
  );
  const fs = big ? "text-[clamp(18px,3.2vw,40px)]" : "text-[clamp(14px,2.2vw,24px)]";
  const bs = big ? "text-[clamp(13px,1.9vw,22px)]" : "text-[clamp(11px,1.4vw,15px)]";
  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-md shadow-lg"
      style={{ background: T.bg, color: T.fg }}
    >
      <div className="absolute inset-0 flex flex-col p-[5%]">
        {slide.layout === "title" && (
          <div className="m-auto text-center">
            <h4 className={cn("font-bold leading-tight", fs, fade("title"))}>{slide.title}</h4>
            <span
              className="mx-auto my-3 block h-1 w-16 rounded"
              style={{ background: T.accent }}
            />
            <p className={cn(bs, fade("body"))} style={{ color: T.sub }}>
              {b.join(" · ")}
            </p>
          </div>
        )}
        {slide.layout === "section" && (
          <div className="my-auto border-l-8 pl-4" style={{ borderColor: T.accent }}>
            <h4 className={cn("font-bold", fs, fade("title"))}>{slide.title}</h4>
            <p className={cn(bs, fade("body"))} style={{ color: T.sub }}>
              {b[0]}
            </p>
          </div>
        )}
        {(slide.layout === "title-content" ||
          slide.layout === "two-content" ||
          slide.layout === "title-only") && (
          <>
            <h4 className={cn("font-bold leading-tight", fs, fade("title"))}>{slide.title}</h4>
            <span className="my-2 block h-1 w-12 rounded" style={{ background: T.accent }} />
            <div
              className={cn(
                "grid min-h-0 flex-1 gap-4",
                (slide.image || slide.layout === "two-content") && "grid-cols-2",
              )}
            >
              {slide.layout !== "title-only" && (
                <ul
                  className={cn(
                    "space-y-1",
                    bs,
                    fade("body"),
                    slide.layout === "two-content" && !slide.image && "col-span-2 columns-2",
                  )}
                >
                  {b.map((x, i) => (
                    <li key={i} className="flex gap-2">
                      <span style={{ color: T.accent }}>•</span>
                      {x}
                    </li>
                  ))}
                </ul>
              )}
              {image}
            </div>
          </>
        )}
        {slide.layout === "blank" && image}
      </div>
    </div>
  );
}

function IconBtn({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className="inline-flex size-8 items-center justify-center rounded hover:bg-black/10"
    >
      {children}
    </button>
  );
}
