import { createFileRoute } from "@tanstack/react-router";
import type { ContentConfig } from "@/components/admin/ContentManager";
import { ContentManager } from "@/components/admin/ContentManager";
import { BUCKETS } from "@/lib/db";
import { tStatic } from "@/lib/i18n";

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
    "Simamia bidhaa za duka: bei, hisa, picha na uchapishaji. Bidhaa zilizochapishwa zinaonekana kwenye ukurasa wa Duka.",
  singular: "bidhaa",
  fields: [
    { key: "category", label: "Kategoria", type: "text", placeholder: "Sensor na Moduli" },
    { key: "price", label: "Bei (TZS)", type: "number", step: "0.01" },
    { key: "stock", label: "Hisa", type: "number" },
  ],
};

function AdminProductsPage() {
  return <ContentManager config={CONFIG} />;
}
