import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { PageHero, WhatsApp } from "@/components/site/primitives";
import { eventTypes, floralEventType, siteConfig } from "@/data/site-config";
import { imagery } from "@/data/imagery";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { event?: string | undefined } => {
    const event = search["event"];
    if (event === "Varmala and Bouquets") return { event: floralEventType };
    return typeof event === "string" && eventTypes.includes(event) ? { event } : {};
  },
  head: () =>
    pageHead(
      "Contact & Event Enquiries",
      "Plan your event with Shri Vighnaharta Events. Share your date, venue and styling ideas through WhatsApp or call us directly.",
      "/contact",
      imagery.florals.src,
    ),
  component: Contact,
});

function Contact() {
  const { event } = Route.useSearch();
  return (
    <>
      <PageHero
        title="Plan Your Event"
        label="Get in touch"
        description="Share what you have in mind and let’s talk about how to bring it together."
      />
      <section className="section">
        <div className="wrap contact-grid">
          <div className="contact-details">
            <h2>Tell us about your celebration.</h2>
            <p>
              Have an event date, a venue, or a few ideas? You can reach us directly by phone or
              WhatsApp.
            </p>
            <a className="contact-line" href={siteConfig.phoneHref} data-track="call_click">
              <Phone aria-hidden="true" /> {siteConfig.phoneDisplay}
            </a>
            {siteConfig.address && (
              <address className="contact-line">
                <MapPin aria-hidden="true" /> {siteConfig.address}
              </address>
            )}
            {siteConfig.email && (
              <a className="contact-line" href={`mailto:${siteConfig.email}`}>
                <Mail aria-hidden="true" /> {siteConfig.email}
              </a>
            )}
            <WhatsApp subject={event} />
            {siteConfig.socialLinks.map(({ label, href }) => (
              <a
                className="contact-line"
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            ))}
            {siteConfig.mapEmbedUrl && (
              <iframe
                className="contact-map"
                title="Location of Shri Vighnaharta Events"
                src={siteConfig.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            )}
          </div>
          <div className="form-panel">
            <h2>Event enquiry</h2>
            <p>We’ll prepare your message for you to send in WhatsApp.</p>
            <EnquiryForm key={event || "general"} eventType={event} />
          </div>
        </div>
      </section>
    </>
  );
}
