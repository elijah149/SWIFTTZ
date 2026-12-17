import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";
import { PageHero } from "./PageHero";
import { Reveal } from "./Reveal";
import { useI18n } from "@/lib/i18n";

export type LegalSection = { id: string; title: string; body: string[] };

/** Shared layout for the privacy policy and terms of use. */
export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  const { t } = useI18n();
  return (
    <>
      <PageHero eyebrow={t(eyebrow)} title={t(title)}>
        {t(intro)}
      </PageHero>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav className="sticky top-32 space-y-1 text-sm" aria-label={t("Yaliyomo")}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {t("Yaliyomo")}
            </p>
            {sections.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="block rounded-lg px-3 py-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {i + 1}. {t(s.title)}
              </a>
            ))}
          </nav>
        </aside>
        <article className="max-w-3xl">
          <p className="mb-8 inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
            {t("Imesasishwa")}: {updated}
          </p>
          <div className="space-y-10">
            {sections.map((s, i) => (
              <Reveal key={s.id}>
                <section id={s.id} className="scroll-mt-32">
                  <h2 className="font-display text-xl font-semibold">
                    <span className="mr-2 text-primary">{i + 1}.</span>
                    {t(s.title)}
                  </h2>
                  <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
                    {s.body.map((p) => (
                      <p key={p}>{t(p)}</p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 rounded-3xl border border-border bg-card p-6 shadow-card">
            <p className="font-display text-lg font-semibold">
              {t("Una swali kuhusu ukurasa huu?")}
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <a
                href="mailto:swifttechtz@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 hover:border-primary"
              >
                <Mail className="h-4 w-4 text-primary" aria-hidden /> swifttechtz@gmail.com
              </a>
              <a
                href="https://wa.me/255676100171"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 hover:border-primary"
              >
                <MessageCircle className="h-4 w-4 text-primary" aria-hidden /> +255 676 100 171
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-xl bg-primary px-4 py-2 font-semibold text-primary-foreground"
              >
                {t("Wasiliana nasi")}
              </Link>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}
