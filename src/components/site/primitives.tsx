import { Link } from "@tanstack/react-router";
import { ChevronRight, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/data/site-config";
import { imagery, type GalleryPhoto } from "@/data/imagery";
import { whatsappLink } from "@/lib/enquiry";
import { Flourish } from "./brand";

export function WhatsApp({
  subject,
  children = "Chat on WhatsApp",
  className = "button button-outline",
}: {
  subject?: string | undefined;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={whatsappLink(subject)}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp_click"
    >
      <MessageCircle size={17} aria-hidden="true" />
      {children}
    </a>
  );
}

export function Photo({
  image,
  className,
  eager = false,
  sizes,
}: {
  image: GalleryPhoto["image"];
  className?: string;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <img
      className={className}
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      alt={image.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Breadcrumbs({ trail }: { trail: { title: string; path?: string }[] }) {
  const crumbs = [{ title: "Home", path: "/" }, ...trail];
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {crumbs.map(({ title, path }, index) => (
          <li key={title}>
            {index > 0 && <ChevronRight size={12} aria-hidden="true" />}
            {path && index < crumbs.length - 1 ? (
              <Link to={path}>{title}</Link>
            ) : (
              <span aria-current="page">{title}</span>
            )}
          </li>
        ))}
      </ol>
      {siteConfig.origin && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map(({ title, path }, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: title,
              item: path ? new URL(path, siteConfig.origin).href : undefined,
            })),
          }}
        />
      )}
    </nav>
  );
}

export function PageHero({
  title,
  description,
  image,
  parent,
  label,
}: {
  title: string;
  description?: string;
  image?: GalleryPhoto["image"];
  parent?: { title: string; path: string };
  label?: string;
}) {
  return (
    <section className={image ? "page-hero page-hero-image" : "page-hero"}>
      {image && <Photo image={image} eager sizes="100vw" />}
      <div className="wrap page-hero-content">
        <Breadcrumbs trail={[...(parent ? [parent] : []), { title }]} />
        {label && <p className="eyebrow">{label}</p>}
        <h1>{title}</h1>
        {description && <p className="hero-description">{description}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      {kicker && <p className="eyebrow">{kicker}</p>}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function FinalCta({
  subject,
  eventType,
}: {
  subject?: string;
  eventType?: string | undefined;
}) {
  return (
    <section className="final-cta">
      <Photo image={imagery.decoration} />
      <div className="wrap final-content">
        <Flourish />
        <h2>
          Let’s make your celebration <em>extraordinary.</em>
        </h2>
        <div className="button-row">
          <Link to="/contact" search={{ event: eventType }} className="button button-gold">
            Plan Your Event
          </Link>
          <WhatsApp subject={subject} className="button button-light" />
        </div>
      </div>
    </section>
  );
}
