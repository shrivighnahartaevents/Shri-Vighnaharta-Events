import type { PlacesReviews } from "./reviews-types";
import { siteConfig } from "@/data/site-config";

export function reviewsConfigured() {
  return (
    siteConfig.reviewsEnabled &&
    Boolean(
      process.env["GOOGLE_PLACES_API_KEY"] && /^[\w-]+$/.test(process.env["GOOGLE_PLACE_ID"] ?? ""),
    )
  );
}

let windowStart = 0;
let requests = 0;

export async function requestReviews() {
  const headers = { "Cache-Control": "private, no-store" };
  if (!reviewsConfigured()) return new Response(null, { status: 404, headers });
  const now = Date.now();
  if (now - windowStart >= 60_000) {
    windowStart = now;
    requests = 0;
  }
  if (requests >= 12)
    return new Response(null, { status: 429, headers: { ...headers, "Retry-After": "60" } });
  requests++;
  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${process.env["GOOGLE_PLACE_ID"]}`,
      {
        headers: {
          "X-Goog-Api-Key": process.env["GOOGLE_PLACES_API_KEY"]!,
          "X-Goog-FieldMask":
            "rating,userRatingCount,googleMapsUri,googleMapsLinks,reviews,attributions",
        },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (response.ok) return Response.json((await response.json()) as PlacesReviews, { headers });
  } catch {
    // Visitors can still use configured Google Business Profile links.
  }
  return new Response(null, { status: 503, headers });
}
