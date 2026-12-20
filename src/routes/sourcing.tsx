import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ClipboardList,
  FileText,
  PackageCheck,
  School,
  Search,
  Send,
  Truck,
} from "lucide-react";
import { photos } from "@/lib/photography";
import { PageHero } from "@/components/site/PageHero";
import { CategoryGrid } from "@/components/site/CategoryGrid";
import { ContentGrid } from "@/components/site/PublishedCards";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";
import { categories, type Category } from "@/lib/catalog";
import { CategoryStockSheet, stockSummary } from "@/components/site/CategoryStock";
import { useCatalogItemImages } from "@/lib/catalog-images";
import { usePublishedContent } from "@/lib/public-content";
import { tStatic, useI18n } from "@/lib/i18n";

const SOURCING_SERVICE = "components-equipment-sourcing";

export const Route = createFileRoute("/sourcing")({
  head: () => ({
    meta: [
      { title: tStatic("Equipment Sourcing — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "Tunakutafutia vipengele vya elektroniki, moduli, zana na vifaa vya kiufundi kutoka kwa wasambazaji wanaoaminika.",
        ),
      },
      { property: "og:title", content: tStatic("Equipment Sourcing — SwiftTech Tz") },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useI18n();
  const { rows } = usePublishedContent("products");
  const [openCategory, setOpenCategory] = useState<Category | null>(null);
  const { uploads } = useCatalogItemImages();
  const summary = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, stockSummary(c, rows)])),
    [rows],
  );

  return (
    <>
      <PageHero
        photo={photos.componentsKit}
        eyebrow={t("Upatikanaji wa Vifaa")}
        title={t("Tunakutafutia vifaa unavyohitaji.")}
      >
        <p>
          {t(
            "Tuambie unachohitaji — vipengele, moduli, zana au vifaa vya maabara — tutakutafutia kutoka kwa wasambazaji wanaoaminika na kukupa bei na muda wa kufika kabla ya kuagiza.",
          )}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="lg" className="shadow-lg shadow-primary/25">
            <Link to="/services/$slug" params={{ slug: SOURCING_SERVICE }} hash="request">
              <Send /> {t("Omba vifaa")}
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
          >
            <Link to="/services/$slug" params={{ slug: SOURCING_SERVICE }} hash="request">
              <FileText /> {t("Omba Bei")}
            </Link>
          </Button>
        </div>
      </PageHero>

      {/* How sourcing works */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <Reveal>
          <h2 className="font-display text-3xl font-bold">{t("Inavyofanya kazi")}</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            {t("Hatua nne rahisi kutoka orodha yako hadi vifaa mkononi.")}
          </p>
        </Reveal>
        <ol className="mt-8 grid gap-5 md:grid-cols-4">
          {(
            [
              [ClipboardList, "Tuma orodha", "Andika vifaa unavyohitaji, idadi na matumizi yake."],
              [Search, "Tunatafuta", "Tunalinganisha wasambazaji kwa ubora, bei na upatikanaji."],
              [
                PackageCheck,
                "Bei na uthibitisho",
                "Unapokea bei kamili na muda wa kufika, kisha unathibitisha.",
              ],
              [Truck, "Kupokea vifaa", "Unachukua au tunakuletea vifaa vilivyokaguliwa."],
            ] as const
          ).map(([Icon, title, text], i) => (
            <Reveal
              as="li"
              key={title}
              delay={i * 90}
              className="card-lift rounded-2xl border border-border bg-card p-5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t("Hatua")} {i + 1}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold">{t(title)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t(text)}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* What we can source */}
      <section className="bg-secondary/40 py-14">
        <div className="mx-auto max-w-7xl space-y-8 px-4">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold">{t("Tunachoweza kukutafutia")}</h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {t("Kama hukioni kwenye orodha, tuulize — tunashughulikia pia oda maalum.")}
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/services/$slug" params={{ slug: SOURCING_SERVICE }} hash="request">
                {t("Omba kifaa maalum")} <ArrowRight />
              </Link>
            </Button>
          </Reveal>
          <CategoryGrid list={categories} onOpen={setOpenCategory} summary={summary} />
          <CategoryStockSheet
            category={openCategory}
            products={rows}
            uploads={uploads}
            onClose={() => setOpenCategory(null)}
          />
          {rows.length > 0 && (
            <div className="space-y-5 pt-6">
              <h3 id="in-stock" className="font-display text-2xl font-bold">
                {t("Vifaa vilivyopo sasa")}
              </h3>
              <ContentGrid rows={rows} table="products" />
            </div>
          )}
        </div>
      </section>

      {/* Bulk / institutions */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <Reveal className="flex flex-col items-start gap-5 rounded-3xl bg-hero p-8 text-ink-foreground md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <School className="h-10 w-10 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="font-display text-2xl font-bold">
                {t("Oda za shule, vyuo na maabara")}
              </h2>
              <p className="mt-1 max-w-2xl opacity-80">
                {t(
                  "Kits za STEM, vifaa vya maabara na oda kubwa (bulk) kwa taasisi — tuma orodha yako tukuandalie bei.",
                )}
              </p>
            </div>
          </div>
          <Button asChild size="lg">
            <Link to="/services/$slug" params={{ slug: SOURCING_SERVICE }} hash="request">
              {t("Tuma orodha")} <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
