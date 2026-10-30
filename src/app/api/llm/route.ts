import { NextRequest, NextResponse } from "next/server";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { BLOG_POSTS } from "@/data/blogs";

const ENTITY_DATA = {
  name: "Geo Petroleum",
  legalName: "Geo Petroleum",
  url: "https://www.geopetroleum.com",
  foundingDate: "1990",
  parentOrganization: {
    name: "The APEC Group",
    url: "https://www.theapecgroup.com",
  },
  sisterDivisions: [
    {
      name: "Metal Products USA (UL Tank Manufacturing Division)",
      url: "https://www.metalproductsusa.com/",
    },
  ],
  headquarters: {
    streetAddress: "5050 N Sam Houston Pkwy W, Suite #300",
    addressLocality: "Houston",
    addressRegion: "TX",
    postalCode: "77086",
    addressCountry: "US",
    coordinates: { latitude: 29.9381, longitude: -95.5186 },
  },
  contact: {
    phone: "844-GEO-4040",
    email: "info@geopetroleum.com",
    hours: "Mo-Fr 08:00-17:00 CST (24/7 Emergency Spill Response)",
  },
  serviceAreas: [
    "Houston, TX",
    "Dallas-Fort Worth, TX",
    "Austin, TX",
    "San Antonio, TX",
    "Texas Gulf Coast",
    "Southeast United States",
  ],
  memberships: [
    "Petroleum Equipment Institute (PEI)",
    "Texas Food & Fuel Association (TFFA)",
    "Greater Houston Retailers Cooperative Association (GHRA)",
  ],
};

const SERVICES_DATA = [
  {
    id: "environmental-risk-assessment",
    name: "Environmental Risk Assessment (Phase I & II ESA)",
    url: "https://www.geopetroleum.com/services/environmental-risk-assessment",
    standards: [
      "ASTM E1527-21",
      "ASTM E1903-19",
      "EPA 40 CFR Part 312 (AAI)",
      "TCEQ TRRP 30 TAC Chapter 350",
    ],
    summary:
      "Phase I and Phase II Environmental Site Assessments, subsurface soil and groundwater chromatography, UST/AST risk evaluations, and Corrective Action Plans (CAP) across Houston and Texas.",
  },
  {
    id: "environmental-compliance-solutions",
    name: "Environmental Compliance Solutions (TCEQ & EPA)",
    url: "https://www.geopetroleum.com/services/environmental-compliance-solutions",
    standards: [
      "TCEQ Title 30 TAC Chapter 334",
      "TCEQ Title 30 TAC Chapter 115",
      "EPA 40 CFR Part 280",
      "EPA 40 CFR Part 112 (SPCC)",
      "PEI RP1200",
      "NACE SP0285",
    ],
    summary:
      "Turnkey TCEQ and EPA regulatory compliance testing, Stage I/II vapor recovery testing, triennial hydrostatic sump and spill bucket testing, ATG calibration, SPCC engineering plans, and Notice of Violation (NOV) resolution.",
  },
  {
    id: "canopy-imaging-solutions",
    name: "Canopy Imaging Solutions",
    url: "https://www.geopetroleum.com/services/canopy-imaging-solutions",
    standards: [
      "ASTM E84 Class A",
      "AAMA 2605",
      "IESNA RP-33-99",
      "DLC Premium LED",
      "UL 1598",
    ],
    summary:
      "Custom commercial fuel station canopy design, structural steel fabrication, Kynar 500 ACM fascia cladding, flush-mount LED lighting retrofits, and turnkey major-brand reimaging.",
  },
  {
    id: "fuel-tank-manufacturing",
    name: "Fuel Tank Manufacturing (UST & AST)",
    url: "https://www.metalproductsusa.com/",
    standards: [
      "UL 142",
      "UL 2085",
      "STI Fireguard",
      "STI Flameshield",
      "UL 58",
      "UL 1316",
      "NFPA 30 / 30A",
    ],
    summary:
      "Precision fabrication of single-wall and double-wall steel Underground Storage Tanks (USTs) and Aboveground Storage Tanks (ASTs) in Houston, TX.",
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get("q")?.toLowerCase().trim() || "";
  const section = searchParams.get("section")?.toLowerCase().trim() || "all";

  const filteredGlossary = GLOSSARY_TERMS.filter((item) => {
    if (!query) return true;
    return (
      item.term.toLowerCase().includes(query) ||
      item.acronym.toLowerCase().includes(query) ||
      item.shortDefinition.toLowerCase().includes(query) ||
      item.fullDetails.toLowerCase().includes(query) ||
      item.standards.some((s) => s.toLowerCase().includes(query))
    );
  });

  const filteredBlogs = BLOG_POSTS.filter((post) => {
    if (!query) return true;
    return (
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query)
    );
  }).map((post) => ({
    slug: post.slug,
    title: post.title,
    url: `https://www.geopetroleum.com/blogs/${post.slug}`,
    date: post.date,
    author: post.author,
    authorRole: post.authorRole,
    authorLinkedIn: post.authorLinkedIn,
    category: post.category,
    excerpt: post.excerpt,
  }));

  const payload: Record<string, unknown> = {
    schemaVersion: "1.0",
    generatedAt: "2026-03-30T00:00:00.000Z",
    resources: {
      llmsTxt: "https://www.geopetroleum.com/llms.txt",
      llmsFullTxt: "https://www.geopetroleum.com/llms-full.txt",
      sitemapXml: "https://www.geopetroleum.com/sitemap.xml",
    },
  };

  if (section === "all" || section === "entity") {
    payload.entity = ENTITY_DATA;
  }
  if (section === "all" || section === "services") {
    payload.services = SERVICES_DATA;
  }
  if (section === "all" || section === "glossary") {
    payload.glossary = filteredGlossary;
  }
  if (section === "all" || section === "blogs") {
    payload.articles = filteredBlogs;
  }

  return NextResponse.json(payload, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
