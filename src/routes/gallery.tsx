import { createFileRoute, Link } from "@tanstack/react-router";
import { FinalCta, PageHero } from "@/components/site/primitives";
import { GalleryGrid } from "@/components/site/visuals";
import { galleryCategories, imagery } from "@/data/imagery";
import { completedEvents } from "@/data/portfolio";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "Event Design Gallery",
      "Browse event styling concepts for weddings, family and corporate events, venue and car decoration, and florals.",
      "/gallery",
      imagery.transformed.src,
    ),
  component: Gallery,
});

function Gallery() {
  return (
    <>
      <PageHero
        title="Event Design Gallery"
        label="Design inspiration"
        description="Browse wedding mandaps, stage styling, floral details and other concepts to inspire your celebration."
      />
      <section className="section section-white">
        <div className="wrap">
          <h2 className="sr-only">Event design concepts</h2>
          <GalleryGrid filters={galleryCategories} />
          {completedEvents.length > 0 && (
            <div className="center">
              <Link className="button button-outline" to="/our-events">
                Explore Completed Events
              </Link>
            </div>
          )}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
