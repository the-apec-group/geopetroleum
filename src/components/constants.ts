export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Careers", path: "/careers" },
  { label: "Blog", path: "/blogs" },
  { label: "Glossary", path: "/glossary" },
  { label: "Contact", path: "/contact" },
];

export const SERVICE_LINKS = [
  {
    label: "Environmental Risk Assessment",
    path: "/services/environmental-risk-assessment",
  },
  {
    label: "Environmental Compliance Solutions",
    path: "/services/environmental-compliance-solutions",
  },
  {
    label: "Canopy Imaging Solutions",
    path: "/services/canopy-imaging-solutions",
  },
  {
    label: "Fuel Tanks Manufacturing",
    path: "https://www.metalproductsusa.com/",
  },
];

export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  subItems?: NavSubItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    subItems: SERVICE_LINKS.map((s) => ({ label: s.label, href: s.path })),
  },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blogs" },
  { label: "Glossary", href: "/glossary" },
  { label: "Contact", href: "/contact" },
];

export const SOCIALS = [
  "https://www.facebook.com/",
  "https://www.linkedin.com/company/geopetroleum",
  "https://www.instagram.com/",
  "https://twitter.com/",
];
