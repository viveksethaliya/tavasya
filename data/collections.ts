import type { Product } from "@/types/product";
import { PRODUCTS } from "./products";

export interface Collection {
  slug: string;
  name: string;
  description: string;
  productSlugs: string[];
  products: Product[];
}

// Collections group the catalogue by what the machine does. Edit productSlugs to move a machine.
const DEFINITIONS: Omit<Collection, "products">[] = [
  {
    slug: "cereal-grain-cleaning",
    name: "Cereal & Grain Cleaning",
    description:
      "Vibro destoners, pre-cleaners, gravity separators and sorters that strip stones, dust and light impurities from wheat, rice, pulses and oilseeds.",
    productSlugs: [
      "mega-vibro-destoner",
      "vibro-pre-cleaner",
      "specific-gravity-separator",
      "meyer-thinker-cg",
      "meyer-thinker-cs",
    ],
  },
  {
    slug: "grading-sorting-machines",
    name: "Grading & Sorting Machines",
    description:
      "Graders and classifiers that separate grains, seeds and pulses into uniform sizes for consistent, high-quality output.",
    productSlugs: ["groundnut-round-grader", "vibro-classifier-mtr", "vibrating-grader"],
  },
  {
    slug: "elevators-conveyors",
    name: "Elevators & Conveyors",
    description:
      "Elevators that carry product gently between processing stages, keeping the line running continuously with minimal breakage.",
    productSlugs: ["z-elevator"],
  },
  {
    slug: "peanut-processing",
    name: "Peanut Processing",
    description:
      "Machines built around the groundnut: pre-cleaning, grading and water-spraying that prepare pods for smooth, damage-free shelling.",
    productSlugs: ["pre-cleaner-for-groundnut", "groundnut-water-spraying-roller", "groundnut-round-grader"],
  },
];

export const COLLECTIONS: Collection[] = DEFINITIONS.map((d) => ({
  ...d,
  products: d.productSlugs
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p)),
}));

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
