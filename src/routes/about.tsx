import { createFileRoute } from "@tanstack/react-router";
import { imagery } from "@/data/imagery";
import { pageHead } from "@/lib/seo";
import { Process } from "@/components/site/home";
import { FinalCta, PageHero, Photo, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Meet Shri Vighnaharta Events and explore our approach to thoughtful event design and decoration.",
      "/about",
      imagery.wedding.src,
    ),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        title="About Us"
        label="Our story"
        description="Thoughtfully designed. Beautifully celebrated."
        image={imagery.wedding}
      />
      <section className="section">
        <div className="wrap welcome-grid">
          <div className="editorial-photo">
            <Photo image={imagery.decoration} sizes="(min-width: 850px) 45vw, 100vw" />
          </div>
          <div className="welcome-copy">
            <p className="eyebrow">Our approach</p>
            <h2>
              It begins with <em>your story.</em>
            </h2>
            <p>
              Shri Vighnaharta Events designs and styles spaces for weddings, family occasions and
              corporate gatherings. The conversation starts with what matters to you, from the
              traditions you want to honour to the atmosphere you want your guests to feel.
            </p>
            <p>
              We bring those ideas together through flowers, lighting, backdrops and layout, with
              room for the details that make the day yours.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <SectionHeading title="What guides our designs" />
          <div className="theme-grid two">
            <article>
              <h3>Our aim</h3>
              <p>
                Design thoughtful spaces that feel welcoming and reflect the people gathered in
                them.
              </p>
            </article>
            <article>
              <h3>Our vision</h3>
              <p>
                Keep the warmth of Indian celebrations at the centre while making space for fresh
                ideas, palettes and perspectives.
              </p>
            </article>
          </div>
        </div>
      </section>
      <Process />
      <FinalCta />
    </>
  );
}
