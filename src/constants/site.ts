import type { NavGroup, NavItem } from "@/types";

export const SITE = {
  name: "Velmurugan Fertilizer Company Firm",
  unitName: "Velmurugan Fertilizer Company Firm – Unit II",
  copyrightYear: 2026,
  phone: "+91 96262 47333",
  email: "vfc2018@gmail.com",
  website: "https://velmuruganfertilizerfirm.com/web/index.aspx",
  address: ["Villupuram,", "Tamil Nadu, India."],
  addressOneLine: "Villupuram, Tamil Nadu, India",
  mapQuery: "Villupuram, Tamil Nadu, India",
  social: {
    linkedin: "https://www.linkedin.com/",
    youtube: "https://www.youtube.com/",
    facebook: "https://www.facebook.com/",
  },
} as const;

export const INQUIRY_TYPES = [
  "Product Enquiries",
  "Domestic Distribution Opportunities",
  "International Business & Export Enquiries",
  "Customized Product Development",
  "Private Label Manufacturing",
  "Contract Manufacturing",
] as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Products", href: "/products" },
  { label: "Domestic & International Business", href: "/international-business" },
  { label: "Contact Us", href: "/contact" },
];

/** Grouped structure used by the header; NAV_ITEMS stays flat for the footer and sitemap. */
export const NAV_GROUPS: NavGroup[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Products", href: "/products" },
  { label: "Domestic & International Business", href: "/international-business" },
  // { label: "Contact Us", href: "/contact" },
];

export const FOOTER_LINKS: NavItem[] = NAV_ITEMS;

export const FOOTER_PRODUCTS: NavItem[] = [
  { label: "Liquid Fertilizers", href: "/products#liquid-fertilizers" },
  { label: "Biostimulant Products", href: "/products#biostimulants" },
  { label: "Specific Fertilizer & Specialty Products", href: "/products#specialty" },
  { label: "All Products", href: "/products" },
];
