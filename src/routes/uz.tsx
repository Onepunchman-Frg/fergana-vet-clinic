import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/site/HomePage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/uz")({
  component: HomePage,
  head: () => pageHead("uz"),
});
