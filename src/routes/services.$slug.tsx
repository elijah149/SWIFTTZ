import { ORDERS_EVENT } from "@/lib/orders";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  Send,
  Wrench,
} from "lucide-react";
import { Cover, StatusPill } from "@/components/academy/Cover";
import { Reveal, delayStyle } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import {
  SERVICE_AVAILABILITY,
  coverIsPoster,
  coverPosition,
  iconFor,
  serviceColors,
  serviceCover,
  serviceText,
} from "@/lib/academy";
import { db, type ServiceRow } from "@/lib/db";
import { tStatic, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

export const Route = createFileRoute("/services/$slug")({
  head: () => ({ meta: [{ title: tStatic("Huduma — SwiftTech Tz") }] }),
  component: ServicePage,
});

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-hidden focus:ring-2 focus:ring-ring";

function ServicePage() {
  const { slug } = Route.useParams();
  const { t, language } = useI18n();
  const [service, setService] = useState<ServiceRow | null>(null);
  const [others, setOthers] = useState<ServiceRow[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");

  useEffect(() => {
    let active = true;
    setState("loading");
    void db
      .from("services")
      .select("*")
      .eq("status", "published")
      .order("sort_order")
      .then(({ data }) => {
        if (!active) return;
        const rows = (data ?? []) as ServiceRow[];
        const found = rows.find((r) => r.slug === slug) ?? null;
        setService(found);
        setOthers(rows);
        setState(found ? "ready" : "missing");
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (state === "loading") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="h-80 animate-pulse rounded-3xl bg-secondary/60" />
      </div>
    );
  }
  if (!service) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <Wrench className="mx-auto h-12 w-12 text-muted-foreground" aria-hidden />
        <h1 className="mt-4 font-display text-2xl font-bold">{t("Huduma haikupatikana")}</h1>
        <Button asChild className="mt-6">
          <Link to="/services">
            <ArrowLeft /> {t("Rudi kwenye huduma")}
          </Link>
        </Button>
      </div>
    );
  }

  const index = Math.max(
    0,
    others.findIndex((r) => r.id === service.id),
  );
  if (typeof document !== "undefined")
    document.title = `${serviceText(service, language).title} — SwiftTech Tz`;
  const status = SERVICE_AVAILABILITY[service.availability] ?? SERVICE_AVAILABILITY.available;
  const Icon = iconFor(service.icon);
  const text = serviceText(service, language);
  const offerings = text.offerings;
  const more = others.filter((r) => r.id !== service.id).slice(0, 4);

  return (
    <>
      <section className="bg-hero relative overflow-hidden text-ink-foreground">
        <div className="circuit-grid absolute inset-0 opacity-[0.12]" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:py-16 lg:grid-cols-2">
          <div>
            <nav className="animate-fade-up flex items-center gap-1 text-sm opacity-75">
              <Link to="/services" className="hover:underline">
                {t("Huduma")}
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </nav>
            <div className="animate-fade-up mt-5" style={delayStyle(60)}>
              <StatusPill
                label={t(status.label)}
                className={cn(status.className, "bg-white/90")}
                dot={status.dot}
              />
            </div>
            <h1
              className="animate-fade-up mt-4 font-display text-4xl font-bold leading-tight md:text-5xl"
              style={delayStyle(120)}
            >
              {text.title}
            </h1>
            {text.summary && (
              <p className="animate-fade-up mt-4 text-lg opacity-85" style={delayStyle(180)}>
                {text.summary}
              </p>
            )}
            <div className="animate-fade-up mt-8 flex flex-wrap gap-3" style={delayStyle(240)}>
              <Button asChild size="lg" className="shadow-lg shadow-primary/25">
                <a href="#request">
                  <Send /> {t("Omba Huduma")}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
              >
                <a href="#request" onClick={() => window.dispatchEvent(new Event("st-quote"))}>
                  <FileText /> {t("Omba Bei")}
                </a>
              </Button>
            </div>
          </div>
          <div className="animate-fade-up animate-float" style={delayStyle(200)}>
            <Cover
              src={serviceCover(service)}
              position={coverPosition(service)}
              poster={coverIsPoster(service)}
              alt={text.title}
              icon={Icon}
              colors={serviceColors(index)}
              className="aspect-[4/3] shadow-2xl ring-1 ring-white/10"
              rounded="rounded-3xl"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_440px]">
        <div className="min-w-0 space-y-12">
          {text.description && (
            <Reveal>
              <h2 className="font-display text-2xl font-bold">{t("Kuhusu huduma hii")}</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
                {text.description}
              </p>
            </Reveal>
          )}
          {offerings.length > 0 && (
            <Reveal>
              <h2 className="font-display text-2xl font-bold">{t("Tunachotoa")}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {offerings.map((item, i) => (
                  <Reveal
                    as="li"
                    key={item}
                    delay={(i % 2) * 70}
                    className="card-lift flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                    <span className="text-sm font-medium">{item}</span>
                  </Reveal>
                ))}
              </ul>
            </Reveal>
          )}
          {more.length > 0 && (
            <Reveal>
              <h2 className="font-display text-2xl font-bold">{t("Huduma nyingine")}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {more.map((r) => {
                  const RIcon = iconFor(r.icon);
                  return (
                    <li key={r.id}>
                      <Link
                        to="/services/$slug"
                        params={{ slug: r.slug }}
                        className="card-lift group flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/50"
                      >
                        <RIcon className="h-5 w-5 text-primary" aria-hidden />
                        <span className="flex-1 text-sm font-semibold">
                          {serviceText(r, language).title}
                        </span>
                        <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          )}
        </div>
        <RequestForm service={service} />
      </div>
    </>
  );
}

function RequestForm({ service }: { service: ServiceRow }) {
  const { t, language } = useI18n();
  const serviceTitle = serviceText(service, language).title;
  const { user } = useAuth();
  const [type, setType] = useState<"service" | "quote">("service");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const toQuote = () => setType("quote");
    if (typeof window !== "undefined" && window.location.hash.includes("quote")) toQuote();
    window.addEventListener("st-quote", toQuote);
    return () => window.removeEventListener("st-quote", toQuote);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const schema = z.object({
      name: z.string().trim().min(2, t("Weka jina lako")).max(120),
      email: z.string().trim().email(t("Tafadhali weka barua pepe sahihi")).max(200),
      phone: z.string().trim().max(30),
      organization: z.string().trim().max(160),
      budget: z.string().trim().max(80),
      timeline: z.string().trim().max(80),
      message: z.string().trim().min(10, t("Eleza mahitaji yako kwa angalau herufi 10")).max(4000),
    });
    const form = e.currentTarget;
    const parsed = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setSending(true);
    const v = parsed.data;
    const { error } = await db.from("service_requests").insert({
      service_id: service.id,
      service_title: service.title,
      request_type: type,
      name: v.name,
      email: v.email,
      phone: v.phone || null,
      organization: v.organization || null,
      budget: v.budget || null,
      timeline: v.timeline || null,
      message: v.message,
      user_id: user?.id ?? null,
    });
    setSending(false);
    if (error) {
      toast.error(t("Ombi halikutumwa. Jaribu tena."));
      return;
    }
    form.reset();
    setSent(true);
    window.dispatchEvent(new Event(ORDERS_EVENT));
    toast.success(t("Ombi limetumwa! Tutawasiliana nawe hivi karibuni."));
  }

  return (
    <aside id="request" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
      <Reveal className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
        <div className="grid grid-cols-2 border-b border-border p-1.5">
          {(
            [
              ["service", "Omba Huduma", "Request a Service"],
              ["quote", "Omba Bei", "Get a Quote"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setType(key);
                setSent(false);
              }}
              className={cn(
                "rounded-2xl px-3 py-2.5 text-sm font-semibold transition-all",
                type === key ? "bg-primary text-primary-foreground shadow" : "hover:bg-secondary",
              )}
            >
              {t(label)}
            </button>
          ))}
        </div>

        {sent ? (
          <div className="p-8 text-center">
            <CheckCircle2 className="animate-fade-up mx-auto h-14 w-14 text-primary" aria-hidden />
            <h3 className="mt-4 font-display text-xl font-bold">
              {t("Asante! Ombi lako limepokelewa.")}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("Timu yetu itakupigia simu au kukutumia barua pepe ndani ya siku 1–2 za kazi.")}
            </p>
            <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
              {t("Tuma ombi jingine")}
            </Button>
          </div>
        ) : (
          <form className="space-y-4 p-5" noValidate onSubmit={(e) => void onSubmit(e)}>
            <p className="text-sm text-muted-foreground">
              {type === "quote"
                ? t("Tueleze mradi wako na tutakutumia makadirio ya gharama na muda.")
                : t("Tueleze unachohitaji na timu yetu itawasiliana nawe.")}
            </p>
            <FormField label={t("Huduma uliyochagua")}>
              <input value={serviceTitle} readOnly className={cn(inputClass, "bg-secondary/50")} />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label={t("Jina kamili")} error={errors["name"]}>
                <input
                  name="name"
                  autoComplete="name"
                  defaultValue={String(user?.user_metadata?.["full_name"] ?? "")}
                  className={inputClass}
                />
              </FormField>
              <FormField label={t("Namba ya simu")} error={errors["phone"]}>
                <input name="phone" type="tel" autoComplete="tel" className={inputClass} />
              </FormField>
            </div>
            <FormField label={t("Barua pepe")} error={errors["email"]}>
              <input
                name="email"
                type="email"
                autoComplete="email"
                defaultValue={user?.email ?? ""}
                className={inputClass}
              />
            </FormField>
            <FormField label={t("Kampuni / Taasisi (si lazima)")}>
              <input name="organization" className={inputClass} />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              {type === "quote" ? (
                <FormField label={t("Bajeti (si lazima)")}>
                  <input
                    name="budget"
                    placeholder={t("Mfano TZS 200,000")}
                    className={inputClass}
                  />
                </FormField>
              ) : (
                <input type="hidden" name="budget" value="" />
              )}
              <FormField label={t("Unahitaji lini?")}>
                <NiceSelect name="timeline" defaultValue="" className={inputClass}>
                  <option value="">{t("Chagua...")}</option>
                  <option value="Haraka (wiki hii)">{t("Haraka (wiki hii)")}</option>
                  <option value="Wiki 2–4">{t("Wiki 2–4")}</option>
                  <option value="Mwezi 1–3">{t("Mwezi 1–3")}</option>
                  <option value="Bado napanga">{t("Bado napanga")}</option>
                </NiceSelect>
              </FormField>
            </div>
            <FormField label={t("Maelezo ya mahitaji yako")} error={errors["message"]}>
              <textarea
                name="message"
                rows={5}
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-hidden focus:ring-2 focus:ring-ring"
              />
            </FormField>
            <Button type="submit" size="lg" className="w-full" disabled={sending}>
              <Send />{" "}
              {sending
                ? t("Inatuma...")
                : type === "quote"
                  ? t("Tuma ombi la bei")
                  : t("Tuma ombi")}
            </Button>
          </form>
        )}
      </Reveal>
    </aside>
  );
}

function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-destructive">{error}</span>}
    </label>
  );
}
