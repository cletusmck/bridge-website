/** Lab copy for hotel financing ranges + breadth-of-wins explorations. */
export const hotelProductRanges = [
  {
    title: "Ground-up construction",
    range: "$10M – $50M",
    description:
      "Senior construction financing for qualified ground-up hotel developments.",
  },
  {
    title: "Acquisition & value-add",
    range: "$2M – $50M",
    description:
      "Capital for acquisitions and value-add strategies aligned to underwriting.",
  },
  {
    title: "Refinance or cash-out",
    range: "$2M – $50M",
    description:
      "Expert-led execution for refinancing and cash-out needs.",
  },
  {
    title: "PIP & renovations",
    range: "$500k – $15M",
    description:
      "Capital for brand-mandated improvements, renovations, and repositioning.",
  },
] as const;

export interface HotelWinCard {
  category: string;
  amount: string;
  detail: string;
  role: string;
  status: "Funded" | "Closed" | "In progress";
  image: string;
  brand?: string;
}

/** Expanded hotel wins for breadth demos (lab). Mix of real ledger entries + illustrative breadth. */
export const hotelWinCards: HotelWinCard[] = [
  {
    category: "Hotel new construction",
    amount: "$42,000,000",
    detail: "Senior construction loan · 106 keys",
    role: "Bridge Direct Lending",
    status: "In progress",
    image: "/images/wins/groundbreaking.png",
    brand: "Tru by Hilton",
  },
  {
    category: "Hotel refinance",
    amount: "$18,500,000",
    detail: "CMBS refinance with cash-out · Closed in 35 days",
    role: "Financing Secured by Bridge",
    status: "Closed",
    image: "/images/wins/hampton-refi.png",
    brand: "Hampton by Hilton",
  },
  {
    category: "Hotel acquisition",
    amount: "$5,300,000",
    detail: "Comfort Suites acquisition · 88 keys",
    role: "Financing Secured by Bridge",
    status: "Closed",
    image: "/images/wins/comfort-suites.png",
    brand: "Comfort Suites",
  },
  {
    category: "PIP & renovation",
    amount: "$4,200,000",
    detail: "Brand-mandated PIP · 120 keys",
    role: "Bridge Direct Lending",
    status: "Funded",
    image: "/images/two-doors/two-doors-room.jpg",
    brand: "Home2 Suites",
  },
  {
    category: "Hotel acquisition",
    amount: "$12,800,000",
    detail: "Select-service acquisition · 98 keys",
    role: "Financing Secured by Bridge",
    status: "Closed",
    image: "/images/lab-photos/home2-hotel.png",
    brand: "Home2 Suites",
  },
  {
    category: "Hotel new construction",
    amount: "$28,000,000",
    detail: "Ground-up construction · 95 keys",
    role: "Bridge Direct Lending",
    status: "In progress",
    image: "/images/brand/hotel-construction-sunrise.png",
    brand: "Hilton Garden Inn",
  },
  {
    category: "Hotel refinance",
    amount: "$9,750,000",
    detail: "Refinance · 86 keys",
    role: "Financing Secured by Bridge",
    status: "Closed",
    image: "/images/wins/hampton-refi.png",
    brand: "Hampton Inn",
  },
  {
    category: "PIP & renovation",
    amount: "$1,850,000",
    detail: "Soft-goods and lobby renovation",
    role: "Bridge Direct Lending",
    status: "Funded",
    image: "/images/two-doors/two-doors-room.jpg",
    brand: "Fairfield by Marriott",
  },
];

export const hotelBreadthOptions = [
  {
    id: "w1",
    href: "/lab/hotel/breadth/w1",
    title: "Wins Marquee",
    note: "$500M headline + auto-scrolling win cards (live-site energy).",
  },
  {
    id: "w2",
    href: "/lab/hotel/breadth/w2",
    title: "Full Ledger",
    note: "Editorial table of every hotel win under the $500M line.",
  },
  {
    id: "w3",
    href: "/lab/hotel/breadth/w3",
    title: "Photo Mosaic",
    note: "Dense image grid with amounts — breadth at a glance.",
  },
  {
    id: "w4",
    href: "/lab/hotel/breadth/w4",
    title: "Stat + Ticker",
    note: "Giant $500M figure with a continuous deal-name ticker.",
  },
  {
    id: "w5",
    href: "/lab/hotel/breadth/w5",
    title: "By Category",
    note: "Four columns matching construction / acquire / refi / PIP.",
  },
  {
    id: "w6",
    href: "/lab/hotel/breadth/w6",
    title: "Featured + Strip",
    note: "One large featured win, then a horizontal strip of the rest.",
  },
] as const;


export const hotelPartners = [
  { name: "Hilton", src: "/logos/partners/hilton.svg" },
  { name: "Hyatt", src: "/logos/partners/hyatt.svg" },
  { name: "Choice Hotels", src: "/logos/partners/choice.svg" },
  { name: "Wyndham", src: "/logos/partners/wyndham.svg" },
  { name: "Red Roof", src: "/logos/partners/red-roof.svg" },
  { name: "AAHOA", src: "/logos/partners/aahoa.svg" },
] as const;

/** Closed/funded hotel wins only — no in-progress deals in hero. */
export const closedHotelWins = hotelWinCards.filter(
  (w) => w.status === "Closed" || w.status === "Funded",
);

export function roleLabel(role: string) {
  if (role.toLowerCase().includes("direct")) return "Direct Lending";
  return "Financing Secured by Bridge";
}

export const hotelPartnerOptions = [
  {
    id: "p1",
    href: "/lab/hotel/partners/p1",
    title: "Logo Row",
    note: "Partner line + static logo row under the hero (no scroll).",
  },
  {
    id: "p2",
    href: "/lab/hotel/partners/p2",
    title: "Quiet Logo Row",
    note: "Centered partner line with a calm static logo row.",
  },
  {
    id: "p3",
    href: "/lab/hotel/partners/p3",
    title: "Split Band",
    note: "Copy left, logos right — official partner statement.",
  },
  {
    id: "p4",
    href: "/lab/hotel/partners/p4",
    title: "Ivory Grid",
    note: "Soft ivory section with a 3×2 logo grid and gold rule.",
  },
  {
    id: "p5",
    href: "/lab/hotel/partners/p5",
    title: "Navy Proof",
    note: "Dark proof band — “Official financing partner” with light logos.",
  },
  {
    id: "p6",
    href: "/lab/hotel/partners/p6",
    title: "Named Partners",
    note: "Editorial named list plus a compact logo strip.",
  },
] as const;
