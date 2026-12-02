import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/primitives";
import { AnalyticsPreferences } from "@/components/site/analytics";
import { siteConfig } from "@/data/site-config";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "How event enquiry information and website preferences are handled.",
      "/privacy-policy",
    ),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <div className="section">
        <div className="wrap legal-copy">
          <p>
            The website uses the details you enter to prepare a WhatsApp message on your device.
            Shri Vighnaharta Events receives those details when you send the message in WhatsApp.
            WhatsApp handles the message under its own privacy policy.
          </p>
          <h2>Event enquiries</h2>
          <p>
            Details you share may be used to respond to your questions, understand your requirements
            and discuss an event quotation. For questions about your information, call{" "}
            <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>.
          </p>
          <h2>Website storage</h2>
          <p>
            Browsers may store public pages and images for offline viewing. The website does not
            save the contact form in offline storage. If optional analytics are enabled, they use
            your website preference and receive interaction events without form entries.
          </p>
          <AnalyticsPreferences />
        </div>
      </div>
    </>
  );
}
