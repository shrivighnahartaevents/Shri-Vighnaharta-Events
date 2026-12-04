import { galleryPhotos, type GalleryPhoto } from "./imagery";
import { realEventPhotos } from "./real-event-photos";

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

export const completedEvents: PortfolioEvent[] = [
  {
    slug: "traditional-red-stage",
    name: "Traditional red ceremony stage",
    category: "Weddings",
    overview: "A red ceremony stage with an ornate gold settee and hanging flower garlands.",
    concept: "Patterned red panels and brass flower arrangements frame the ceremony seating.",
    highlights: ["Red patterned backdrop", "Hanging garlands", "Gold ceremony seating"],
    photos: [realEventPhotos.traditionalStage],
  },
  {
    slug: "sunflower-haldi",
    name: "Sunflower Haldi setup",
    category: "Weddings",
    overview: "An outdoor Haldi setup with sunflower arches, yellow seating and brass vessels.",
    concept: "Patterned panels and banks of sunflowers surround a low circular seat.",
    highlights: ["Sunflower arrangements", "Patterned panels", "Low ceremony seating"],
    photos: [realEventPhotos.sunflowerHaldi],
  },
  {
    slug: "sage-floral-entrance",
    name: "Sage and ivory floral entrance",
    category: "Decorations",
    overview: "An outdoor entrance framed by sage drapes and white and yellow flowers.",
    concept: "A floral frame leads guests into a draped canopy over a patterned carpet.",
    highlights: ["Floral entrance frame", "Sage and ivory drapery", "Patterned walkway"],
    photos: [realEventPhotos.sageEntrance],
  },
  {
    slug: "illuminated-blue-canopy",
    name: "Illuminated blue canopy",
    category: "Decorations",
    overview: "A blue and white canopy lit by chandeliers and warm string lights.",
    concept: "String lights outline the entrance while chandeliers illuminate the covered walkway.",
    highlights: ["Blue and white drapery", "Chandeliers", "Warm string lighting"],
    photos: [realEventPhotos.blueCanopy, realEventPhotos.blueChandeliers],
  },
];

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
