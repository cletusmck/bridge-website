/** Local design-lab imagery only — not part of the upstream fork. */

export type LabImage = {
  id: string;
  src: string;
  title: string;
  note: string;
  alt: string;
  /** When set, lab pages render the animated hero layer. */
  ditherVariant?: "a" | "d";
  /** photo = daytime photoreal + day sprites; dither = print base + dither sprites */
  motionStyle?: "photo" | "dither";
};

/** Full-bleed split heroes: select-service hotel left, mass-retail + truck right. */
export const labHeroSplits: LabImage[] = [
  {
    id: "a",
    src: "/images/lab-heroes/hero-split-a-select-service-bigbox.png",
    title: "A · Select-service + big-box",
    note: "Daytime. Mid-tier hotel left, warehouse club right with truck at dock.",
    alt: "Daytime select-service hotel on the left and a large retail warehouse with a delivery truck on the right",
  },
  {
    id: "a-blue",
    src: "/images/lab-heroes/hero-split-a-walmart-blue.png",
    title: "A · Select-service + Walmart-blue big-box",
    note: "Daytime still (no ambient plate). Use a-dither for V2-style motion.",
    alt: "Daytime select-service hotel and a blue-fascia big-box retailer",
  },
  {
    id: "a-dither",
    src: "/images/lab-heroes/hero-split-a-dither-base.png",
    title: "A · Stronger dither + ambient video",
    note: "V2-style: dither poster, then ambient scene video fades in with people walking into the buildings.",
    alt: "Daytime dithered select-service hotel and blue-fascia big-box retailer with ambient scene motion",
    ditherVariant: "a",
    motionStyle: "dither",
  },
  {
    id: "b",
    src: "/images/lab-heroes/hero-split-b-roadside-dock.png",
    title: "B · Roadside hotel + dock",
    note: "More practical roadside hotel; truck hard against the receiving dock.",
    alt: "Roadside mid-tier hotel on the left and a big-box store with a truck at the loading dock on the right",
  },
  {
    id: "c",
    src: "/images/lab-heroes/hero-split-c-portecochere-loading.png",
    title: "C · Porte-cochère + loading",
    note: "Closer hotel intimacy; retail side emphasizes unloading cartons.",
    alt: "Select-service hotel porte-cochere on the left and retail loading activity with a delivery truck on the right",
  },
  {
    id: "d",
    src: "/images/lab-heroes/hero-split-d-suburban-corridor.png",
    title: "D · Suburban corridor",
    note: "Daytime suburban commercial strip; truck in the lot.",
    alt: "Daytime suburban select-service hotel on the left and a large retailer with a delivery truck in the parking lot",
  },
  {
    id: "d-blue",
    src: "/images/lab-heroes/hero-split-d-walmart-blue.png",
    title: "D · Suburban + Walmart-blue big-box",
    note: "Daytime. Blank Walmart-blue fascia (no logo). Subtle motion: suitcases, shoppers, truck.",
    alt: "Daytime suburban select-service hotel and a blue-fascia big-box retailer with delivery activity",
    ditherVariant: "d",
    motionStyle: "photo",
  },
  {
    id: "d-dither",
    src: "/images/lab-heroes/hero-split-d-dither-base-v2.png",
    title: "D · Dither + subtle motion",
    note: "Daytime dither print of D-blue. Suitcase guests, shoppers, and a truck drift in one at a time.",
    alt: "Daytime dithered suburban hotel and blue-fascia big-box retailer with subtle animated activity",
    ditherVariant: "d",
    motionStyle: "dither",
  },
  {
    id: "e",
    src: "/images/lab-heroes/hero-split-e-balanced-two-doors.png",
    title: "E · Balanced two doors",
    note: "Even left/right weight with truck near the retail entrance.",
    alt: "Balanced view of a mid-tier hotel and a big-box retailer with a delivery truck in the lot",
  },
];

export const labHotelDoors: LabImage[] = [
  {
    id: "hotel-a",
    src: "/images/lab-doors/door-hotel-a-select-service.png",
    title: "Hotel A · Select-service",
    note: "Tru / Home2 category silhouette without brand marks.",
    alt: "Four-story mid-tier select-service hotel exterior at late afternoon",
  },
  {
    id: "hotel-b",
    src: "/images/lab-doors/door-hotel-b-brick-panel.png",
    title: "Hotel B · Brick + panel",
    note: "Warmer brick/metal limited-service roadside look.",
    alt: "Midscale roadside select-service hotel with brick and metal panel facade",
  },
];

export const labRetailDoors: LabImage[] = [
  {
    id: "retail-a",
    src: "/images/lab-doors/door-retail-a-truck-dock.png",
    title: "Retail A · Truck at dock",
    note: "Mass-retail shell with delivery truck at receiving.",
    alt: "Large unbranded big-box retail store with a delivery truck at the loading dock",
  },
  {
    id: "retail-b",
    src: "/images/lab-doors/door-retail-b-receiving-bay.png",
    title: "Retail B · Receiving bay",
    note: "Tight dock detail — product arriving at mass retail.",
    alt: "Retail receiving bay with an unbranded delivery truck and pallet of cartons",
  },
];

/** Default shared header for lab V4 + V7. Change `id` to swap. */
export const defaultLabHeroId = "a-dither";

export function getLabHero(
  id: string | null | undefined = defaultLabHeroId,
): LabImage {
  const key = id && id.length ? id : defaultLabHeroId;
  return labHeroSplits.find((h) => h.id === key) ?? labHeroSplits[0]!;
}

/** Real photos for below-hero sections (header stays dithered). */
export const labRealPhotos = {
  hotelDoor: {
    src: "/images/lab-photos/home2-hotel.png",
    alt: "Select-service hotel exterior at dusk",
  },
  retailDoor: {
    src: "/images/lab-photos/walmart-aisle.png",
    alt: "Busy mass-retail store aisle with consumer products on display",
  },
  documentary: {
    src: "/images/lab-photos/dogsauce-dakota.png",
    alt: "Dakota Sheets, founder of Dog Sauce, with product and Walmart Open Call pass",
  },
} as const;

export const defaultLabPathDoors = [
  labRealPhotos.hotelDoor,
  labRealPhotos.retailDoor,
] as const;
