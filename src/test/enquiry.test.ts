import { describe, expect, it } from "vitest";

import { budgetOptions } from "@/data/site-config";
import {
  createWhatsAppEnquiryUrl,
  formatEnquiryMessage,
  isFutureEventDate,
  isValidIndianMobile,
} from "@/lib/enquiry";

describe("event enquiry rules", () => {
  it("accepts Indian mobile numbers with optional country-code formatting", () => {
    expect(isValidIndianMobile("+91 98765 43210")).toBe(true);
    expect(isValidIndianMobile("9876543210")).toBe(true);
    expect(isValidIndianMobile("1234567890")).toBe(false);
    expect(isValidIndianMobile("call 9876543210")).toBe(false);
  });

  it("allows only calendar dates after today", () => {
    const today = new Date(2026, 11, 2, 12);
    expect(isFutureEventDate("2026-12-03", today)).toBe(true);
    expect(isFutureEventDate("2026-12-02", today)).toBe(false);
    expect(isFutureEventDate("2026-02-30", today)).toBe(false);
  });

  it("keeps the brief's optional budget choices as enquiry preferences", () => {
    expect(budgetOptions).toEqual([
      "Below ₹25,000",
      "₹25,000–₹50,000",
      "₹50,000–₹1,00,000",
      "₹1,00,000–₹3,00,000",
      "Above ₹3,00,000",
      "Not Decided",
    ]);
  });

  it("formats and encodes a WhatsApp enquiry without claiming it was sent", () => {
    const details = {
      name: "Asha Patil",
      mobile: "+91 98765 43210",
      eventType: "Wedding",
      eventDate: "2027-01-16",
      eventLocation: "Pune & Sons Hall",
      guestCount: "150",
      budget: "Not Decided",
      requirements: "Ivory mandap & rose garlands",
    };
    const message = formatEnquiryMessage(details);
    const url = createWhatsAppEnquiryUrl(details);

    expect(message).toContain("Name: Asha Patil");
    expect(message).toContain("Event Type: Wedding");
    expect(url).toBe(`https://wa.me/919529360739?text=${encodeURIComponent(message)}`);
  });
});
