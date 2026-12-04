import { Link } from "@tanstack/react-router";
import { Flower2 } from "lucide-react";
import { services, siteConfig, type Service } from "@/data/site-config";
import {
  carDesigns,
  floralCategories,
  floralDesigns,
  galleryPhotos,
  serviceImages,
} from "@/data/imagery";
import { FinalCta, JsonLd, PageHero, Photo, SectionHeading, WhatsApp } from "./primitives";
import { EnquiryForm } from "./enquiry-form";
import { GalleryGrid, VenueComparison } from "./visuals";

const serviceThemes: Record<Service["imageKey"], { title: string; items: [string, string][] }> = {
  wedding: {
    title: "Find your wedding style",
    items: [
      [
        "Traditional ceremony",
        "A mandap designed around family traditions, floral palettes and the ceremony layout.",
      ],
      [
        "Haldi and mehendi",
        "Colourful backdrops, a dedicated seating area and a welcoming space for photographs.",
      ],
      [
        "Engagement and reception",
        "A stage, entrance and lighting plan suited to the venue and the evening.",
      ],
    ],
  },
  corporate: {
    title: "Stage and branding solutions",
    items: [
      [
        "Set the stage",
        "Discuss screen placement, sightlines and lighting for presentations and ceremonies.",
      ],
      [
        "Bring the identity into the room",
        "Plan where the event branding belongs, from the stage to the welcome area.",
      ],
      [
        "Design the guest flow",
        "Work through reception, seating and transitions with your running order in mind.",
      ],
    ],
  },
  decoration: {
    title: "Build a look for your venue",
    items: [
      ["Choose a focal point", "Create a stage, backdrop or entrance that draws the eye."],
      [
        "Layer flowers and light",
        "Consider the mood you want, along with the venue’s existing light and colours.",
      ],
      ["Make space for guests", "Plan seating, movement and photo areas around the main setup."],
    ],
  },
  family: {
    title: "Make the theme personal",
    items: [
      [
        "Milestone birthdays",
        "Choose a palette and backdrop around the person you’re celebrating.",
      ],
      [
        "Baby showers and naming ceremonies",
        "Discuss soft florals, fabric and seating suited to the gathering.",
      ],
      [
        "Anniversaries and family occasions",
        "Bring shared memories into the space with a thoughtful display and styling.",
      ],
    ],
  },
  car: {
    title: "Choose a style for your car",
    items: [
      [
        "Fresh floral styling",
        "Consider a central bonnet arrangement with flowers that match the ceremony palette.",
      ],
      [
        "Ribbon and flower accents",
        "Choose a lighter composition with coordinated ribbon and smaller floral details.",
      ],
      [
        "Custom wedding-car styling",
        "Share the car model and colours to discuss placement, proportion and finish.",
      ],
    ],
  },
  florals: {
    title: "Choose your flowers",
    items: [
      ["Varmala", "Discuss ceremony colours, garland length and flowers that suit the look."],
      [
        "Floral jewellery",
        "Discuss flower earrings, bracelets and hair accessories to coordinate with your outfit.",
      ],
      ["Bouquets", "Choose a hand-tied arrangement for gifting, photographs or the ceremony."],
    ],
  },
};

const galleryCategory: Record<Service["imageKey"], string> = {
  wedding: "Weddings",
  corporate: "Corporate Events",
  decoration: "Decorations",
  family: "Family Events",
  car: "Car Decorations",
  florals: "Varmala",
};

export function ServicesOverview() {
  return (
    <>
      <PageHero
        title="Our Services"
        label="Event design & decoration"
        description="Discover a setting for every kind of celebration, from a floral mandap to a contemporary conference stage."
      />
      <section className="section">
        <div className="wrap service-list">
          {services.map((service) => (
            <article className="service-block" key={service.slug}>
              <div className="editorial-photo">
                <Photo image={serviceImages[service.imageKey]} sizes="(min-width: 850px) 50vw, 100vw" />
              </div>
              <div>
                <h2>{service.title}</h2>
                <p>{service.introduction}</p>
                <div className="button-row">
                  <Link
                    to="/services/$slug"
                    params={{ slug: service.slug }}
                    className="button button-primary"
                  >
                    Explore Service
                  </Link>
                  <WhatsApp subject={service.title} className="button button-outline">
                    Enquire Now
                  </WhatsApp>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}

export function ServiceDetail({ service }: { service: Service }) {
  const { eventType } = service;
  const key = service.imageKey;
  const theme = serviceThemes[key];
  const photos = galleryPhotos.filter((photo) =>
    photo.categories.some((category) => category === galleryCategory[key]),
  );
  const compare = key === "wedding" || key === "decoration";

  return (
    <>
      <PageHero
        title={service.title}
        description={service.summary}
        image={serviceImages[key]}
        parent={{ title: "Services", path: "/services" }}
      />
      <section className="section">
        <div className="wrap service-intro">
          <div>
            <p className="eyebrow">The details</p>
            <h2>{theme.title}</h2>
            <p>{service.introduction}</p>
            <div className="button-row">
              <Link to="/contact" search={{ event: eventType }} className="button button-primary">
                Plan Your Event
              </Link>
              <WhatsApp subject={service.title} />
            </div>
          </div>
          <div>
            <h3>What we can discuss</h3>
            <ul className="category-list">
              {service.categories.map((category) => (
                <li key={category}>{category}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section section-rose">
        <div className="wrap theme-grid">
          {theme.items.map(([title, copy]) => (
            <article key={title}>
              <Flower2 aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
              {key === "car" && (
                <WhatsApp className="text-link" subject={title}>
                  Enquire about this style
                </WhatsApp>
              )}
            </article>
          ))}
        </div>
      </section>
      {compare && (
        <section className="section section-dark">
          <div className="wrap">
            <SectionHeading title="See the room transform" />
            <VenueComparison />
          </div>
        </section>
      )}
      <section className="section section-white">
        <div className="wrap">
          <SectionHeading
            kicker={key === "florals" ? "Floral catalogue" : "Design concepts"}
            title={
              key === "florals" ? "Varmala, jewellery & bouquet designs" : "Ideas for your event"
            }
          >
            Explore inspiration and share the details you’d like to bring into your own celebration.
          </SectionHeading>
          {key === "florals" ? (
            <GalleryGrid photos={floralDesigns} filters={floralCategories} catalogue />
          ) : key === "car" ? (
            <GalleryGrid photos={carDesigns} catalogue />
          ) : (
            <GalleryGrid photos={photos} />
          )}
        </div>
      </section>
      {key === "wedding" && (
        <section className="section">
          <div className="wrap wedding-enquiry">
            <SectionHeading kicker="Wedding consultation" title="Tell us about your wedding" />
            <EnquiryForm eventType={eventType} />
          </div>
        </section>
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          provider: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.origin || undefined,
          },
        }}
      />
      <FinalCta subject={service.title} eventType={eventType} />
    </>
  );
}
