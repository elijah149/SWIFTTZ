import { createFileRoute } from "@tanstack/react-router";
import { photos } from "@/lib/photography";
import { PhotoGallery } from "@/components/site/SiteImage";
import { ComingSoon, PageHero } from "@/components/site/PageHero";
import { CategoryGrid } from "@/components/site/CategoryGrid";
import { categories } from "@/lib/catalog";
import { tStatic, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/components")({
  head: () => ({
    meta: [
      { title: tStatic("Vipengele — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "Kutoka resistors hadi Raspberry Pi: vipengele vya elektroniki, bodi, sensor na zana za prototyping.",
        ),
      },
      { property: "og:title", content: tStatic("Vipengele — SwiftTech Tz") },
      {
        property: "og:description",
        content: tStatic("Vipengele vya elektroniki, bodi, sensor na zana za prototyping."),
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useI18n();
  return (
    <>
      <PageHero
        photo={photos.componentsKit}
        eyebrow={t("Duka la vipengele")}
        title={t("Vipengele kwa kila mzunguko.")}
      >
        {t(
          "Kutoka resistors hadi Raspberry Pi: vipengele vya elektroniki, bodi, sensor na zana za prototyping.",
        )}
      </PageHero>
      <section className="mx-auto max-w-7xl space-y-10 px-4 py-14">
        <ComingSoon
          title={t("Vipengele vinaongezwa")}
          text={t(
            "Kila bidhaa itakuwa na vipimo kamili vya kiufundi, datasheet na bei za wanafunzi.",
          )}
        />
        <CategoryGrid list={categories.filter((c) => c.division === "components")} />
        <PhotoGallery
          items={[
            { photo: photos.arduino, title: "Arduino Uno", contain: true },
            { photo: photos.esp32, title: "Bodi ya ESP32", contain: true },
            { photo: photos.ultrasonic, title: "Sensor ya ultrasonic", contain: true },
            { photo: photos.breadboard, title: "Breadboards", contain: true },
            {
              photo: photos.breadboardCircuit,
              title: "Mizunguko kwenye breadboard",
              contain: true,
            },
            { photo: photos.resistors, title: "Resistors", contain: true },
            { photo: photos.capacitors, title: "Capacitors", contain: true },
            { photo: photos.potentiometer, title: "Potentiometers", contain: true },
            { photo: photos.lcd, title: "Moduli za LCD", contain: true },
            { photo: photos.jumperWires, title: "Jumper wires", contain: true },
            { photo: photos.motors, title: "Motors za DC", contain: true },
            { photo: photos.multimeter, title: "Digital multimeters", contain: true },
            { photo: photos.solderingIron, title: "Vyuma vya soldering", contain: true },
            { photo: photos.solderingStation, title: "Vituo vya soldering", contain: true },
          ]}
        />
      </section>
    </>
  );
}
