import { MessageCircle } from "lucide-react";
import { useEffect, useId, useState, type FormEvent } from "react";
import { budgetOptions, eventTypes, siteConfig } from "@/data/site-config";
import {
  createWhatsAppEnquiryUrl,
  isFutureEventDate,
  isValidIndianMobile,
  whatsappLink,
} from "@/lib/enquiry";

export function EnquiryForm({ eventType }: { eventType?: string | undefined }) {
  const id = useId();
  const [ready, setReady] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [destination, setDestination] = useState("");
  useEffect(() => {
    setReady(true);
  }, []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    const details = {
      name: field("name"),
      mobile: field("mobile"),
      email: field("email"),
      eventType: field("eventType"),
      eventDate: field("eventDate"),
      eventLocation: field("eventLocation"),
      guestCount: field("guestCount"),
      budget: field("budget"),
      requirements: field("requirements"),
      additionalMessage: field("additionalMessage"),
    };
    const issues: Partial<Record<keyof typeof details | "consent", string>> = {};
    if (!details.name) issues.name = "Enter your full name.";
    if (!isValidIndianMobile(details.mobile)) issues.mobile = "Enter a valid Indian mobile number.";
    if (
      details.email &&
      (form.elements.namedItem("email") as HTMLInputElement).validity.typeMismatch
    )
      issues.email = "Enter a valid email address.";
    if (!eventTypes.includes(details.eventType)) issues.eventType = "Choose an event type.";
    if (!isFutureEventDate(details.eventDate)) issues.eventDate = "Choose a date after today.";
    if (!details.eventLocation) issues.eventLocation = "Enter the event location.";
    if (details.guestCount && !/^[1-9]\d*$/.test(details.guestCount))
      issues.guestCount = "Enter a positive whole number.";
    if (details.budget && !budgetOptions.includes(details.budget))
      issues.budget = "Choose a budget from the list.";
    if (!details.requirements) issues.requirements = "Tell us what you’d like help with.";
    if (!data.has("consent"))
      issues.consent = "Confirm that you agree to share this enquiry through WhatsApp.";
    setErrors(issues);
    const firstError = Object.keys(issues)[0];
    if (firstError) {
      setDestination("");
      (form.elements.namedItem(firstError) as HTMLElement | null)?.focus();
      return;
    }
    const url = createWhatsAppEnquiryUrl(details);
    setDestination(url);
    window.open(url, "_blank", "noopener,noreferrer");
    window.dispatchEvent(new Event("site:enquiry-opened"));
  }

  const attributes = (name: string) => ({
    name,
    id: `${id}-${name}`,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: string) =>
    errors[name] && (
      <span className="field-error" id={`${id}-${name}-error`} role="alert">
        {errors[name]}
      </span>
    );

  return (
    <form
      className="enquiry-form"
      noValidate
      onSubmit={onSubmit}
      onChange={() => {
        if (destination) setDestination("");
      }}
    >
      <div className="form-grid">
        <label>
          Full name <input {...attributes("name")} autoComplete="name" required maxLength={100} />
          {error("name")}
        </label>
        <label>
          Mobile number{" "}
          <input
            {...attributes("mobile")}
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            required
            maxLength={24}
          />
          {error("mobile")}
        </label>
        <label>
          Email address <small>(optional)</small>
          <input {...attributes("email")} type="email" autoComplete="email" maxLength={180} />
          {error("email")}
        </label>
        <label>
          Event type{" "}
          <select {...attributes("eventType")} required defaultValue={eventType || ""}>
            <option value="" disabled>
              Choose an event type
            </option>
            {eventTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
          {error("eventType")}
        </label>
        <label>
          Event date <input {...attributes("eventDate")} type="date" required />
          {error("eventDate")}
        </label>
        <label>
          Event location{" "}
          <input
            {...attributes("eventLocation")}
            placeholder="Venue or locality"
            required
            maxLength={180}
          />
          {error("eventLocation")}
        </label>
        <label>
          Approximate guests <small>(optional)</small>
          <input {...attributes("guestCount")} inputMode="numeric" maxLength={8} />
          {error("guestCount")}
        </label>
        <label>
          Estimated budget <small>(optional)</small>
          <select {...attributes("budget")} defaultValue="">
            <option value="">Choose a range</option>
            {budgetOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {error("budget")}
        </label>
        <label className="form-wide">
          Decoration requirements{" "}
          <textarea
            {...attributes("requirements")}
            rows={3}
            maxLength={900}
            required
            placeholder="Tell us about your theme, flowers, stage or other requirements."
          />
          {error("requirements")}
        </label>
        <label className="form-wide">
          Additional message <small>(optional)</small>
          <textarea {...attributes("additionalMessage")} rows={2} maxLength={500} />
        </label>
      </div>
      <label className="consent">
        <input {...attributes("consent")} type="checkbox" required />
        <span>
          I agree to share these details through WhatsApp so {siteConfig.name} can respond.
        </span>
      </label>
      {error("consent")}
      <button type="submit" className="button button-primary" disabled={!ready}>
        <MessageCircle size={18} /> Send Enquiry
      </button>
      <noscript>
        <p className="form-status">
          <a href={whatsappLink(eventType)}>Continue your enquiry in WhatsApp</a>
        </p>
      </noscript>
      {destination && (
        <div className="form-status" role="status">
          Send the prefilled message in WhatsApp to complete your enquiry.{" "}
          <a href={destination} target="_blank" rel="noopener noreferrer">
            Open WhatsApp again
          </a>
        </div>
      )}
    </form>
  );
}
