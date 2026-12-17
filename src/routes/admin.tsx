import { createFileRoute } from "@tanstack/react-router";
import { RoleGate } from "@/components/auth/RoleGate";
import { AdminLayout } from "@/components/admin/AdminShell";
import { tStatic } from "@/lib/i18n";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: tStatic("Dashibodi ya Admin — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic("Dashibodi ya usimamizi wa SwiftTech Tz: watumiaji, maudhui na jamii."),
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminRoute,
});

function AdminRoute() {
  return (
    <RoleGate allow={["admin"]}>
      <AdminLayout />
    </RoleGate>
  );
}
