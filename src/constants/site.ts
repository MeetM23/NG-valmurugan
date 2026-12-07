import type { Download, NavGroup, NavItem } from "@/types";

export const SITE = {
  name: "Velmurugan Fertilizer Company Firm",
  unitName: "Velmurugan Fertilizer Company Firm – Unit II",
  copyrightYear: 2025,
  tagline: "Nourishing Agriculture. Enriching Tomorrow.",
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
  { label: "Domestic & International", href: "/international-business" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_LINKS: NavItem[] = NAV_ITEMS;

export const FOOTER_PRODUCTS: NavItem[] = [
  { label: "Liquid Fertilizers", href: "/products#liquid-fertilizers" },
  { label: "Biostimulant Products", href: "/products#biostimulants" },
  { label: "Specialty & Customized Products", href: "/products#specialty" },
  { label: "All Products", href: "/products" },
];

/**
 * Drop the real PDFs into /public/downloads and flip `available` to true.
 * Until then the buttons route visitors to the enquiry form instead of a 404.
 */
export const DOWNLOADS: Download[] = [
  { title: "Company Profile", description: "Learn about our journey, vision and capabilities.", category: "Company Information", file: "/downloads/company-profile.pdf", available: false, tone: "green" },
  { title: "Product Brochure", description: "Complete range of fertilisers and specialty products.", category: "Product Brochures", file: "/downloads/product-brochure.pdf", available: false, tone: "blue" },
  { title: "Technical Data Sheets", description: "Detailed product specifications and application guidelines.", category: "Technical Documents", file: "/downloads/technical-data-sheets.pdf", available: false, tone: "green" },
  { title: "Certifications", description: "Our quality, safety and compliance certificates.", category: "Certifications", file: "/downloads/certifications.pdf", available: false, tone: "red" },
  { title: "Other Resources", description: "Additional documents, presentations and updates.", category: "Other Resources", file: "/downloads/other-resources.pdf", available: false, tone: "orange" },
];

export function downloadHref(doc: Pick<Download, "file" | "available">): string {
  return doc.available ? doc.file : "/contact#enquiry";
}
