import { createFileRoute, Link } from "@tanstack/react-router";
import { CircuitBoard, GraduationCap, Hammer, Users, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { PhotoCard } from "@/components/site/PhotoCards";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { photos } from "@/lib/photography";
import { tStatic, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: tStatic("Kuhusu — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "SwiftTech Tz ni kitovu cha vifaa vya elektroniki na teknolojia kwa wanafunzi wa DIT na wahandisi Tanzania.",
        ),
      },
      { property: "og:title", content: tStatic("Kuhusu — SwiftTech Tz") },
      {
        property: "og:description",
        content: tStatic(
          "Kitovu cha vifaa vya elektroniki na teknolojia kwa wanafunzi wa DIT na wahandisi Tanzania.",
        ),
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
        photo={photos.aboutSoldering}
        eyebrow={t("Kuhusu SwiftTech Tz")}
        title={t("Ubunifu Bila Mipaka.")}
      >
        {t(
          "Kitovu cha vifaa vya elektroniki na teknolojia kinachounganisha vipengele, kujifunza kwa vitendo na msaada wa uhandisi Dar es Salaam.",
        )}
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-2xl font-bold">{t("Sisi ni nani")}</h2>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            {t(
              "SwiftTech Tz inakusanya zana, ujuzi na mwongozo unaohitajika kugeuza wazo kuwa mradi unaofanya kazi. Tunahudumia wanafunzi wa DIT, wavumbuzi vijana na wahandisi Tanzania.",
            )}
          </p>
          <p>
            {t(
              "Lengo letu linaunganisha vipengele vya elektroniki na vifaa vya mtandao na msaada wa miradi na kujifunza kwa vitendo. Iwe unaanza mzunguko wako wa kwanza au unatengeneza mradi wa mwaka wa mwisho, tunataka hatua inayofuata iwe wazi na iwezekane.",
            )}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-14">
        <Reveal className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t("Kazi zetu")}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold">
            {t("Kutoka kwenye mchoro hadi kifaa kinachofanya kazi.")}
          </h2>
          <p className="mt-3 text-muted-foreground">
            {t(
              "Picha halisi kutoka karakana yetu: michoro ya saketi, PCB, roboti na vifaa vya IoT tulivyojenga.",
            )}
          </p>
        </Reveal>
        <ul className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              photo: photos.workshopTeam,
              span: "sm:col-span-2 sm:row-span-2",
              label: "Karakana yetu",
            },
            { photo: photos.robotCar, span: "", label: "Gari-roboti" },
            { photo: photos.iotPrototype, span: "sm:row-span-2", label: "Kifaa cha IoT" },
            { photo: photos.pcb3dRender, span: "", label: "PCB kwa 3D" },
            { photo: photos.proteusSchematic, span: "sm:col-span-2", label: "Mchoro wa saketi" },
            { photo: photos.studentsSoldering, span: "", label: "Soldering" },
            { photo: photos.pcbLayout, span: "sm:col-span-2 lg:col-span-1", label: "PCB layout" },
          ].map(({ photo, span, label }, i) => (
            <Reveal as="li" key={label} delay={(i % 4) * 80} className={span}>
              <PhotoCard photo={photo} className="h-full" eyebrow={t(label)} />
            </Reveal>
          ))}
        </ul>
      </section>
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t("Lengo letu")}
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold">
            {t("Kufanya uvumbuzi wa vitendo uwe rahisi kupatikana.")}
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {t(
              "Tunataka kuziba pengo kati ya nadharia ya darasani na uhandisi wa dunia halisi: kuelewa wazo, kuchagua vipengele sahihi, kujenga, kupima na kuboresha.",
            )}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="font-display text-2xl font-bold">{t("Kinachotuleta pamoja")}</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {[
            {
              icon: CircuitBoard,
              title: "Teknolojia",
              text: "Vipengele, bodi za maendeleo, sensor na zana za mtandao zinazounganisha mawazo na miradi ya vitendo.",
            },
            {
              icon: Hammer,
              title: "Uhandisi",
              text: "Usanifu wa mizunguko, prototyping, firmware na mwongozo wa miradi unaolenga kutatua matatizo halisi ya kiufundi.",
            },
            {
              icon: GraduationCap,
              title: "Ujuzi",
              text: "Mbinu ya vitendo katika elektroniki, embedded systems, IoT na networking: kujifunza kwa kujenga na kupima.",
            },
            {
              icon: Users,
              title: "Jumuiya",
              text: "Nafasi kwa wanafunzi wa DIT na wahandisi vijana kuchunguza mawazo, kuomba mwongozo na kushiriki kazi zao.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title} className="border-t border-border pt-6">
              <Icon className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-4 font-display text-xl font-semibold">{t(title)}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t(text)}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 py-10">
          <div>
            <h2 className="font-display text-2xl font-bold">{t("Una wazo akilini?")}</h2>
            <p className="mt-2 text-muted-foreground">
              {t("Tueleze unachotaka kujenga au kujifunza.")}
            </p>
          </div>
          <Button asChild>
            <Link to="/contact">
              {t("Zungumza na SwiftTech Tz")} <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
