export type PlacesReviews = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  googleMapsLinks?: { reviewsUri?: string; writeAReviewUri?: string };
  attributions?: { provider: string; providerUri?: string }[];
  reviews?: {
    name?: string;
    rating: number;
    relativePublishTimeDescription?: string;
    originalText?: { text: string; languageCode?: string };
    googleMapsUri?: string;
    authorAttribution: { displayName: string; uri?: string; photoUri?: string };
  }[];
};
