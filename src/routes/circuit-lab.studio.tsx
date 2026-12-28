import { createFileRoute } from "@tanstack/react-router";
import { CircuitStudio } from "@/components/circuit/Studio";
import { tStatic } from "@/lib/i18n";

export const Route = createFileRoute("/circuit-lab/studio")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { example?: string; new?: "blank" | "starter" } => ({
    ...(typeof search["example"] === "string" ? { example: search["example"] } : {}),
    ...(search["new"] === "blank" || search["new"] === "starter" ? { new: search["new"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: tStatic("Studio — SWIFT CIRCUIT LAB") },
      {
        name: "description",
        content: tStatic(
          "Chora saketi, iendeshe na uone voltage, current na waveform moja kwa moja kwenye kivinjari.",
        ),
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: StudioPage,
});

function StudioPage() {
  const search = Route.useSearch();
  return <CircuitStudio exampleId={search.example} newMode={search.new} />;
}
