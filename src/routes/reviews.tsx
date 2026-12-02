import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/primitives";
import { ReviewsPanel } from "@/components/site/reviews";
import { pageHead } from "@/lib/seo";
import { siteConfig } from "@/data/site-config";

export const Route = createFileRoute("/reviews")({
  head: () =>
    pageHead(
      "Google Reviews",
      "Read Google reviews and find the business profile for Shri Vighnaharta Events when available.",
      "/reviews",
    ),
  component: Reviews,
});

function Reviews() {
  return (
    <>
      <PageHero
        title="Google Reviews"
        description="Find feedback shared by customers on Google Maps."
      />
      <ReviewsPanel enabled={siteConfig.reviewsEnabled} />
    </>
  );
}
