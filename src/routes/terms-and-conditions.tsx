import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/primitives";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () =>
    pageHead(
      "Terms and Conditions",
      "Information about design concepts, event enquiries and quotations.",
      "/terms-and-conditions",
    ),
  component: Terms,
});

function Terms() {
  return (
    <>
      <PageHero title="Terms and Conditions" />
      <div className="section">
        <div className="wrap legal-copy">
          <h2>Design concepts</h2>
          <p>
            Design inspiration on this website illustrates styling ideas. Discuss your preferred
            design and venue details with the team to understand what can be arranged for your
            event.
          </p>
          <h2>Enquiries and quotations</h2>
          <p>
            The enquiry form prepares a message for WhatsApp. Sending that message starts a
            conversation about your event. Confirm availability, scope and any booking terms
            directly with the team.
          </p>
          <Link className="button button-primary" to="/contact">
            Contact Us
          </Link>
        </div>
      </div>
    </>
  );
}
