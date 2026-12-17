import { createFileRoute } from "@tanstack/react-router";
import { CoursesManager } from "@/components/admin/CoursesManager";
import { tStatic } from "@/lib/i18n";

export const Route = createFileRoute("/admin/courses")({
  head: () => ({
    meta: [
      { title: tStatic("Academy — Admin — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: CoursesManager,
});
