import wedding from "@/assets/wedding-mandap.webp";
import corporate from "@/assets/corporate-stage.webp";
import decoration from "@/assets/event-decoration.webp";
import family from "@/assets/family-celebration.webp";
import car from "@/assets/car-decoration.webp";
import florals from "@/assets/varmala-bouquet.webp";
import empty from "@/assets/venue-empty.webp";
import transformed from "@/assets/venue-transformed.webp";
import varmala from "@/assets/rose-jasmine-varmala.webp";
import bouquet from "@/assets/orchid-rose-bouquet.webp";
import haldi from "@/assets/marigold-haldi.webp";
import babyShower from "@/assets/sage-baby-shower.webp";
import ribbonCar from "@/assets/ribbon-bonnet.webp";
import jasmineCar from "@/assets/jasmine-door-detail.webp";
import reception from "@/assets/candlelit-floral-reception.webp";
import awards from "@/assets/corporate-awards-stage.webp";
import { realEventPhotos } from "./real-event-photos";

const responsive = import.meta.glob<string>("../assets/responsive/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

function image(src: string, name: string, alt: string, width = 1440) {
  const small = responsive[`../assets/responsive/${name}.webp`];
  const originalUrl = src.replace(/\?t=\d+$/, "");
  const compactUrl = small?.replace(/\?t=\d+$/, "");
  return {
    src: originalUrl,
    alt,
    srcSet: compactUrl ? `${compactUrl} 640w, ${originalUrl} ${width}w` : originalUrl,
  };
}

export const imagery = {
  wedding: image(wedding, "wedding-mandap", "Indian wedding mandap framed by cascading flowers"),
  corporate: image(
    corporate,
    "corporate-stage",
    "Corporate stage with warm lighting and an LED screen",
  ),
  decoration: image(
    decoration,
    "event-decoration",
    "Stone entrance arches with flowers and maroon drapery",
  ),
  family: image(
    family,
    "family-celebration",
    "Family celebration seating with hanging marigolds and colourful cushions",
  ),
  car: image(
    car,
    "car-decoration",
    "White wedding car with a white floral arrangement across the bonnet",
  ),
  florals: image(
    florals,
    "varmala-bouquet",
    "Wedding garland and bouquet arranged on maroon fabric",
  ),
  empty: image(empty, "venue-empty", "Event venue before decoration", 1792),
  transformed: image(
    transformed,
    "venue-transformed",
    "Venue with a floral stage and warm chandelier lighting",
    1792,
  ),
  varmala: image(
    varmala,
    "rose-jasmine-varmala",
    "Red rose and ivory jasmine wedding garland on maroon silk",
    764,
  ),
  bouquet: image(
    bouquet,
    "orchid-rose-bouquet",
    "Hand-tied white orchid and peach rose bouquet on linen",
    764,
  ),
  haldi: image(
    haldi,
    "marigold-haldi",
    "Outdoor Haldi seating with marigolds and brass bowls",
    764,
  ),
  babyShower: image(
    babyShower,
    "sage-baby-shower",
    "Baby shower settee framed by sage greenery, flowers and balloons",
    764,
  ),
  ribbonCar: image(
    ribbonCar,
    "ribbon-bonnet",
    "White wedding car bonnet with ivory ribbon and red roses",
    764,
  ),
  jasmineCar: image(
    jasmineCar,
    "jasmine-door-detail",
    "Charcoal wedding car with jasmine and ribbon tied at the door",
    764,
  ),
  reception: image(
    reception,
    "candlelit-floral-reception",
    "Reception stage with a floral wall, candles and crystal chandeliers",
    764,
  ),
  awards: image(
    awards,
    "corporate-awards-stage",
    "Awards podium in front of a blue LED stage backdrop",
    764,
  ),
};

export const serviceImages = {
  wedding: realEventPhotos.traditionalStage.image,
  corporate: imagery.corporate,
  decoration: realEventPhotos.sageEntrance.image,
  family: realEventPhotos.lotusBackdrop.image,
  car: imagery.car,
  florals: imagery.florals,
};

export const galleryCategories = [
  "Weddings",
  "Corporate Events",
  "Decorations",
  "Family Events",
  "Car Decorations",
  "Varmala",
  "Bouquets",
] as const;
type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryPhoto = {
  id: string;
  title: string;
  categories: readonly [GalleryCategory, ...GalleryCategory[]];
  image: { src: string; alt: string; srcSet?: string };
  description: string;
};

export const floralDesigns: GalleryPhoto[] = [
  {
    id: "rose-jasmine-varmala",
    title: "Rose & Jasmine Varmala",
    categories: ["Varmala"],
    image: imagery.varmala,
    description:
      "A traditional garland of red roses and ivory jasmine loops for the wedding ceremony.",
  },
  {
    id: "orchid-rose-bouquet",
    title: "Orchid & Peach Rose Bouquet",
    categories: ["Bouquets"],
    image: imagery.bouquet,
    description: "White orchids, peach roses and greenery tied together with an ivory ribbon.",
  },
];

export const carDesigns: GalleryPhoto[] = [
  {
    id: "floral-sendoff",
    title: "Fresh Floral Bonnet",
    categories: ["Car Decorations"],
    image: imagery.car,
    description: "A broad arrangement of white flowers and greenery across the front of the car.",
  },
  {
    id: "ribbon-bonnet",
    title: "Ivory Ribbon & Roses",
    categories: ["Car Decorations"],
    image: imagery.ribbonCar,
    description: "An ivory ribbon with two smaller rose arrangements on the bonnet.",
  },
  {
    id: "jasmine-car-door",
    title: "Jasmine Door Accent",
    categories: ["Car Decorations"],
    image: imagery.jasmineCar,
    description: "A compact arrangement of white jasmine and foliage on the rear door.",
  },
];

export const galleryPhotos: GalleryPhoto[] = [
  ...Object.values(realEventPhotos),
  {
    id: "floral-mandap",
    title: "A mandap in bloom",
    categories: ["Weddings"],
    image: imagery.wedding,
    description: "A flower-framed wedding ceremony concept.",
  },
  {
    id: "celebration-hall",
    title: "A hall dressed for celebration",
    categories: ["Decorations", "Weddings"],
    image: imagery.transformed,
    description: "Warm lighting and floral layers bring the venue to life.",
  },
  {
    id: "conference-stage",
    title: "Contemporary conference stage",
    categories: ["Corporate Events"],
    image: imagery.corporate,
    description: "A stage concept with layered lighting and a screen-led backdrop.",
  },
  {
    id: "family-celebration",
    title: "A marigold family celebration",
    categories: ["Family Events"],
    image: imagery.family,
    description: "Marigold garlands and a welcoming seating area for a family occasion.",
  },
  ...carDesigns,
  ...floralDesigns,
  {
    id: "layered-decor",
    title: "A flower-lined entrance",
    categories: ["Decorations"],
    image: imagery.decoration,
    description: "An entrance design with layered flowers, stone arches and maroon drapery.",
  },
  {
    id: "marigold-haldi",
    title: "A marigold Haldi",
    categories: ["Weddings", "Decorations"],
    image: imagery.haldi,
    description: "A sunny outdoor ceremony with yellow drapery, marigolds and brass accents.",
  },
  {
    id: "sage-baby-shower",
    title: "A sage and peach baby shower",
    categories: ["Family Events"],
    image: imagery.babyShower,
    description: "Soft fabrics, flowers and balloons surround an ivory settee.",
  },
  {
    id: "candlelit-reception",
    title: "A candlelit floral reception",
    categories: ["Weddings", "Decorations"],
    image: imagery.reception,
    description: "A floral stage with layered candlelight and crystal chandeliers.",
  },
  {
    id: "corporate-awards",
    title: "An evening awards stage",
    categories: ["Corporate Events"],
    image: imagery.awards,
    description: "Warm spotlights frame a blue LED screen and a centrally placed podium.",
  },
];
