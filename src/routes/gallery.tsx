import { createFileRoute, Link } from "@tanstack/react-router";
import { FinalCta, PageHero } from "@/components/site/primitives";
import { GalleryGrid } from "@/components/site/visuals";
import { galleryCategories } from "@/data/imagery";
import { completedEvents } from "@/data/portfolio";
import { realEventPhotos } from "@/data/real-event-photos";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "Event Design Gallery",
      "Browse event photos and design ideas for weddings, family celebrations, corporate events, venue styling and florals.",
      "/gallery",
      realEventPhotos.traditionalStage.image.src,
    ),
  component: Gallery,
});

function Gallery() {
  return (
    <>
      <PageHero
        title="Event Design Gallery"
        label="Design inspiration"
        description="See wedding mandaps, Haldi backdrops, draped entrances and floral details from our event setups, alongside styling ideas."
      />
      <section className="section section-white">
        <div className="wrap">
          <h2 className="sr-only">Event photos and design ideas</h2>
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
