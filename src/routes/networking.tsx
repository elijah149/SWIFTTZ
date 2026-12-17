import { createFileRoute, redirect } from "@tanstack/react-router";

// The Networking page was removed — send old links to the networking service.
export const Route = createFileRoute("/networking")({
  beforeLoad: () => {
    throw redirect({
      to: "/services/$slug",
      params: { slug: "networking-wifi-solutions" },
      replace: true,
    });
  },
});
