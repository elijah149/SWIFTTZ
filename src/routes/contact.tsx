import { Link, createFileRoute } from "@tanstack/react-router";
import { photos } from "@/lib/photography";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Inbox,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Phone,
  Rocket,
  Send,
} from "lucide-react";
import { ChatPhone } from "@/components/site/ChatPhone";
import { Reveal, delayStyle } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { supabase } from "@/integrations/supabase/client";
import { tStatic, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: tStatic("Mawasiliano — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "Piga simu, tuma WhatsApp au barua pepe kwa SwiftTech Tz kuhusu vipengele, miradi, kozi au huduma za uhandisi.",
        ),
      },
    ],
  }),
  component: Page,
});

const PHONE_DISPLAY = "+255 676 100 171";
const PHONE_TEL = "+255676100171";
const WHATSAPP_URL = "https://wa.me/255676100171";
const EMAIL = "swifttechtz@gmail.com";

const channels = [
  {
    icon: Phone,
    label: "Piga simu",
    value: PHONE_DISPLAY,
    href: `tel:${PHONE_TEL}`,
    hint: "Ongea na timu yetu moja kwa moja",
    colors: ["#16a34a", "#0f5b4a"] as [string, string],
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: PHONE_DISPLAY,
    href: WHATSAPP_URL,
    hint: "Tuma ujumbe, picha au orodha ya vifaa",
    colors: ["#22c55e", "#15803d"] as [string, string],
  },
  {
    icon: Mail,
    label: "Tuma barua pepe",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    hint: "Kwa nukuu za bei na maombi rasmi",
    colors: ["#0ea5e9", "#1d4ed8"] as [string, string],
  },
  {
    icon: MapPin,
    label: "Mahali tulipo",
    value: "Dar es Salaam, Tanzania",
    href: "",
    hint: "Tunahudumia wateja Tanzania nzima",
    colors: ["#f59e0b", "#c2410c"] as [string, string],
  },
];

const steps = [
  {
    icon: Inbox,
    title: "Tunapokea ombi lako",
    text: "Ujumbe wako unafika kwa timu moja inayoshughulikia vifaa, kozi na huduma.",
  },
  {
    icon: MessagesSquare,
    title: "Tunakujibu na maelezo",
    text: "Tunakuuliza maswali muhimu na kukupa ushauri, upatikanaji au bei.",
  },
  {
    icon: ClipboardCheck,
    title: "Tunakubaliana mpango",
    text: "Tunaweka wazi kinachohitajika, gharama na muda kabla ya kuanza.",
  },
  {
    icon: Rocket,
    title: "Tunaanza kazi",
    text: "Tunaleta vifaa, kuanza mafunzo au kutekeleza huduma uliyoomba.",
  },
];

const faqs = [
  {
    q: "Ninawezaje kuomba vifaa ambavyo havipo kwenye orodha?",
    a: "Tumia ukurasa wa Upatikanaji wa Vifaa au tutumie orodha yako kwa WhatsApp. Tunakutafutia vipengele, modules na vifaa vya kupima.",
  },
  {
    q: "Ninajiandikishaje kwenye kozi za Academy?",
    a: "Fungua akaunti, chagua kozi kwenye Academy kisha bonyeza Jiandikishe Sasa. Kozi zinazokuja hivi karibuni zina kitufe cha Nijulishe Ikifunguliwa.",
  },
  {
    q: "Mnasaidia miradi ya mwisho ya wanafunzi?",
    a: "Ndiyo. Tunatoa ushauri, usanifu wa saketi, simulation na msaada wa kutengeneza prototype kupitia huduma ya Uendelezaji wa Miradi ya Uhandisi.",
  },
  {
    q: "Ninapataje bei (quote) ya huduma?",
    a: "Fungua huduma unayoitaka kwenye ukurasa wa Huduma Zetu na ubonyeze Omba Bei (Quote), au eleza mahitaji yako kwenye fomu ya ukurasa huu.",
  },
];

const topics = [
  "Vipengele na vifaa",
  "Miradi",
  "Kozi za Academy",
  "Huduma za uhandisi",
  "Mengineyo",
];

