import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import brideExchange from "@/assets/varmala-bride-exchange.webp";
import groomExchange from "@/assets/varmala-groom-exchange.webp";
import groomLowering from "@/assets/varmala-groom-lowering.webp";
import afterExchange from "@/assets/varmala-after-exchange.webp";
import { faq, services, siteConfig, type Service } from "@/data/site-config";
import { galleryCategories, imagery, serviceImages } from "@/data/imagery";
import { realEventPhotos } from "@/data/real-event-photos";
import { pinkLotusVarmalaPhoto } from "@/data/real-floral-photos";
import { faqSchema } from "@/lib/seo";
import { BannerAudio } from "./banner-audio";
import { bannerStepDuration, stepThroughBanner } from "./banner-scroll";
import { FinalCta, JsonLd, Photo, SectionHeading, WhatsApp } from "./primitives";
import { GalleryGrid, VenueComparison } from "./visuals";
import { ReviewsPanel } from "./reviews";

const ceremony = [
  { image: brideExchange, pose: "bride-exchange" },
  { image: groomExchange, pose: "groom-exchange" },
  { image: groomLowering, pose: "groom-lowering" },
  { image: afterExchange, pose: "after-exchange" },
];

const framesPerFoot = 4;
const scrollPerBeat = 150;
const entranceStart = 4;
const exchangeBeats = 6;
const forwardSteps = 3;

function atlasPosition(frame: number, columns: number) {
  return `${((frame % columns) / (columns - 1)) * 100}% ${Math.floor(frame / columns) * 50}%`;
}

// Heel positions measured against each transparent sprite tile.
const groomFootprints = [[46], [46], [43], [33], [65], [48], [51], [32], [67]];
const brideFootprints = [[47], [37], [39], [60], [26], [30], [30], [63], [20]];
const frontFootprints = [
  [36, 59],
  [35, 61],
  [35, 61],
  [38, 60],
  [41, 61],
  [40, 61],
  [40, 60],
  [40, 61],
  [41, 61],
  [38, 63],
  [38, 64],
];

const petalFlights = [
  [48, 43, 14, 0],
  [39, 32, 10, 85],
  [56, 48, 12, 135],
  [33, 36, 9, 195],
  [51, 41, 15, 255],
  [45, 46, 11, 300],
  [59, 37, 10, 345],
  [36, 29, 13, 415],
  [53, 45, 9, 455],
  [43, 39, 12, 515],
  [49, 50, 8, 570],
  [47, 34, 11, 620],
] as const;

function RosePetals() {
  return (
    <div className="opening-petals" aria-hidden="true">
      {[1, -1].map((direction) =>
        petalFlights.map(([reach, rise, size, delay], index) => (
          <span
            className={direction === 1 ? "rose-petal" : "rose-petal rose-petal-right"}
            key={`${direction}-${index}`}
            style={
              {
                "--petal-reach": `${direction * reach}vw`,
                "--petal-rise": `${-rise}svh`,
                "--petal-size": size,
                "--petal-delay": `${delay + (direction === -1 ? 75 : 0)}ms`,
                "--petal-duration": `${1560 + (index % 5) * 145}ms`,
                "--petal-origin": `${61 + (index % 4) * 2}%`,
                "--petal-spin": `${direction * (140 + (index % 6) * 42)}deg`,
              } as CSSProperties
            }
          />
        )),
      )}
    </div>
  );
}

function walkFrame(beat: number, start: number, count: number, offset = 0) {
  const distance = Math.max(0, Math.min(count, beat - start));
  const step = Math.floor(distance);
  const swing = distance - step;
  if (swing < 0.12) {
    if (step === 0) return 0;
    return ((step - 1 + offset) % 2) * framesPerFoot + framesPerFoot;
  }
  const pose = swing < 0.33 ? 1 : swing < 0.54 ? 2 : swing < 0.76 ? 3 : 4;
  return ((step + offset) % 2) * framesPerFoot + pose;
}

