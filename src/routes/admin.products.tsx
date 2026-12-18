import { createFileRoute } from "@tanstack/react-router";
import type { ContentConfig } from "@/components/admin/ContentManager";
import { ContentManager } from "@/components/admin/ContentManager";
import { BUCKETS } from "@/lib/db";
import { tStatic } from "@/lib/i18n";
import { categories } from "@/lib/catalog";

export const Route = createFileRoute("/admin/products")({
  head: () => ({
    meta: [
      { title: tStatic("Bidhaa — Admin — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminProductsPage,
});

const CONFIG: ContentConfig = {
  table: "products",
  bucket: BUCKETS.products,
  title: "Bidhaa / Duka",
  description:
    "Simamia bidhaa: kategoria, aina, bei, idadi iliyopo stock na picha. Bidhaa zilizochapishwa zinaonekana kwenye Equipment Sourcing pamoja na hali ya stock.",
  singular: "bidhaa",
  fields: [
    {
      key: "category",
      label: "Kategoria",
      type: "select",
      placeholder: "Chagua kategoria...",
      options: categories.map((c) => ({ value: c.slug, label: c.name })),
    },
    {
      key: "level",
      label: "Aina ya kifaa",
      type: "select",
      placeholder: "Chagua aina...",
      hint: "Inaonyesha bidhaa hii chini ya aina sahihi kwenye Equipment Sourcing.",
      options: (extras) =>
        (categories.find((c) => c.slug === extras["category"])?.items ?? []).map((item) => ({
          value: item,
          label: item,
        })),
    },
    { key: "price", label: "Bei (TZS)", type: "number", step: "0.01" },
    {
      key: "stock",
      label: "Idadi iliyopo stock",
      type: "number",
      hint: "Weka 0 kama imeisha. Ukiacha wazi, itaonyeshwa kama ipo.",
    },
  ],
};

function AdminProductsPage() {
  return <ContentManager config={CONFIG} />;
}
