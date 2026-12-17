import { useState } from "react";
import { CheckCircle2, Mail, Send, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { db } from "@/lib/db";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";

/** Home-page email sign-up for news about new equipment, kits and courses. */
export function NewsletterSignup() {
  const { t, language } = useI18n();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const clean = email.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(clean)) {
      setState("error");
      setMessage(t("Tafadhali weka barua pepe sahihi"));
      return;
    }
    setState("busy");
    const { error } = await db.rpc("newsletter_subscribe", {
      p_email: clean,
      p_language: language,
      p_source: "home",
    });
    if (error) {
      setState("error");
      setMessage(t("Imeshindikana. Jaribu tena baadaye."));
      return;
    }
    setState("done");
    setEmail("");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <Reveal>
        <div className="bg-hero relative overflow-hidden rounded-3xl px-6 py-12 text-ink-foreground md:px-14 md:py-14">
          <div className="circuit-grid absolute inset-0 opacity-25" aria-hidden />
          <div
            className="animate-glow absolute -right-16 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl"
            aria-hidden
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_minmax(0,460px)]">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary ring-1 ring-primary/40">
                <Mail className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
                {t("Uwe wa kwanza kujua.")}
              </h2>
              <p className="mt-3 max-w-xl opacity-85">
                {t(
                  "Bidhaa mpya, kits na kozi — moja kwa moja kwenye barua pepe yako zinapozinduliwa.",
                )}
              </p>
            </div>

            {state === "done" ? (
              <div className="animate-fade-up flex items-center gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-primary/40">
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                  <span
                    className="animate-ping-slow absolute inset-0 rounded-full bg-primary/40"
                    aria-hidden
                  />
                  <CheckCircle2 className="relative h-12 w-12 text-primary" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">{t("Umejiandikisha!")}</p>
                  <p className="text-sm opacity-80">
                    {t("Tutakutumia habari mpya zikitoka. Asante.")}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  {t("Barua pepe")}
                </label>
                <div className="flex flex-col gap-2 rounded-2xl bg-white/5 p-2 ring-1 ring-white/15 focus-within:ring-primary sm:flex-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (state === "error") setState("idle");
                    }}
                    placeholder={t("Barua pepe yako")}
                    className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-base text-ink-foreground placeholder:text-ink-foreground/50 focus:outline-none"
                    aria-invalid={state === "error"}
                  />
                  <button
                    type="submit"
                    disabled={state === "busy"}
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5 disabled:opacity-70"
                  >
                    {state === "busy" ? t("Inatuma...") : t("Jiandikishe")}
                    <Send
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </button>
                </div>
                {state === "error" && <p className="text-sm text-red-300">{message}</p>}
                <p className="flex items-center gap-2 text-xs opacity-70">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span>
                    {t("Hatutumi barua taka. Soma")}{" "}
                    <Link to="/privacy" className="underline hover:text-primary">
                      {t("Sera ya Faragha")}
                    </Link>
                    .
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