function Opening() {
  const story = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = story.current;
    if (!section) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let cleanup: (() => void) | undefined;
    let run = 0;
    const init = async () => {
      cleanup?.();
      const id = ++run;
      if (!motion.matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (id !== run) return;
      gsap.registerPlugin(ScrollTrigger);
      section.setAttribute("data-scroll-story", "");
      const phase = (value: number, from: number, to: number) =>
        gsap.utils.clamp(0, 1, (value - from) / (to - from));
      const groomFigure = section.querySelector<HTMLElement>(".ceremony-groom");
      const brideFigure = section.querySelector<HTMLElement>(".ceremony-bride");
      const frontFigure = section.querySelector<HTMLElement>(".ceremony-front");
      const setFootprints = (figure: HTMLElement | null, footprints: number[] | undefined) => {
        const [left = 50, right] = footprints ?? [];
        figure?.style.setProperty("--ground-a", `${left}%`);
        figure?.style.setProperty("--ground-b", `${right ?? left}%`);
        figure?.style.setProperty("--second-foot", right === undefined ? "0" : "1");
      };
      let stepCount = 5;
      let totalBeats = 0;
      let activePose = "";
      const measureWalk = () => {
        const width = section.clientWidth;
        const travel = width <= 650 ? width * 0.21 : Math.min(width * 0.155, 238);
        const figureHeight = groomFigure?.getBoundingClientRect().height || 400;
        stepCount = Math.max(3, Math.round(travel / (figureHeight * 0.16)));
        section.style.setProperty("--walk-distance", `${travel}px`);
        totalBeats = entranceStart + stepCount + exchangeBeats + forwardSteps + 4;
        section.style.setProperty("--story-travel", `${totalBeats * scrollPerBeat}px`);
      };
      measureWalk();
      const reveal = (progress: number) => {
        // A snapped scroll position can resolve fractionally below its intended beat.
        const beat = Math.min(totalBeats, progress * totalBeats + 0.00001);
        const venue = phase(beat, 0, entranceStart);
        const exchangeStart = entranceStart + stepCount;
        const entrance = phase(beat, entranceStart, exchangeStart);
        const exchangeBeat = Math.floor(beat - exchangeStart);
        const pose =
          beat < entranceStart
            ? ""
            : exchangeBeat <= 0
              ? "entrance"
              : (ceremony[exchangeBeat - 1]?.pose ?? "front");
        if (pose !== activePose) {
          section.dataset["ceremonyPose"] = pose;
          activePose = pose;
        }

        const forwardStart = exchangeStart + exchangeBeats;
        const forward = phase(beat, forwardStart, forwardStart + forwardSteps);
        const finaleBeat = beat - (forwardStart + forwardSteps);
        const forwardFrame = walkFrame(beat, forwardStart, forwardSteps);
        const frontFrame =
          finaleBeat >= 2 ? 10 : finaleBeat >= 1 ? 9 : finaleBeat >= 0.25 ? 0 : forwardFrame;
        section.toggleAttribute("data-petal-burst", frontFrame === 10);
        const groomFrame = walkFrame(beat, entranceStart, stepCount);
        const brideFrame = walkFrame(beat, entranceStart, stepCount, 1);
        setFootprints(groomFigure, groomFootprints[groomFrame]);
        setFootprints(brideFigure, brideFootprints[brideFrame]);
        setFootprints(frontFigure, frontFootprints[frontFrame]);
        section.style.setProperty("--reveal", String(0.14 + venue * 0.86));
        section.style.setProperty("--stage-spread", `${(1 - venue) * 38}%`);
        section.style.setProperty("--ambient", String(0.82 + venue * 0.18));
        section.style.setProperty("--zoom", String(1 + venue * 0.045));
        section.style.setProperty("--entrance", String(1 - entrance));
        section.style.setProperty("--groom-frame", atlasPosition(groomFrame, 3));
        section.style.setProperty("--bride-frame", atlasPosition(brideFrame, 3));
        section.style.setProperty("--front-frame", atlasPosition(frontFrame, 4));
        section.style.setProperty("--forward-scale", String(1 + forward * 0.16));
        section.style.setProperty("--forward-drop", `${forward * 8}%`);
        section.style.setProperty("--venue-veil", String(1 - venue * 0.28));
      };
      const playhead = { progress: 0 };
      let plannedWalk: { position: number; duration: number } | undefined;
      const seek = (progress: number) => {
        plannedWalk = undefined;
        gsap.killTweensOf(playhead);
        playhead.progress = progress;
        reveal(progress);
      };
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onRefreshInit: measureWalk,
        onRefresh: ({ progress }) => seek(progress),
        onUpdate: ({ progress, start, end }) => {
          const position = start + (end - start) * progress;
          const walk =
            plannedWalk && Math.abs(plannedWalk.position - position) <= 1.5
              ? plannedWalk
              : undefined;
          plannedWalk = undefined;
          if (!walk && Math.abs(playhead.progress - progress) * totalBeats > 1.25) {
            seek(progress);
            return;
          }
          gsap.to(playhead, {
            progress,
            duration: walk?.duration ?? bannerStepDuration,
            ease: walk ? "none" : "sine.inOut",
            overwrite: true,
            onUpdate: () => reveal(playhead.progress),
          });
        },
      });
      const releaseScroll = stepThroughBanner(
        section,
        () => trigger,
        scrollPerBeat,
        () => {
          const exchangeStart = entranceStart + stepCount;
          const forwardStart = exchangeStart + exchangeBeats;
          return [
            { start: entranceStart, end: exchangeStart },
            { start: forwardStart, end: forwardStart + forwardSteps },
          ];
        },
        (position, duration) => {
          plannedWalk = { position, duration };
        },
      );
      seek(trigger.progress);
      cleanup = () => {
        releaseScroll();
        gsap.killTweensOf(playhead);
        trigger.kill();
        section.removeAttribute("data-scroll-story");
        section.removeAttribute("data-ceremony-pose");
        section.removeAttribute("data-petal-burst");
        section.removeAttribute("style");
        [groomFigure, brideFigure, frontFigure].forEach((figure) =>
          figure?.removeAttribute("style"),
        );
      };
    };
    void init().catch(() => {});
    const refresh = () => {
      void init().catch(() => {});
    };
    motion.addEventListener("change", refresh);
    return () => {
      run++;
      cleanup?.();
      motion.removeEventListener("change", refresh);
    };
  }, []);

  return (
    <section
      className="intro-story"
      ref={story}
      aria-label="The couple exchange garlands, walk forward and raise their joined hands beneath a shower of rose petals"
    >
      <div className="opening">
        <div className="opening-images">
          <Photo image={imagery.empty} className="opening-empty" eager sizes="100vw" />
          <Photo image={imagery.transformed} className="opening-finished" eager sizes="100vw" />
          <div className="opening-ceremony" aria-hidden="true">
            <span className="ceremony-entrance ceremony-groom">
              <span />
            </span>
            <span className="ceremony-entrance ceremony-bride">
              <span />
            </span>
            <span className="ceremony-front">
              <span />
            </span>
            {ceremony.map(({ image, pose }) => (
              <img
                key={pose}
                src={image}
                alt=""
                className={`ceremony-${pose}`}
                decoding="async"
                fetchPriority="low"
              />
            ))}
          </div>
          <RosePetals />
        </div>
        <h1 className="sr-only">{siteConfig.name}</h1>
        <div className="opening-bottom wrap">
          <span className="hero-scroll">
            <ArrowDown size={15} aria-hidden="true" /> <span>Scroll</span>
          </span>
          <BannerAudio story={story} />
          <a href="#welcome" className="skip-intro">
            Skip intro
          </a>
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card">
      <Link
        to="/services/$slug"
        params={{ slug: service.slug }}
        className="service-photo"
        aria-label={`Explore ${service.title}`}
      >
        <Photo
          image={serviceImages[service.imageKey]}
          sizes="(min-width: 960px) 33vw, (min-width: 620px) 50vw, 100vw"
        />
      </Link>
      <div className="service-card-content">
        <h3>
          <Link to="/services/$slug" params={{ slug: service.slug }}>
            {service.title}
          </Link>
        </h3>
        <p>{service.summary}</p>
        <div className="button-row">
          <Link
            to="/services/$slug"
            params={{ slug: service.slug }}
            className="button button-primary"
          >
            Explore Service
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <WhatsApp subject={service.title}>Enquire Now</WhatsApp>
        </div>
      </div>
    </article>
  );
}

