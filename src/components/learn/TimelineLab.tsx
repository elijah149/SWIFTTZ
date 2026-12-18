import {
  ArrowLeft,
  ArrowRight,
  Captions,
  Download,
  Music,
  Scissors,
  Trash2,
  Type,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import type { TimelineCheck, TimelineClip, TimelineLab as Spec } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

type Clip = TimelineClip & {
  inP: number;
  outP: number;
  speed: number;
  transition: "none" | "fade" | "slide";
};
type State = {
  clips: Clip[];
  aspect: "9:16" | "16:9" | "1:1";
  texts: { text: string; at: number }[];
  music: string | null;
  musicVol: number;
  captions: boolean;
  exported: { resolution: string; fps: number } | null;
};
const TRACKS = ["Afro Pop Upbeat", "Lo-fi Chill", "Corporate Light", "Bongo Flava Beat (licensed)"];
const len = (c: Clip) => (c.outP - c.inP) / c.speed;

function checkTimeline(checks: TimelineCheck[], s: State) {
  const total = s.clips.reduce((a, c) => a + len(c), 0);
  return checks.map((c) => {
    switch (c.type) {
      case "order": {
        const ids = s.clips.map((x) => x.id).filter((x) => c.ids.includes(x));
        return ids.join() === c.ids.join();
      }
      case "removed":
        return !s.clips.some((x) => x.id === c.id);
      case "trimmed": {
        const x = s.clips.find((y) => y.id === c.id);
        return !!x && len(x) <= c.maxDur + 0.01;
      }
      case "maxDuration":
        return total <= c.seconds + 0.01 && total > 0;
      case "transitions":
        return s.clips.slice(1).filter((x) => x.transition !== "none").length >= c.min;
      case "text":
        return s.texts.some((x) => x.text.toLowerCase().includes(c.includes.toLowerCase()));
      case "music":
        return !!s.music;
      case "musicVolume":
        return !!s.music && s.musicVol <= c.max;
      case "aspect":
        return s.aspect === c.value;
      case "captions":
        return s.captions;
      case "speed":
        return s.clips.find((x) => x.id === c.id)?.speed === c.value;
      case "exported":
        return (
          !!s.exported &&
          (!c.resolution || s.exported.resolution === c.resolution) &&
          (!c.fps || s.exported.fps === c.fps)
        );
    }
  });
}

/** A CapCut-style editing timeline: order, trim, speed, transitions, text, music, captions and export. */
export function TimelineLab({ spec, onPass }: { spec: Spec; onPass: () => void }) {
  const { t } = useI18n();
  const init = (): State => ({
    clips: spec.clips.map((c) => ({ ...c, inP: 0, outP: c.dur, speed: 1, transition: "none" })),
    aspect: "16:9",
    texts: [],
    music: null,
    musicVol: 100,
    captions: false,
    exported: null,
  });
  const [s, setS] = useState<State>(init);
  const [sel, setSel] = useState<string | null>(null);
  const [txt, setTxt] = useState("");
  const [res, setRes] = useState("1080p");
  const [fps, setFps] = useState(30);
  const [results, setResults] = useState<boolean[] | null>(null);
  const reset = () => {
    setS(init());
    setSel(null);
    setResults(null);
  };
  useEffect(reset, [spec]); // eslint-disable-line react-hooks/exhaustive-deps

  const cur = s.clips.find((c) => c.id === sel) ?? null;
  const total = useMemo(() => s.clips.reduce((a, c) => a + len(c), 0), [s.clips]);
  const updClip = (patch: Partial<Clip>) =>
    sel &&
    setS((x) => ({
      ...x,
      exported: null,
      clips: x.clips.map((c) => (c.id === sel ? { ...c, ...patch } : c)),
    }));
  const move = (d: number) =>
    setS((x) => {
      const i = x.clips.findIndex((c) => c.id === sel);
      const j = i + d;
      if (i < 0 || j < 0 || j >= x.clips.length) return x;
      const clips = [...x.clips];
      [clips[i], clips[j]] = [clips[j]!, clips[i]!];
      return { ...x, clips, exported: null };
    });
  const check = (st = s) => {
    const r = checkTimeline(spec.checks, st);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };
  const frame =
    s.aspect === "9:16"
      ? "aspect-[9/16] h-64"
      : s.aspect === "1:1"
        ? "aspect-square h-56"
        : "aspect-video w-full max-w-md";
  const preview = cur ?? s.clips[0];

  return (
    <LabShell
      task={spec.task}
      app="Video editor · SwiftTech"
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={() => check()}
      onReset={reset}
      hint={spec.hint}
    >
      <div className="overflow-hidden rounded-xl border bg-[#111] text-white shadow-sm">
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-3 py-2 text-xs">
          <span className="font-semibold">{t("Uwiano")}</span>
          {(["9:16", "16:9", "1:1"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setS((x) => ({ ...x, aspect: a, exported: null }))}
              className={cn(
                "rounded px-2 py-1",
                s.aspect === a ? "bg-white text-black" : "bg-white/10 hover:bg-white/20",
              )}
            >
              {a}
            </button>
          ))}
          <span className="ml-auto tabular-nums text-white/70">
            {t("Muda")}: {total.toFixed(1)}s
          </span>
        </div>

        <div className="flex justify-center bg-black p-4">
          <div
            className={cn(
              "relative flex items-center justify-center overflow-hidden rounded",
              frame,
            )}
            style={{ background: preview?.color ?? "#333" }}
          >
            <span className="text-sm font-semibold opacity-80">{preview?.name}</span>
            {s.texts[0] && (
              <span className="absolute top-3 rounded bg-black/50 px-2 py-0.5 text-xs font-bold">
                {s.texts[0].text}
              </span>
            )}
            {s.captions && (
              <span className="absolute bottom-3 rounded bg-black/70 px-2 py-0.5 text-[11px]">
                “Karibu SwiftTech Tz…”
              </span>
            )}
          </div>
        </div>

        <div className="space-y-2 border-t border-white/10 p-3">
          <div
            className="flex items-stretch gap-1 overflow-x-auto pb-1"
            role="list"
            aria-label={t("Mstari wa video")}
          >
            {s.clips.map((c, i) => (
              <div key={c.id} className="flex items-stretch" role="listitem">
                {i > 0 && (
                  <button
                    type="button"
                    title={t("Mpito (transition)")}
                    aria-label={`${t("Mpito")} ${i}`}
                    onClick={() =>
                      setS((x) => ({
                        ...x,
                        exported: null,
                        clips: x.clips.map((y) =>
                          y.id === c.id
                            ? {
                                ...y,
                                transition:
                                  y.transition === "none"
                                    ? "fade"
                                    : y.transition === "fade"
                                      ? "slide"
                                      : "none",
                              }
                            : y,
                        ),
                      }))
                    }
                    className={cn(
                      "mx-0.5 w-6 shrink-0 rounded text-[10px]",
                      c.transition === "none"
                        ? "bg-white/10 text-white/50"
                        : "bg-amber-400 text-black",
                    )}
                  >
                    {c.transition === "none" ? "+" : c.transition === "fade" ? "F" : "S"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSel(c.id)}
                  className={cn(
                    "flex h-14 shrink-0 flex-col justify-between rounded px-2 py-1 text-left text-[11px]",
                    sel === c.id && "ring-2 ring-white",
                  )}
                  style={{ background: c.color, width: `${Math.max(56, len(c) * 18)}px` }}
                  aria-pressed={sel === c.id}
                >
                  <span className="truncate font-semibold">{c.name}</span>
                  <span className="tabular-nums opacity-80">
                    {len(c).toFixed(1)}s{c.speed !== 1 ? ` · ${c.speed}x` : ""}
                  </span>
                </button>
              </div>
            ))}
          </div>
          <div className="flex h-6 items-center gap-1 rounded bg-white/5 px-2 text-[11px] text-white/70">
            <Music className="size-3" />{" "}
            {s.music ? `${s.music} · ${s.musicVol}%` : t("Hakuna muziki")}
            {s.texts.length > 0 && (
              <span className="ml-3 inline-flex items-center gap-1">
                <Type className="size-3" /> {s.texts.length}
              </span>
            )}
            {s.captions && (
              <span className="ml-3 inline-flex items-center gap-1">
                <Captions className="size-3" /> CC
              </span>
            )}
          </div>
        </div>

        <div className="grid gap-3 border-t border-white/10 bg-[#1b1b1b] p-3 text-xs md:grid-cols-3">
          <div className="space-y-2">
            <p className="font-semibold">{t("Kipande kilichochaguliwa")}</p>
            {!cur ? (
              <p className="text-white/60">{t("Bofya kipande kwenye mstari.")}</p>
            ) : (
              <>
                <label className="block">
                  <span className="text-white/70">
                    <Scissors className="mr-1 inline size-3" />
                    Trim: {cur.inP.toFixed(1)}s – {cur.outP.toFixed(1)}s
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={cur.dur}
                    step={0.5}
                    value={cur.inP}
                    onChange={(e) =>
                      updClip({ inP: Math.min(Number(e.target.value), cur.outP - 0.5) })
                    }
                    className="w-full"
                    aria-label={t("Mwanzo wa kipande")}
                  />
                  <input
                    type="range"
                    min={0}
                    max={cur.dur}
                    step={0.5}
                    value={cur.outP}
                    onChange={(e) =>
                      updClip({ outP: Math.max(Number(e.target.value), cur.inP + 0.5) })
                    }
                    className="w-full"
                    aria-label={t("Mwisho wa kipande")}
                  />
                </label>
                <div className="flex flex-wrap gap-1">
                  {[0.5, 1, 2].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => updClip({ speed: v })}
                      className={cn(
                        "rounded px-2 py-1",
                        cur.speed === v ? "bg-white text-black" : "bg-white/10",
                      )}
                    >
                      {v}x
                    </button>
                  ))}
                </div>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="h-8"
                    onClick={() => move(-1)}
                    aria-label={t("Sogeza kushoto")}
                  >
                    <ArrowLeft />
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="h-8"
                    onClick={() => move(1)}
                    aria-label={t("Sogeza kulia")}
                  >
                    <ArrowRight />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="h-8"
                    onClick={() => (
                      setS((x) => ({
                        ...x,
                        exported: null,
                        clips: x.clips.filter((c) => c.id !== cur.id),
                      })),
                      setSel(null)
                    )}
                    aria-label={t("Futa kipande")}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </>
            )}
          </div>
          <div className="space-y-2">
            <p className="font-semibold">{t("Maandishi, muziki na manukuu")}</p>
            <div className="flex gap-1">
              <input
                value={txt}
                onChange={(e) => setTxt(e.target.value)}
                placeholder={t("Andika maandishi ya juu")}
                className="h-8 min-w-0 flex-1 rounded bg-white/10 px-2"
                aria-label={t("Andika maandishi ya juu")}
              />
              <Button
                size="sm"
                variant="secondary"
                className="h-8"
                onClick={() =>
                  txt.trim() &&
                  (setS((x) => ({
                    ...x,
                    exported: null,
                    texts: [...x.texts, { text: txt.trim(), at: 0 }],
                  })),
                  setTxt(""))
                }
              >
                <Type /> {t("Ongeza")}
              </Button>
            </div>
            <NiceSelect
              value={s.music ?? ""}
              onChange={(e) =>
                setS((x) => ({ ...x, exported: null, music: e.target.value || null }))
              }
              className="h-8 w-full rounded bg-white/10 px-2"
              aria-label={t("Muziki")}
            >
              <option value="">{t("Hakuna muziki")}</option>
              {TRACKS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </NiceSelect>
            <label className="flex items-center gap-2">
              <span className="w-24 text-white/70">
                {t("Sauti ya muziki")} {s.musicVol}%
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={s.musicVol}
                onChange={(e) =>
                  setS((x) => ({ ...x, exported: null, musicVol: Number(e.target.value) }))
                }
                className="flex-1"
                aria-label={t("Sauti ya muziki")}
              />
            </label>
            <Button
              size="sm"
              variant={s.captions ? "default" : "secondary"}
              className="h-8 w-full"
              onClick={() => setS((x) => ({ ...x, exported: null, captions: !x.captions }))}
            >
              <Captions /> {t("Manukuu ya moja kwa moja (Auto captions)")}
            </Button>
          </div>
          <div className="space-y-2">
            <p className="font-semibold">{t("Hamisha (Export)")}</p>
            <div className="flex gap-1">
              <NiceSelect
                value={res}
                onChange={(e) => setRes(e.target.value)}
                className="h-8 flex-1 rounded bg-white/10 px-2"
                aria-label={t("Ubora")}
              >
                {["480p", "720p", "1080p", "4K"].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </NiceSelect>
              <NiceSelect
                value={fps}
                onChange={(e) => setFps(Number(e.target.value))}
                className="h-8 flex-1 rounded bg-white/10 px-2"
                aria-label="FPS"
              >
                {[24, 25, 30, 60].map((r) => (
                  <option key={r} value={r}>
                    {r} fps
                  </option>
                ))}
              </NiceSelect>
            </div>
            <Button
              size="sm"
              className="h-9 w-full bg-white text-black hover:bg-white/90"
              onClick={() => {
                const st = { ...s, exported: { resolution: res, fps } };
                setS(st);
                check(st);
              }}
            >
              <Download /> {t("Hamisha video")}
            </Button>
            {s.exported && (
              <p className="text-emerald-300">
                ✓ {s.exported.resolution} · {s.exported.fps} fps · {s.aspect} · {total.toFixed(1)}s
              </p>
            )}
          </div>
        </div>
      </div>
    </LabShell>
  );
}
