import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/site/home";
import { imagery } from "@/data/imagery";
import { siteConfig } from "@/data/site-config";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Event Design & Decoration",
      "Event design for weddings, corporate gatherings and family celebrations, with custom venue decoration and florals.",
      "/",
      imagery.transformed.src,
    ),
  component: () => <Home reviewsEnabled={siteConfig.reviewsEnabled} />,
});