function Page() {
  const { t } = useI18n();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [topic, setTopic] = useState(topics[0]!);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const schema = z.object({
      name: z.string().trim().min(1, t("Tafadhali weka jina lako")).max(100),
      email: z.string().trim().email(t("Tafadhali weka barua pepe sahihi")).max(255),
      message: z.string().trim().min(1, t("Tafadhali andika ujumbe")).max(1000),
    });
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(fd);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setSubmitting(true);
    const { error } = await supabase.from("contact_inquiries").insert({
      ...parsed.data,
      message: `[${topic}] ${parsed.data.message}`.slice(0, 1000),
    });
    setSubmitting(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setSuccess(true);
    toast.success(t("Ujumbe wako umetumwa. Asante!"));
  };

  const field =
    "w-full rounded-xl border border-input bg-background/60 transition-all duration-300 placeholder:text-muted-foreground/60 hover:border-primary/40 focus:border-primary focus:bg-card focus:outline-none focus:ring-4 focus:ring-primary/15";

  return (
    <>
      {/* Hero */}
      <section className="bg-hero relative overflow-hidden text-ink-foreground">
        <img
          src={photos.workshopTeam.src}
          alt=""
          aria-hidden
          className="animate-kenburns absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-ink via-ink/90 to-ink/60"
          aria-hidden
        />
        <div className="circuit-grid absolute inset-0 opacity-30" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="animate-fade-up text-sm font-semibold uppercase tracking-widest text-primary">
              {t("Mawasiliano")}
            </p>
            <h1
              className="animate-fade-up mt-3 max-w-xl font-display text-4xl font-bold md:text-5xl"
              style={delayStyle(90)}
            >
              {t("Tujenge kitu pamoja.")}
            </h1>
            <p className="animate-fade-up mt-4 max-w-xl text-lg opacity-90" style={delayStyle(180)}>
              {t(
                "Maswali kuhusu vipengele, miradi au huduma? Piga simu, tuma WhatsApp, tuma barua pepe au utumie fomu hapa chini.",
              )}
            </p>
            <div className="animate-fade-up mt-7 flex flex-wrap gap-3" style={delayStyle(270)}>
              <a
                href={WHATSAPP_URL}
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                {t("Tuma WhatsApp")}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 rounded-xl border border-ink-foreground/25 px-5 py-3 font-semibold transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-5 w-5" aria-hidden />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
          <ChatPhone />
        </div>
      </section>

      {/* Channels */}
      <section className="mx-auto max-w-7xl px-4 pt-14">
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {channels.map((c, i) => {
            const Icon = c.icon;
            const inner = (
              <>
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:animate-ping-slow group-hover:opacity-100"
                    style={{ background: c.colors[0] }}
                    aria-hidden
                  />
                  <span
                    className="relative flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${c.colors[0]}, ${c.colors[1]})`,
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                </span>
                <span className="block min-w-0 sm:mt-4">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {t(c.label)}
                  </span>
                  <span className="mt-1 block break-words font-display text-base font-semibold text-foreground sm:text-lg">
                    {c.value}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{t(c.hint)}</span>
                  {c.href && (
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary sm:mt-4">
                      {t("Wasiliana sasa")}
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden
                      />
                    </span>
                  )}
                </span>
              </>
            );
            const cls =
              "card-lift group relative flex h-full items-start gap-4 rounded-3xl border border-border bg-card p-5 shadow-card sm:flex-col sm:gap-0 sm:p-6";
            return (
              <Reveal as="li" key={c.label} delay={i * 90}>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                    className={cls}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* Form */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <Reveal className="lg:sticky lg:top-32">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t("Tuma ujumbe")}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold">
            {t("Wasiliana nasi moja kwa moja")}
          </h2>
          <p className="mt-3 max-w-md text-muted-foreground">
            {t(
              "Unapendelea kuzungumza na mtu? Tumia njia yoyote hapa chini — timu moja inayajibu zote.",
            )}
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Bei na upatikanaji wa vifaa",
              "Msaada wa miradi ya wanafunzi",
              "Usajili wa kozi na mafunzo",
              "Huduma za uhandisi kwa biashara",
            ].map((x, i) => (
              <li
                key={x}
                className="animate-fade-up flex items-center gap-3 text-sm"
                style={delayStyle(120 + i * 90)}
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                {t(x)}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="card-lift relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card md:p-8">
            <div
              className="animate-glow pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/15 blur-3xl"
              aria-hidden
            />
            <h2 className="relative font-display text-2xl font-semibold">{t("Tuma ujumbe")}</h2>
            <p className="relative mt-2 text-sm text-muted-foreground">
              {t("Tueleze unachohitaji na tutakujibu haraka.")}
            </p>
            {success ? (
              <div className="animate-fade-up relative mt-6 rounded-2xl border border-primary/30 bg-primary/5 p-6 text-center">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center">
                  <span
                    className="animate-ping-slow absolute inset-0 rounded-full bg-primary/40"
                    aria-hidden
                  />
                  <CheckCircle2 className="relative h-14 w-14 text-primary" aria-hidden />
                </span>
                <p className="mt-4 font-display text-lg font-semibold">
                  {t("Ujumbe wako umefika.")}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("Asante kwa kuwasiliana nasi. Tutakujibu kwa barua pepe.")}
                </p>
                <Button variant="outline" className="mt-5" onClick={() => setSuccess(false)}>
                  {t("Tuma ujumbe mwingine")}
                </Button>
              </div>
            ) : (
              <form className="relative mt-6 space-y-5" noValidate onSubmit={onSubmit}>
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">
                    {t("Unahitaji msaada gani?")}
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((x) => (
                      <button
                        key={x}
                        type="button"
                        onClick={() => setTopic(x)}
                        aria-pressed={topic === x}
                        className={`rounded-full border px-3.5 py-1.5 text-sm transition-all duration-300 ${
                          topic === x
                            ? "scale-105 border-primary bg-primary text-primary-foreground shadow-md shadow-primary/30"
                            : "border-border bg-secondary text-secondary-foreground hover:border-primary/60"
                        }`}
                      >
                        {t(x)}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="grid gap-5 sm:grid-cols-2">
                  {(["name", "email"] as const).map((f) => (
                    <div key={f}>
                      <label htmlFor={f} className="mb-1.5 block text-sm font-medium">
                        {f === "name" ? t("Jina") : t("Barua pepe")}
                      </label>
                      <input
                        id={f}
                        name={f}
                        type={f === "email" ? "email" : "text"}
                        autoComplete={f}
                        className={`${field} h-12 px-4`}
                        aria-invalid={!!errors[f]}
                      />
                      {errors[f] && <p className="mt-1 text-sm text-destructive">{errors[f]}</p>}
                    </div>
                  ))}
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                    {t("Ujumbe")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className={`${field} p-4`}
                    aria-invalid={!!errors["message"]}
                  />
                  {errors["message"] && (
                    <p className="mt-1 text-sm text-destructive">{errors["message"]}</p>
                  )}
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="group h-12 w-full rounded-xl text-base shadow-lg shadow-primary/25"
                  disabled={submitting}
                >
                  {submitting ? t("Inatuma...") : t("Tuma ujumbe")}
                  {!submitting && (
                    <Send
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                      aria-hidden
                    />
                  )}
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </section>

      {/* What happens next */}
      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              {t("Jinsi tunavyofanya kazi")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold">
              {t("Nini kinafuata baada ya kuwasiliana nasi?")}
            </h2>
          </Reveal>
          <ol className="relative mt-10 grid gap-6 md:grid-cols-4">
            <span
              className="absolute left-0 right-0 top-7 hidden h-0.5 bg-linear-to-r from-primary/0 via-primary to-primary/0 md:block"
              aria-hidden
            />
            <span
              className="absolute bottom-7 left-7 top-7 w-0.5 bg-linear-to-b from-primary via-primary/60 to-primary/0 md:hidden"
              aria-hidden
            />
            {steps.map((st, i) => (
              <Reveal
                as="li"
                key={st.title}
                delay={i * 120}
                className="relative flex gap-4 md:block"
              >
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-[#0f5b4a] text-primary-foreground shadow-lg shadow-primary/30 ring-4 ring-secondary">
                  <st.icon className="h-6 w-6" aria-hidden />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-card text-xs font-bold text-primary ring-1 ring-border">
                    {i + 1}
                  </span>
                </span>
                <div className="pt-1 md:pt-0">
                  <h3 className="font-display text-lg font-semibold md:mt-4">{t(st.title)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(st.text)}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ + map */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t("Maswali ya mara kwa mara")}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold">{t("Majibu ya haraka")}</h2>
          <Accordion type="single" collapsible className="mt-6 space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`faq-${i}`}
                className="rounded-2xl border border-border bg-card px-5 transition-colors data-[state=open]:border-primary/60"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {t(f.q)}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{t(f.a)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
        <Reveal delay={120}>
          <div className="card-lift relative h-full min-h-[300px] overflow-hidden rounded-3xl sm:min-h-[380px] border border-border bg-card shadow-card">
            <iframe
              title={t("Ramani ya Dar es Salaam")}
              src="https://www.openstreetmap.org/export/embed.html?bbox=39.17%2C-6.88%2C39.33%2C-6.74&layer=mapnik&marker=-6.8135%2C39.2803"
              className="absolute inset-0 h-full w-full border-0 grayscale-[30%]"
              loading="lazy"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-card/95 p-4 shadow-lg ring-1 ring-border backdrop-blur">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <span
                  className="animate-ping-slow absolute inset-0 rounded-xl bg-primary/50"
                  aria-hidden
                />
                <MapPin className="relative h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-semibold">Dar es Salaam, Tanzania</p>
                <p className="text-sm text-muted-foreground">
                  {t("Tunahudumia wateja Tanzania nzima")}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20">
        <Reveal>
          <div className="bg-hero relative overflow-hidden rounded-3xl px-6 py-12 text-center text-ink-foreground md:px-12">
            <div className="circuit-grid absolute inset-0 opacity-30" aria-hidden />
            <div
              className="animate-glow absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl"
              aria-hidden
            />
            <div
              className="animate-glow absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
              aria-hidden
            />
            <div className="relative">
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                {t("Una wazo au mradi? Tuanze leo.")}
              </h2>
              <p className="mx-auto mt-3 max-w-xl opacity-85">
                {t("Angalia huduma zetu za uhandisi au anza kujifunza kwenye SwiftTech Academy.")}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
                >
                  {t("Angalia huduma")}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
                <Link
                  to="/academy"
                  className="inline-flex items-center gap-2 rounded-xl border border-ink-foreground/25 px-5 py-3 font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  {t("Tembelea Academy")}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
