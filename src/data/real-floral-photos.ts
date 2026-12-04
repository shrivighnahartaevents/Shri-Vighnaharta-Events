import roseVarmalaPairs from "@/assets/real-images/rose-varmala-pairs.jpeg";
import jasmineRoseJewellery from "@/assets/real-images/jasmine-rose-jewellery.jpeg";
import pinkLotusVarmala from "@/assets/real-images/pink-lotus-varmala.jpeg";
import pinkRoseJewellery from "@/assets/real-images/pink-rose-jewellery.jpeg";
import pinkFloralRibbonAccessories from "@/assets/real-images/pink-floral-ribbon-accessories.jpeg";
import pinkRoseBraidedStrands from "@/assets/real-images/pink-rose-braided-strands.jpeg";
import blueCentreJasmineJewellery from "@/assets/real-images/blue-centre-jasmine-jewellery.jpeg";
import blushFloralJewellery from "@/assets/real-images/blush-floral-jewellery.jpeg";
import pinkCentreFloralJewellery from "@/assets/real-images/pink-centre-floral-jewellery.jpeg";
import peacockFloralJewellery from "@/assets/real-images/peacock-floral-jewellery.jpeg";
import magentaFloralJewellery from "@/assets/real-images/magenta-floral-jewellery.jpeg";
import type { GalleryPhoto } from "./imagery";

export const jasmineRoseJewelleryPhoto: GalleryPhoto = {
  id: "jasmine-rose-jewellery",
  title: "Jasmine and Peach Rose Jewellery",
  categories: ["Floral Jewellery"],
  image: {
    src: jasmineRoseJewellery,
    alt: "White jasmine accessories with bright pink centres and peach rose tassels",
  },
  description: "A coordinated set of jasmine strands, floral ornaments and rose-tipped bangles.",
};

export const pinkLotusVarmalaPhoto: GalleryPhoto = {
  id: "pink-lotus-varmala",
  title: "Pink Lotus and Jasmine Varmala",
  categories: ["Varmala"],
  image: {
    src: pinkLotusVarmala,
    alt: "A pair of white jasmine garlands with pink lotus buds on banana leaves",
  },
  description: "Pink lotus buds and matching tassels accent the white garland pair.",
};

export const realFloralPhotos: GalleryPhoto[] = [
  {
    id: "rose-varmala-pairs",
    title: "Red and Pink Rose Varmala",
    categories: ["Varmala"],
    image: {
      src: roseVarmalaPairs,
      alt: "Red, pink and ivory rose garlands displayed in pairs",
    },
    description: "Two rose garland colourways with ivory blooms and hanging tassels.",
  },
  jasmineRoseJewelleryPhoto,
  pinkLotusVarmalaPhoto,
  {
    id: "pink-rose-jewellery",
    title: "Pink Rose Floral Jewellery",
    categories: ["Floral Jewellery"],
    image: {
      src: pinkRoseJewellery,
      alt: "Pink rose and white-bud jewellery arranged on banana leaves",
    },
    description: "Matching floral jewellery with a long pendant necklace and rose-tipped wrist pieces.",
  },
  {
    id: "pink-floral-ribbon-accessories",
    title: "Pink Floral Ribbon Accessories",
    categories: ["Floral Jewellery"],
    image: {
      src: pinkFloralRibbonAccessories,
      alt: "Two white ribbons with pink flower medallions and hanging bud strands",
    },
    description: "A matching pair with floral medallions and pink tassels on white ribbons.",
  },
  {
    id: "pink-rose-braided-strands",
    title: "Pink Rose Floral Strands",
    categories: ["Floral Jewellery"],
    image: {
      src: pinkRoseBraidedStrands,
      alt: "Pink roses and small white flowers arranged in strands on banana leaves",
    },
    description: "Rose clusters and dangling bud strings for a coordinated floral look.",
  },
  {
    id: "blue-centre-jasmine-jewellery",
    title: "Blue-Centred Jasmine Jewellery",
    categories: ["Floral Jewellery"],
    image: {
      src: blueCentreJasmineJewellery,
      alt: "White bud necklaces and ornaments with blue centres on purple fabric",
    },
    description: "Layered jasmine-bud jewellery with bright blue accents.",
  },
  {
    id: "blush-floral-jewellery",
    title: "Blush Floral Jewellery Set",
    categories: ["Floral Jewellery"],
    image: {
      src: blushFloralJewellery,
      alt: "Pink and white floral accessories with lotus buds and peacock feathers on banana leaves",
    },
    description: "Blush flower medallions, long necklaces and a matching floral waist belt.",
  },
  {
    id: "pink-centre-floral-jewellery",
    title: "Pink-Centred Floral Jewellery",
    categories: ["Floral Jewellery"],
    image: {
      src: pinkCentreFloralJewellery,
      alt: "White floral accessories with soft pink centres displayed on dark green grass",
    },
    description: "Pink-centred medallions connect the necklaces, bangles and floral waist belt.",
  },
  {
    id: "peacock-floral-jewellery",
    title: "Peacock-Accent Floral Jewellery",
    categories: ["Floral Jewellery"],
    image: {
      src: peacockFloralJewellery,
      alt: "White bud jewellery with peacock-coloured centres and purple blossoms",
    },
    description: "Peacock accents and purple blossoms accompany matching bangles and necklaces.",
  },
  {
    id: "magenta-floral-jewellery",
    title: "Magenta Floral Jewellery Set",
    categories: ["Floral Jewellery"],
    image: {
      src: magentaFloralJewellery,
      alt: "White floral necklaces and accessories with magenta centres on green grass",
    },
    description: "Deep magenta flower clusters, rose tassels and a matching waist belt.",
  },
];
