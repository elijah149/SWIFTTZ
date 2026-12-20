import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gamepad2 } from "lucide-react";
import { photos } from "@/lib/photography";
import { PageHero } from "@/components/site/PageHero";
import { ProjectGrid } from "@/components/site/PublishedCards";
import { usePublishedProjects } from "@/lib/public-content";
import { tStatic, useI18n } from "@/lib/i18n";
import { ShowcaseCard } from "@/components/projects/ShowcaseParts";
import { showcaseProjects } from "@/lib/showcase-projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: tStatic("Miradi — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "Chagua mradi wa uhandisi, ona vipengele vyote na agiza kifurushi kamili.",
        ),
      },
      { property: "og:title", content: tStatic("Miradi — SwiftTech Tz") },
      {
        property: "og:description",
        content: tStatic("Chagua mradi wa uhandisi na upate vipengele vyote."),
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useI18n();
  const { rows, loading } = usePublishedProjects();

  return (
    <>
      <PageHero
        photo={photos.circuitBoard}
        fade
        eyebrow={t("Jenga mradi wako — pata vipengele")}
        title={t("Chagua mradi. Pata kila kipengele.")}
      >
        {t(
          "Chagua mradi wa uhandisi, ona kila kipengele kinachohitajika na agiza kifurushi kamili.",
        )}
      </PageHero>
      <section className="mx-auto max-w-7xl space-y-10 px-4 py-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t("Miradi yetu mikuu")}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            {t("Miradi tunayoijenga na wanafunzi.")}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {showcaseProjects.map((p) => (
              <ShowcaseCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
        {rows.length > 0 && (
          <div>
            <h2 className="mb-6 font-display text-2xl font-bold">{t("Miradi mingine")}</h2>
            <ProjectGrid rows={rows} />
          </div>
        )}
        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-72 animate-pulse rounded-xl border border-border bg-secondary/60"
              />
            ))}
          </div>
        )}
        <Link
          to="/simulations/$simId"
          params={{ simId: "rover-obstacle-avoider" }}
          className="card-lift group grid items-center gap-5 rounded-3xl bg-ink p-6 text-ink-foreground md:grid-cols-[auto_1fr_auto] md:p-8"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Gamepad2 className="h-7 w-7" aria-hidden />
          </span>
          <span>
            <span className="block font-display text-xl font-bold">
              {t("Jaribu mradi kwenye simulation kwanza")}
            </span>
            <span className="mt-1 block opacity-80">
              {t(
                "Endesha gari la roboti linalokwepa vizuizi mtandaoni, kisha pakua code ya Arduino na ujenge la kweli.",
              )}
            </span>
          </span>
          <span className="inline-flex items-center gap-2 font-semibold text-primary">
            {t("Fungua Maabara")}
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </Link>
      </section>
    </>
  );
}
