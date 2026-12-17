import { createFileRoute, redirect } from "@tanstack/react-router";

// The shop became Equipment Sourcing — keep old links working.
export const Route = createFileRoute("/shop")({
  beforeLoad: () => {
    throw redirect({ to: "/sourcing", replace: true });
  },
});
