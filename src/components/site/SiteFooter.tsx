import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { AccountSection } from "./AccountSection";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { InstallAppCard } from "@/components/site/InstallApp";
import { useI18n } from "@/lib/i18n";

type FooterLink = { to: string; label: string };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Vifaa na Miradi",
    links: [
      { to: "/sourcing", label: "Upatikanaji wa Vifaa" },
      { to: "/projects", label: "Miradi" },
    ],
  },
  {
    title: "Jifunze na Ungana",
    links: [
      { to: "/academy", label: "Academy" },
      { to: "/library", label: "Maktaba" },
      { to: "/simulations", label: "Maabara ya Simulation" },
      { to: "/student-hub", label: "Kituo cha Mwanafunzi" },
      { to: "/signup", label: "Jiunge na timu" },
    ],
  },
  {
    title: "Kampuni",
    links: [
      { to: "/services", label: "Huduma Zetu" },
      { to: "/news", label: "Habari na Matukio" },
      { to: "/about", label: "Kuhusu" },
      { to: "/contact", label: "Mawasiliano" },
    ],
  },
];

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="circuit-grid absolute inset-0 opacity-[0.07]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 pt-12">
        <InstallAppCard />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo inverted />
          <p className="mt-4 font-display text-lg text-primary">{t("Ubunifu Bila Mipaka.")}</p>
          <p className="mt-2 max-w-sm text-sm opacity-75">
            {t(
              "Vifaa vya elektroniki, networking, miradi na mafunzo kwa wahandisi wa Tanzania — na zaidi.",
            )}
          </p>
          <ul className="mt-6 space-y-2.5 text-sm">
            <li>
              <a
                href="tel:+255676100171"
                className="group inline-flex items-center gap-3 opacity-85 hover:text-primary hover:opacity-100"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 group-hover:ring-primary/50">
                  <Phone className="h-4 w-4" aria-hidden />
                </span>
                +255 676 100 171
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/255676100171"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 opacity-85 hover:text-primary hover:opacity-100"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 group-hover:ring-primary/50">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                </span>
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href="mailto:swifttechtz@gmail.com"
                className="group inline-flex items-center gap-3 opacity-85 hover:text-primary hover:opacity-100"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 group-hover:ring-primary/50">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                swifttechtz@gmail.com
              </a>
            </li>
            <li className="inline-flex items-center gap-3 opacity-85">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                <MapPin className="h-4 w-4" aria-hidden />
              </span>
              Dar es Salaam, Tanzania
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={t(col.title)}>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                {t(col.title)}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group inline-flex items-center gap-1 opacity-75 transition-all hover:translate-x-0.5 hover:text-primary hover:opacity-100"
                    >
                      {t(l.label)}
                      <ArrowUpRight
                        className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="relative border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs sm:flex-row">
          <p className="opacity-60">
            © {new Date().getFullYear()} SwiftTech Tz. {t("Haki zote zimehifadhiwa.")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="opacity-70 hover:text-primary hover:opacity-100">
              {t("Sera ya Faragha")}
            </Link>
            <Link to="/terms" className="opacity-70 hover:text-primary hover:opacity-100">
              {t("Masharti ya Matumizi")}
            </Link>
            <span className="flex items-center gap-2">
              <AccountSection inverted />
              <LanguageSwitcher inverted />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
