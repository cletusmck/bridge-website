export type BlogCategory =
  | "Guides"
  | "Industry insights"
  | "Hotel financing"
  | "Consumer brands";

export interface BlogPost {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  dek: string;
  category: BlogCategory;
  kicker: string;
  date: string;
  dateLabel: string;
  read: string;
  type: "Guide" | "Insight" | "Brief";
  featured?: boolean;
}

/**
 * Blog index catalog. The featured DSCR guide uses the Blog Article template
 * (lab direction v2f1). Additional rows are ready for their own article pages.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "dscr-loan-hotel-explained-2026",
    href: "/blog-article",
    title:
      "What Is a DSCR Loan? The Hotel Owner's Guide to Debt Service Coverage in 2026",
    shortTitle: "What Is a DSCR Loan?",
    dek: "How hotel DSCR differs from residential coverage, what lenders require by loan type, and how to present your strongest ratio before approaching capital.",
    category: "Guides",
    kicker: "Hotel financing · Guide",
    date: "2026-03-12",
    dateLabel: "March 12, 2026",
    read: "14 min read",
    type: "Guide",
    featured: true,
  },
  {
    slug: "hotel-pip-financing-options-2026",
    href: "/blog-article",
    title: "Top 7 Hotel PIP Financing Options for 2026",
    shortTitle: "Hotel PIP Financing Options",
    dek: "A practical map of capital paths for property improvement plans — from bridge lenders to brand-mandated renovations.",
    category: "Hotel financing",
    kicker: "Hotel financing · Insight",
    date: "2026-02-18",
    dateLabel: "February 18, 2026",
    read: "9 min read",
    type: "Insight",
  },
  {
    slug: "fund-walmart-launch",
    href: "/blog-article",
    title: "How brands actually fund a Walmart launch",
    shortTitle: "Funding a Walmart launch",
    dek: "What production, inventory, and order financing look like when a consumer brand lands national retail doors.",
    category: "Consumer brands",
    kicker: "Consumer brands · Guide",
    date: "2026-01-29",
    dateLabel: "January 29, 2026",
    read: "11 min read",
    type: "Guide",
  },
  {
    slug: "ups-store-franchise-financing",
    href: "/blog-article",
    title: "Best UPS Store Franchise Financing Options",
    shortTitle: "UPS Store Franchise Financing",
    dek: "How franchisees structure acquisition and working capital when opening or expanding a UPS Store.",
    category: "Industry insights",
    kicker: "Industry insights · Brief",
    date: "2026-01-08",
    dateLabel: "January 8, 2026",
    read: "7 min read",
    type: "Brief",
  },
  {
    slug: "hotel-refinance-timing-2026",
    href: "/blog-article",
    title: "When to refinance a select-service hotel in 2026",
    shortTitle: "Hotel refinance timing",
    dek: "Rate windows, prepayment math, and the coverage metrics lenders revisit before a refinance closes.",
    category: "Hotel financing",
    kicker: "Hotel financing · Guide",
    date: "2025-12-12",
    dateLabel: "December 12, 2025",
    read: "10 min read",
    type: "Guide",
  },
  {
    slug: "po-financing-checklist",
    href: "/blog-article",
    title: "Purchase order financing checklist for retail brands",
    shortTitle: "PO financing checklist",
    dek: "Documents, timing, and underwriting cues to gather before you ask for order-backed working capital.",
    category: "Consumer brands",
    kicker: "Consumer brands · Guide",
    date: "2025-11-20",
    dateLabel: "November 20, 2025",
    read: "8 min read",
    type: "Guide",
  },
];

export const blogCategories = [
  "All",
  "Guides",
  "Hotel financing",
  "Consumer brands",
  "Industry insights",
] as const;

export function getFeaturedPost(): BlogPost {
  return blogPosts.find((post) => post.featured) ?? blogPosts[0];
}

export function getIndexPosts(): BlogPost[] {
  return blogPosts.filter((post) => !post.featured);
}
