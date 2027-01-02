import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { InstallBanner } from "@/components/site/InstallApp";
import { registerServiceWorker } from "@/lib/pwa";
import { BackToTop, RouteProgress, SkipLink } from "@/components/site/SiteChrome";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/auth";
import { ReminderSetup } from "@/components/site/ReminderSetup";
import { DailyWelcome } from "@/components/site/DailyWelcome";
import { I18nProvider, tStatic, useI18n } from "@/lib/i18n";

function NotFoundComponent() {
  const { t } = useI18n();
  const links = [
    { to: "/sourcing", label: "Upatikanaji wa Vifaa" },
    { to: "/academy", label: "Academy" },
    { to: "/services", label: "Huduma Zetu" },
    { to: "/contact", label: "Mawasiliano" },
  ] as const;
  return (
    <div className="bg-hero relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-20 text-ink-foreground">
      <div className="circuit-grid absolute inset-0 opacity-30" aria-hidden />
      <div
        className="animate-glow absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl"
        aria-hidden
      />
      <div className="relative max-w-lg text-center">
        <p className="animate-fade-up font-display text-8xl font-bold tracking-tight text-primary md:text-9xl">
          404
        </p>
        <h1
          className="animate-fade-up mt-4 font-display text-2xl font-semibold md:text-3xl"
          style={{ animationDelay: "90ms" }}
        >
          {t("Ukurasa haukupatikana")}
        </h1>
        <p className="animate-fade-up mt-2 opacity-80" style={{ animationDelay: "180ms" }}>
          {t("Ukurasa unaoutafuta haupo au umehamishwa.")}
        </p>
        <div
          className="animate-fade-up mt-8 flex flex-wrap justify-center gap-3"
          style={{ animationDelay: "270ms" }}
        >
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
          >
            {t("Rudi mwanzo")}
          </Link>
        </div>
        <div
          className="animate-fade-up mt-8 flex flex-wrap justify-center gap-2 text-sm"
          style={{ animationDelay: "360ms" }}
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full border border-ink-foreground/20 px-3 py-1 opacity-80 hover:border-primary hover:text-primary hover:opacity-100"
            >
              {t(l.label)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const { t } = useI18n();
  console.error(error);
  const router = useRouter();
  const errorText = error instanceof Error ? error.message : error ? String(error) : "";
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {t("Ukurasa huu haukupakia")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("Kuna tatizo. Jaribu ku-refresh au rudi mwanzo.")}
        </p>
        {errorText ? (
          <details className="mt-4 rounded-md border border-border bg-muted/40 p-3 text-left text-xs text-muted-foreground">
            <summary className="cursor-pointer font-medium text-foreground">
              {t("Maelezo ya hitilafu")}
            </summary>
            <code className="mt-2 block break-words">{errorText}</code>
          </details>
        ) : null}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("Jaribu tena")}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t("Rudi mwanzo")}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      // The site has its own SW/EN switch. Browser auto-translate rewrites the page
      // behind React's back and crashes it ("Try again" page), so turn it off.
      { name: "google", content: "notranslate" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#0b1f22" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "SwiftTech" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "application-name", content: "SwiftTech Tz" },
      { title: tStatic("SwiftTech Tz — Ubunifu Bila Mipaka") },
      {
        name: "description",
        content: tStatic(
          "Vifaa vya elektroniki, networking, project kits na mafunzo ya uhandisi kwa wanafunzi na wahandisi Tanzania.",
        ),
      },
      { name: "author", content: "SwiftTech Tz" },
      { property: "og:title", content: tStatic("SwiftTech Tz — Ubunifu Bila Mipaka") },
      {
        property: "og:description",
        content: tStatic(
          "Vifaa vya elektroniki, networking, project kits na mafunzo ya uhandisi kwa wanafunzi na wahandisi Tanzania.",
        ),
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Outfit:wght@500;600;700&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SwiftTech Tz",
  slogan: "Ubunifu Bila Mipaka",
  email: "swifttechtz@gmail.com",
  telephone: "+255676100171",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dar es Salaam",
    addressCountry: "TZ",
  },
  areaServed: "TZ",
};

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="sw" translate="no">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          // Static, trusted JSON describing the business for search engines.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_LD) }}
        />
      </head>
      <body>
        <I18nProvider>{children}</I18nProvider>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useEffect(() => {
    registerServiceWorker();
  }, []);
  // The admin panel brings its own sidebar chrome.
  const isAdmin = useRouterState({
    // The Circuit Lab studio is a full-screen tool, so it hides the site chrome too.
    select: (state) =>
      state.location.pathname.startsWith("/admin") ||
      state.location.pathname.startsWith("/circuit-lab/studio"),
  });

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <div className="flex min-h-screen flex-col font-sans">
          <RouteProgress />
          {isAdmin ? null : <SkipLink />}
          {isAdmin ? null : <SiteHeader />}
          <main id="main" className="flex-1">
            <Outlet />
          </main>
          {isAdmin ? null : <SiteFooter />}
          {isAdmin ? null : <WhatsAppFab />}
          {isAdmin ? null : <BackToTop />}
          {isAdmin ? null : <InstallBanner />}
        </div>
        <Toaster />
        <DailyWelcome />
        <ReminderSetup />
      </AuthProvider>
    </QueryClientProvider>
  );
}
