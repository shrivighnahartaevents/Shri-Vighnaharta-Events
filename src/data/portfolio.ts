import { galleryPhotos, type GalleryPhoto } from "./imagery";

export type PortfolioEvent = {
  slug: string;
  name: string;
  category: string;
  overview: string;
  concept: string;
  highlights: string[];
  photos: [GalleryPhoto, ...GalleryPhoto[]];
  location?: string;
  date?: string;
};

export const completedEvents: PortfolioEvent[] = [];

const conceptEvents: PortfolioEvent[] = galleryPhotos.slice(0, 3).map((photo) => ({
  slug: photo.id,
  name: photo.title,
  category: photo.categories[0],
  overview: photo.description,
  concept:
    "An event design study exploring how colour, lighting and a focal point can shape the guest experience.",
  highlights: ["Venue layout", "A considered colour palette", "Lighting and styling"],
  photos: [photo],
}));

export const portfolioEvents =
  import.meta.env.DEV && !completedEvents.length ? conceptEvents : completedEvents;
