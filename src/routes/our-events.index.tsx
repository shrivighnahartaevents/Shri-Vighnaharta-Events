import { createFileRoute, Link } from "@tanstack/react-router";
import { FinalCta, PageHero, Photo, SectionHeading } from "@/components/site/primitives";
import { completedEvents, portfolioEvents } from "@/data/portfolio";
import { imagery } from "@/data/imagery";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/our-events/")({
  head: () =>
    pageHead(
      "Our Events",
      "Explore the event portfolio and design ideas from Shri Vighnaharta Events.",
      "/our-events",
      imagery.transformed.src,
    ),
  component: Events,
});

function Events() {
  return (
    <>
      <PageHero
        title="Our Events"
        description="Explore the ideas behind our celebration and event designs."
      />
      <section className="section section-white">
        <div className="wrap">
          {portfolioEvents.length ? (
            <>
              <SectionHeading
                title={completedEvents.length ? "Completed events" : "Event design concepts"}
              >
                {!completedEvents.length && "Concept previews for development."}
              </SectionHeading>
              <div className="services-grid">
                {portfolioEvents.map((event) => (
                  <article key={event.slug} className="service-card">
                    <Link
                      to="/our-events/$slug"
                      params={{ slug: event.slug }}
                      className="service-photo"
                      aria-label={event.name}
                    >
                      <Photo image={event.photos[0].image} sizes="(min-width: 850px) 33vw, 100vw" />
                    </Link>
                    <div className="service-card-content">
                      <p className="eyebrow">{event.category}</p>
                      <h3>{event.name}</h3>
                      <p>{event.overview}</p>
                      <Link
                        className="text-link"
                        to="/our-events/$slug"
                        params={{ slug: event.slug }}
                      >
                        View Event
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <>
              <SectionHeading title="Explore ideas for your event">
                Find venue styling, floral arrangements and ideas for the occasion you’re planning
                in our design gallery.
              </SectionHeading>
              <div className="center">
                <Link className="button button-primary" to="/gallery">
                  Browse Design Gallery
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