export const steps = [
  {
    title: "Understand your vision",
    copy: "Tell us about the occasion, venue and feeling you want to create.",
  },
  {
    title: "Design your celebration",
    copy: "Discuss the palette, flowers, lighting and layout for your space.",
  },
  {
    title: "Prepare every detail",
    copy: "Align on the setup and the practical details for the day.",
  },
  {
    title: "Bring it all together",
    copy: "See the space take shape and get ready to welcome your guests.",
  },
];

export function Process() {
  return (
    <section className="section section-rose">
      <div className="wrap process-layout">
        <SectionHeading kicker="The process" title="How we create your celebration" />
        <div className="process-photo">
          <Photo image={imagery.reception} sizes="(min-width: 850px) 36vw, 100vw" />
        </div>
        <ol className="process-timeline" role="list">
          {steps.map(({ title, copy }, index) => (
            <li key={title}>
              <span className="process-marker" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Occasions() {
  const occasionServices = services.filter(({ imageKey }) =>
    ["wedding", "corporate", "family"].includes(imageKey),
  );
  return (
    <section className="section">
      <div className="wrap">
        <SectionHeading title="Celebrations for every occasion">
          From a mandap filled with flowers to a stage designed around your brand.
        </SectionHeading>
        <div className="occasion-grid">
          {occasionServices.map((service) => (
            <Link
              to="/services/$slug"
              params={{ slug: service.slug }}
              key={service.slug}
              className="occasion"
            >
              <Photo
                image={serviceImages[service.imageKey]}
                sizes="(min-width: 850px) 33vw, 100vw"
              />
              <span>{service.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home({ reviewsEnabled }: { reviewsEnabled: boolean }) {
  const instagram = siteConfig.socialLinks.find(({ label }) => label.toLowerCase() === "instagram");
  return (
    <>
      <Opening />
      <section className="section welcome" id="welcome" tabIndex={-1}>
        <div className="wrap welcome-grid">
          <div className="welcome-pictures">
            <Photo
              image={realEventPhotos.whiteMandap.image}
              className="welcome-arch"
              sizes="(min-width: 850px) 45vw, 90vw"
            />
            <Photo
              image={pinkLotusVarmalaPhoto.image}
              className="welcome-floral"
              sizes="(min-width: 850px) 16vw, 35vw"
            />
          </div>
          <div className="welcome-copy">
            <p className="eyebrow">Creating beautiful celebrations</p>
            <h2>
              More Than Events.
              <br />
              <em>We Create Experiences.</em>
            </h2>
            <p>
              From the first flowers at your entrance to the light over your stage, we design the
              details that make a celebration feel like yours.
            </p>
            <p>
              Explore thoughtful event design for weddings, family occasions and corporate
              gatherings.
            </p>
            <Link className="button button-primary" to="/about">
              Explore Our Story
            </Link>
          </div>
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <SectionHeading kicker="What we do" title="Our signature services">
            Find the right setting for the people, traditions and moments you’re bringing together.
          </SectionHeading>
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard service={service} key={service.slug} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="wrap">
          <SectionHeading kicker="The transformation" title="From empty space to celebration">
            See how flowers, lighting and layout can change the feeling of a room.
          </SectionHeading>
          <VenueComparison />
        </div>
      </section>
      <Occasions />
      <section className="section section-white">
        <div className="wrap">
          <SectionHeading title="Our event gallery">
            Browse photos from our event setups and find ideas for your celebration.
          </SectionHeading>
          <GalleryGrid filters={galleryCategories} limit={3} />
          <div className="center">
            <Link to="/gallery" className="button button-primary">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>
      <Process />
      <section className="section">
        <div className="wrap why-grid">
          <div>
            <p className="eyebrow">Why choose us</p>
            <h2>
              Made for the way <em>you celebrate.</em>
            </h2>
            <p>
              Every celebration brings together different people, traditions and practical needs. We
              start with yours.
            </p>
          </div>
          <ul>
            {[
              "Personalised event concepts",
              "Creative decoration ideas",
              "Attention to detail",
              "Flexible styling requirements",
              "Clear communication",
              "Design shaped by your celebration",
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <ReviewsPanel enabled={reviewsEnabled} compact />
      {instagram && (
        <section className="section section-white">
          <div className="wrap">
            <SectionHeading title="Find us on Instagram" />
            {siteConfig.instagramPhotos.length > 0 && (
              <div className="occasion-grid instagram-grid">
                {siteConfig.instagramPhotos.map((image) => (
                  <Photo image={image} key={image.src} sizes="(min-width: 850px) 33vw, 100vw" />
                ))}
              </div>
            )}
            <div className="center">
              <a
                className="button button-outline"
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow Us on Instagram
              </a>
            </div>
          </div>
        </section>
      )}
      <section className="section section-white">
        <div className="wrap faq-wrap">
          <SectionHeading kicker="A few helpful details" title="Frequently asked questions" />
          {faq.map(([question, answer]) => (
            <details className="faq" key={question}>
              <summary>
                {question}
                <span aria-hidden="true">+</span>
              </summary>
              <div>
                <p>{answer}</p>
              </div>
            </details>
          ))}
          <JsonLd data={faqSchema} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
