import { siteConfig } from "@/data/site-config";

export type EnquiryDetails = {
  name: string;
  mobile: string;
  email?: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  guestCount?: string;
  budget?: string;
  requirements?: string;
  additionalMessage?: string;
};

export function isValidIndianMobile(value: string): boolean {
  if (!/^\+?[\d\s()-]+$/.test(value.trim())) return false;
  const digits = value.replace(/\D/g, "");
  const nationalNumber =
    digits.startsWith("91") && digits.length === 12
      ? digits.slice(2)
      : digits.startsWith("0") && digits.length === 11
        ? digits.slice(1)
        : digits;

  return /^[6-9]\d{9}$/.test(nationalNumber);
}

export function isFutureEventDate(value: string, today = new Date()): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const yearPart = match[1];
  const monthPart = match[2];
  const dayPart = match[3];
  if (!yearPart || !monthPart || !dayPart) return false;

  const year = Number(yearPart);
  const month = Number(monthPart);
  const day = Number(dayPart);
  const eventDay = new Date(year, month - 1, day);

  if (
    eventDay.getFullYear() !== year ||
    eventDay.getMonth() !== month - 1 ||
    eventDay.getDate() !== day
  ) {
    return false;
  }

  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return eventDay > todayStart;
}

export function formatEnquiryMessage(details: EnquiryDetails): string {
  const requirements = [details.requirements, details.additionalMessage]
    .map((value) => value?.trim())
    .filter((value): value is string => Boolean(value))
    .join("\n");

  return [
    `Hello ${siteConfig.name},`,
    "",
    "I would like to enquire about your event services.",
    "",
    `Name: ${details.name.trim()}`,
    `Mobile Number: ${details.mobile.trim()}`,
    ...(details.email?.trim() ? [`Email: ${details.email.trim()}`] : []),
    `Event Type: ${details.eventType}`,
    `Event Date: ${details.eventDate}`,
    `Event Location: ${details.eventLocation.trim()}`,
    `Number of Guests: ${details.guestCount?.trim() || "Not specified"}`,
    `Estimated Budget: ${details.budget || "Not decided"}`,
    `Requirements: ${requirements || "To be discussed"}`,
    "",
    "Please share further details and quotation.",
    "",
    "Thank you.",
  ].join("\n");
}

export function createWhatsAppEnquiryUrl(details: EnquiryDetails): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(formatEnquiryMessage(details))}`;
}

export function whatsappLink(subject?: string): string {
  const message = `Hello ${siteConfig.name}, I would like to enquire about ${subject || "your event services"}.`;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
