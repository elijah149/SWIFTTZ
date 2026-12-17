import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gamepad2 } from "lucide-react";
import { photos } from "@/lib/photography";
import { PhotoGallery } from "@/components/site/SiteImage";
import { ComingSoon, PageHero } from "@/components/site/PageHero";
import { ProjectGrid } from "@/components/site/PublishedCards";
import { usePublishedProjects } from "@/lib/public-content";
import { tStatic, useI18n } from "@/lib/i18n";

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
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-72 animate-pulse rounded-xl border border-border bg-secondary/60"
              />
            ))}
          </div>
        ) : rows.length > 0 ? (
          <ProjectGrid rows={rows} />
        ) : (
          <ComingSoon
            title={t("Maktaba ya miradi inakuja")}
            text={t(
              "Miradi ya Arduino, ESP32, IoT, telecom na networking yenye michoro ya mizunguko na orodha za vipengele kwa bonyeza moja.",
            )}
          />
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
        <PhotoGallery
          items={[
            { photo: photos.workbench, title: "Prototype ya gari la roboti" },
            { photo: photos.esp32, title: "Prototyping ya ESP32" },
            { photo: photos.arduino, title: "Bodi za microcontroller" },
            { photo: photos.motors, title: "Motors za robotics", contain: true },
            { photo: photos.breadboardCircuit, title: "Prototyping ya mzunguko", contain: true },
            { photo: photos.lcd, title: "Maonyesho ya mradi", contain: true },
          ]}
        />
      </section>
    </>
  );
}
