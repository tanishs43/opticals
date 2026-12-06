import { ASSETS } from "@/config/assets";

export type FrameCategory = "Men's" | "Women's" | "Sunglasses" | "Premium";

export interface EyewearProduct {
  id: string;
  name: string;
  category: FrameCategory;
  frameStyle: string;
  material: string;
  dimensions: string;
  price: number;
  priceFormatted: string;
  image: string;
  colorName: string;
  colorHex: string;
  description: string;
  frameShape: "wayfarer" | "rectangular" | "navigator" | "cat-rect" | "sun-wayfarer" | "architectural";
}

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  category: FrameCategory;
  image: string;
  countLabel: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Lenses", href: "#lens-technology" },
  { label: "Collections", href: "#collections" },
  { label: "About", href: "#about" },
  { label: "Visit Shop", href: "#showroom" },
  { label: "Contact", href: "#footer" },
] as const;

export const COLLECTIONS: CollectionItem[] = [
  {
    id: "mens-eyewear",
    title: "Men's Eyewear",
    subtitle: "Structured silhouettes in Japanese acetate & titanium",
    category: "Men's",
    image: ASSETS.collections.mens,
    countLabel: "24 Frames",
  },
  {
    id: "womens-eyewear",
    title: "Women's Eyewear",
    subtitle: "Refined proportions with effortless daily poise",
    category: "Women's",
    image: ASSETS.collections.womens,
    countLabel: "28 Frames",
  },
  {
    id: "sunglasses",
    title: "Sunglasses",
    subtitle: "Polarized UV400 clarity with architectural poise",
    category: "Sunglasses",
    image: ASSETS.collections.sunglasses,
    countLabel: "18 Frames",
  },
  {
    id: "premium-frames",
    title: "Premium Frames",
    subtitle: "Hand-finished heirloom editions & featherweight alloys",
    category: "Premium",
    image: ASSETS.collections.premium,
    countLabel: "12 Editions",
  },
];

export const EYEWEAR_PRODUCTS: EyewearProduct[] = [
  {
    id: "vistara-arjun-01",
    name: "Aarav Wayfarer",
    category: "Men's",
    frameStyle: "Contemporary Wayfarer",
    material: "Hand-polished Mazzucchelli Acetate",
    dimensions: "52 □ 18 — 145 mm",
    price: 220,
    priceFormatted: "$220",
    image: ASSETS.products.arjunBlack,
    colorName: "Obsidian Black",
    colorHex: "#14181F",
    description:
      "A modern architectural Wayfarer sculpted from high-density black acetate with five-barrel stainless hinges and anti-reflective prescription-ready lenses.",
    frameShape: "wayfarer",
  },
  {
    id: "vistara-meera-02",
    name: "Meera Atelier",
    category: "Women's",
    frameStyle: "Soft Rectangular",
    material: "Bio-Acetate & Brushed Titanium",
    dimensions: "50 □ 17 — 142 mm",
    price: 245,
    priceFormatted: "$245",
    image: ASSETS.products.meeraTortoise,
    colorName: "Warm Espresso",
    colorHex: "#3E2C23",
    description:
      "Balanced rectangular geometry with a subtly lifted browline, designed for all-day comfort and crisp peripheral clarity.",
    frameShape: "cat-rect",
  },
  {
    id: "vistara-kabir-03",
    name: "Kabir Horizon",
    category: "Premium",
    frameStyle: "Architectural Rectangular",
    material: "Beta-Titanium & Acetate Rim",
    dimensions: "53 □ 17 — 148 mm",
    price: 310,
    priceFormatted: "$310",
    image: ASSETS.products.kabirTitanium,
    colorName: "Deep Navy / Gunmetal",
    colorHex: "#101C32",
    description:
      "Featherweight beta-titanium temples paired with a precision-milled navy front for zero-pressure balance from morning to evening.",
    frameShape: "architectural",
  },
  {
    id: "vistara-ananya-04",
    name: "Ananya Studio",
    category: "Women's",
    frameStyle: "Modern Optical Square",
    material: "Italian Cellulose Acetate",
    dimensions: "49 □ 19 — 140 mm",
    price: 230,
    priceFormatted: "$230",
    image: ASSETS.products.ananyaAcetate,
    colorName: "Champagne Charcoal",
    colorHex: "#2F3238",
    description:
      "Clean, understated lines with integrated nose pads and blue-light filtering optics tailored for studio and screen work.",
    frameShape: "rectangular",
  },
  {
    id: "vistara-devon-05",
    name: "Vihaan Sol",
    category: "Sunglasses",
    frameStyle: "Polarized Wayfarer",
    material: "Carved Acetate & CR-39 Polarized",
    dimensions: "54 □ 18 — 145 mm",
    price: 265,
    priceFormatted: "$265",
    image: ASSETS.products.devonSun,
    colorName: "Matte Onyx / Slate Tint",
    colorHex: "#1A1D24",
    description:
      "Full UV400 polarized sun lenses housed in a bold contemporary Wayfarer silhouette, eliminating glare without distorting true color.",
    frameShape: "sun-wayfarer",
  },
  {
    id: "vistara-sara-06",
    name: "Rhea Navigator",
    category: "Premium",
    frameStyle: "Double-Bridge Rectangular",
    material: "Japanese Titanium",
    dimensions: "52 □ 18 — 145 mm",
    price: 340,
    priceFormatted: "$340",
    image: ASSETS.products.saraNavigator,
    colorName: "Brushed Obsidian",
    colorHex: "#1F242D",
    description:
      "An elevated double-bridge navigator crafted in Sabae, featuring custom engraved titanium temples and ultra-thin high-index lens compatibility.",
    frameShape: "navigator",
  },
];

export const EYE_CARE_PILLARS = [
  {
    title: "Prescription Precision",
    description:
      "Digitally surfaced single-vision, progressive, and high-index lenses calibrated to your exact pupillary distance and prescription.",
    metric: "0.01D",
    metricLabel: "Optical tolerance",
  },
  {
    title: "Multi-Layer Lens Quality",
    description:
      "Hydrophobic, oleophobic, and anti-reflective coatings fused at a molecular level to eliminate glare and resist everyday smudges.",
    metric: "99.4%",
    metricLabel: "Light transmission",
  },
  {
    title: "Blue-Light Protection",
    description:
      "Selective spectral filtering reduces digital eye strain from prolonged screen exposure while preserving natural, warm color accuracy.",
    metric: "415nm",
    metricLabel: "Targeted HEV filter",
  },
  {
    title: "Comfortable Everyday Vision",
    description:
      "Ergonomic nose-bridge geometry and featherweight frame balance ensure your eyewear disappears the moment you put it on.",
    metric: "14g",
    metricLabel: "Average frame weight",
  },
];
