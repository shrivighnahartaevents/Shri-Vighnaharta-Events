import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { realEventPhotos } from "@/data/real-event-photos";
import { siteConfig } from "@/data/site-config";
import { pageHead } from "@/lib/seo";
import { Process } from "@/components/site/home";
import { FinalCta, Photo, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Meet Shri Vighnaharta Events and explore our approach to thoughtful event design and decoration.",
      "/about",
      realEventPhotos.traditionalStage.image.src,
    ),
  component: About,
});

function About() {
  return (
    <>
      <section className="section about-intro" aria-labelledby="about-title">
        <div className="wrap">
          <h1 id="about-title">
            About <span>{siteConfig.name}</span>
          </h1>
          <div className="about-intro-layout">
            <div className="about-intro-copy">
              <div>
                <p className="eyebrow">Our approach</p>
                <h2>
                  It begins with <em>your story.</em>
                </h2>
              </div>
              <div className="about-intro-description">
                <p>
                  {siteConfig.name} designs and styles spaces for weddings, family occasions and
                  corporate gatherings. The conversation starts with what matters to you, from the
                  traditions you want to honour to the atmosphere you want your guests to feel.
                </p>
                <p>
                  We bring those ideas together through flowers, lighting, backdrops and layout,
                  with room for details like coordinated varmala, floral jewellery and bouquets.
                </p>
              </div>
              <Link to="/services" className="button button-outline">
                Explore Our Services <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="about-intro-photo">
              <Photo
                image={realEventPhotos.traditionalStage.image}
                sizes="(min-width: 850px) 48vw, 100vw"
                eager
              />
            </div>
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
