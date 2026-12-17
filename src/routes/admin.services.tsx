import { createFileRoute } from "@tanstack/react-router";
import { ServicesManager } from "@/components/admin/ServicesManager";
import { tStatic } from "@/lib/i18n";

export const Route = createFileRoute("/admin/services")({
  head: () => ({
    meta: [
      { title: tStatic("Huduma — Admin — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ServicesManager,
});
