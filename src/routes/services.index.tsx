import { createFileRoute } from "@tanstack/react-router";
import { ServicesOverview } from "@/components/site/services";
import { imagery } from "@/data/imagery";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead(
      "Event Services",
      "Explore wedding, corporate and family events, venue and car styling, plus varmala, floral jewellery and bouquets.",
      "/services",
      imagery.decoration.src,
    ),
  component: ServicesOverview,
});
