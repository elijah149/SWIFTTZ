import { createFileRoute, redirect } from "@tanstack/react-router";

// Components now live in Equipment Sourcing — keep old links working.
export const Route = createFileRoute("/components")({
  beforeLoad: () => {
    throw redirect({ to: "/sourcing", replace: true });
  },
});
