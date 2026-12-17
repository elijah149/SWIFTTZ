import { useEffect, useState } from "react";
import { CheckCheck, Mail, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { delayStyle } from "./Reveal";

type Line = { from: "client" | "us"; text: string };

const script: Line[] = [
  { from: "client", text: "Habari! Mna ESP32 na sensor ya joto?" },
  { from: "us", text: "Ndiyo, zipo! Unahitaji ngapi?" },
  { from: "client", text: "Mbili, pamoja na breadboard." },
  { from: "us", text: "Sawa. Tumekutumia bei sasa hivi. Karibu SwiftTech Tz!" },
];

/**
 * A phone playing a short live chat: messages arrive one by one with a
 * typing indicator, signal waves pulse behind it and channel badges float.
 * The conversation restarts after a pause. Reduced motion shows the full chat.
 */
export function ChatPhone() {
  const { t } = useI18n();
  // step 0..script.length*2 : even = typing before message i, odd = message shown
  const [step, setStep] = useState(script.length * 2);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStep(0);
    let s = 0;
    const id = window.setInterval(() => {
      s = s >= script.length * 2 + 2 ? 0 : s + 1;
      setStep(s);
    }, 1300);
    return () => window.clearInterval(id);
  }, []);

  const shown = Math.min(script.length, Math.floor((step + 1) / 2));
  const typing = step < script.length * 2 && step % 2 === 0 ? script[step / 2] : undefined;

  const badges = [
    {
      icon: Phone,
      label: "Piga simu",
      cls: "left-0 top-20",
      bg: "from-emerald-500 to-emerald-700",
      d: "0s",
    },
    {
      icon: Mail,
      label: "Barua pepe",
      cls: "right-2 top-44",
      bg: "from-sky-500 to-blue-700",
      d: "1.4s",
    },
    {
      icon: MapPin,
      label: "Dar es Salaam",
      cls: "left-0 bottom-20",
      bg: "from-amber-500 to-orange-700",
      d: "2.6s",
    },
  ];

  return (
    <div
      className="animate-fade-up relative mx-auto hidden h-[470px] w-full max-w-[500px] md:block"
      style={delayStyle(150)}
    >
      {/* signal waves */}
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="chat-wave absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/50"
          style={{ animationDelay: `${i * 1.1}s` }}
          aria-hidden
        />
      ))}
      <div
        className="animate-glow absolute inset-10 rounded-full bg-primary/25 blur-3xl"
        aria-hidden
      />

      {/* phone */}
      <div className="phone-tilt relative z-10 mx-auto flex h-full w-[260px] flex-col overflow-hidden rounded-[2.4rem] border-[6px] border-[#0b1f22] bg-[#0c1a1d] shadow-2xl ring-1 ring-white/10">
        <div className="mx-auto mt-2 h-5 w-24 rounded-full bg-black/70" aria-hidden />
        <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
            ST
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0c1a1d] bg-green-400" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">SwiftTech Tz</p>
            <p className="text-[11px] text-green-400">
              {typing?.from === "us" ? t("anaandika...") : t("Tupo hewani")}
            </p>
          </div>
        </div>
        <ul
          className="flex flex-1 flex-col justify-end gap-2 p-3"
          aria-label={t("Mfano wa mazungumzo")}
        >
          {script.slice(0, shown).map((m, i) => (
            <li
              key={`${i}-${m.text}`}
              className={`chat-pop max-w-[85%] rounded-2xl px-3 py-2 text-[12.5px] leading-snug shadow ${
                m.from === "us"
                  ? "self-start rounded-bl-sm bg-white/10 text-white"
                  : "self-end rounded-br-sm bg-primary text-primary-foreground"
              }`}
            >
              {t(m.text)}
              <span className="mt-0.5 flex items-center justify-end gap-1 text-[10px] opacity-70">
                {`10:${String(12 + i * 2).padStart(2, "0")}`}
                {m.from === "client" && <CheckCheck className="h-3 w-3" aria-hidden />}
              </span>
            </li>
          ))}
          {typing && (
            <li
              className={`chat-pop flex gap-1 rounded-2xl px-3 py-3 ${
                typing.from === "us" ? "self-start bg-white/10" : "self-end bg-primary/70"
              }`}
              aria-hidden
            >
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="chat-dot h-1.5 w-1.5 rounded-full bg-white"
                  style={{ animationDelay: `${d * 0.15}s` }}
                />
              ))}
            </li>
          )}
        </ul>
        <div className="m-3 mt-0 flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-[11px] text-white/40">
          {t("Andika ujumbe...")}
        </div>
      </div>

      {/* floating channel badges */}
      {badges.map((b) => (
        <div
          key={b.label}
          className={`animate-float absolute z-20 flex items-center gap-2 rounded-2xl bg-linear-to-br ${b.bg} px-3 py-2 text-xs font-semibold text-white shadow-xl ring-1 ring-white/20 ${b.cls}`}
          style={{ animationDelay: b.d }}
        >
          <b.icon className="h-4 w-4" aria-hidden />
          {t(b.label)}
        </div>
      ))}
    </div>
  );
}
