import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { FinalCta, PageHero, SectionHeading } from "@/components/site/primitives";
import { GalleryGrid } from "@/components/site/visuals";
import { completedEvents, portfolioEvents } from "@/data/portfolio";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/our-events/$slug")({
  loader: ({ params }) => {
    if (!portfolioEvents.some(({ slug }) => slug === params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const event = portfolioEvents.find(({ slug }) => slug === loaderData?.slug);
    return event
      ? pageHead(
          event.name,
          event.overview,
          `/our-events/${event.slug}`,
          event.photos[0].image.src,
          completedEvents.includes(event),
        )
      : {};
  },
  component: EventDetail,
});

function EventDetail() {
  const { slug } = Route.useLoaderData();
  const event = portfolioEvents.find((item) => item.slug === slug)!;
  const related = portfolioEvents.filter((item) => item.slug !== slug).slice(0, 3);
  return (
    <>
      <PageHero
        title={event.name}
        description={event.overview}
        image={event.photos[0].image}
        parent={{ title: "Our Events", path: "/our-events" }}
        label={completedEvents.includes(event) ? event.category : "Design concept"}
      />
      <section className="section">
        <div className="wrap service-intro">
          <div>
            <h2>The event concept</h2>
            <p>{event.concept}</p>
            {event.location && <p>{event.location}</p>}
            {event.date && (
              <p>
                <time dateTime={event.date}>{event.date}</time>
              </p>
            )}
          </div>
          <div>
            <h3>Decoration highlights</h3>
            <ul className="category-list">
              {event.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <SectionHeading title="Event gallery" />
          <GalleryGrid photos={event.photos} key={slug} />
          {related.length > 0 && (
            <div className="related-events">
              <h2>Related events</h2>
              {related.map((item) => (
                <Link
                  className="text-link"
                  key={item.slug}
                  to="/our-events/$slug"
                  params={{ slug: item.slug }}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <FinalCta subject={event.name} />
    </>
  );
}
