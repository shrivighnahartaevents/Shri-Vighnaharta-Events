import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site-config";
import type { PlacesReviews } from "@/lib/reviews-types";
import { SectionHeading } from "./primitives";

export function ReviewsPanel({
  enabled,
  compact = false,
}: {
  enabled: boolean;
  compact?: boolean;
}) {
  const [place, setPlace] = useState<PlacesReviews | null>(null);
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    fetch("/api/reviews", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((result: PlacesReviews | null) => {
        if (!controller.signal.aborted) {
          setPlace(result);
          setSettled(true);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setSettled(true);
      });
    return () => controller.abort();
  }, [enabled]);

  if (compact && !place && !import.meta.env.DEV) return null;
  const reviewList =
    place?.googleMapsLinks?.reviewsUri || place?.googleMapsUri || siteConfig.googleBusinessUrl;
  const writeReview = place?.googleMapsLinks?.writeAReviewUri || siteConfig.googleWriteReviewUrl;

  return (
    <section className="section section-white">
      <div className="wrap">
        {compact && <SectionHeading title="Google Reviews" />}
        {place ? (
          <div className="review-panel">
            {place.rating !== undefined && (
              <p className="review-score">
                <Star aria-hidden="true" /> {place.rating.toFixed(1)} / 5
                {place.userRatingCount !== undefined && (
                  <span> · {place.userRatingCount} Google ratings</span>
                )}
              </p>
            )}
            {!!place.reviews?.length && (
              <>
                <p>Google Maps reviews, ordered by relevance.</p>
                <div className="review-grid">
                  {place.reviews.slice(0, compact ? 3 : 5).map((review) => (
                    <article key={review.name || review.googleMapsUri}>
                      <div className="review-author">
                        {review.authorAttribution.photoUri && (
                          <img
                            src={review.authorAttribution.photoUri}
                            alt=""
                            loading="lazy"
                            referrerPolicy="no-referrer"
                          />
                        )}
                        <div>
                          {review.authorAttribution.uri ? (
                            <a href={review.authorAttribution.uri} target="_blank" rel="noreferrer">
                              {review.authorAttribution.displayName}
                            </a>
                          ) : (
                            <strong>{review.authorAttribution.displayName}</strong>
                          )}
                          <small>{review.relativePublishTimeDescription}</small>
                        </div>
                      </div>
                      <p>
                        <Star size={14} aria-hidden="true" /> {review.rating} / 5
                      </p>
                      {review.originalText?.text && (
                        <blockquote lang={review.originalText.languageCode}>
                          {review.originalText.text}
                        </blockquote>
                      )}
                      {review.googleMapsUri && (
                        <a
                          className="text-link"
                          href={review.googleMapsUri}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Read on Google Maps
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </>
            )}
            <p className="google-attribution">
              Google Maps ·{" "}
              <a
                href="https://support.google.com/contributionpolicy/answer/7400114"
                target="_blank"
                rel="noreferrer"
              >
                Review policy
              </a>
            </p>
            {place.attributions?.map(({ provider, providerUri }) =>
              providerUri ? (
                <a key={provider} href={providerUri} target="_blank" rel="noreferrer">
                  {provider}
                </a>
              ) : (
                <p key={provider}>{provider}</p>
              ),
            )}
          </div>
        ) : (
          <p className="review-empty">
            {enabled && !settled
              ? "Loading Google reviews…"
              : import.meta.env.DEV
                ? "Connect a Google Place ID and server-side Places API key to preview reviews."
                : "Google reviews are currently unavailable here."}
          </p>
        )}
        <div className="button-row center">
          {compact ? (
            <Link className="button button-outline" to="/reviews">
              View All Reviews
            </Link>
          ) : (
            reviewList && (
              <a
                className="button button-outline"
                href={reviewList}
                target="_blank"
                rel="noreferrer"
              >
                Read More Reviews
              </a>
            )
          )}
          {writeReview && (
            <a
              className="button button-primary"
              href={writeReview}
              target="_blank"
              rel="noreferrer"
            >
              {compact ? "Leave a Review" : "Write a Review"}
            </a>
          )}
          {!compact && !reviewList && (
            <Link className="button button-primary" to="/contact">
              Contact Us
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
