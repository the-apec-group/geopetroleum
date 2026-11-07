import { NextRequest, NextResponse } from "next/server";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { BLOG_POSTS } from "@/data/blogs";

const VALID_SECTIONS = new Set([
  "all",
  "entity",
  "services",
  "glossary",
  "blogs",
  "faqs",
]);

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
    name: "Fuel Tank Manufacturing & Turnkey Installation (UST & AST)",
    url: "https://www.geopetroleum.com/services/fuel-tank-manufacturing",
    partnerUrl: "https://www.metalproductsusa.com/",
    standards: [
      "UL 142",
      "UL 2085",
      "STI Fireguard",
      "STI Flameshield",
      "UL 58",
      "STI-P3",
      "NFPA 30 / 30A",
      "PEI RP100 / RP200",
    ],
    summary:
      "Precision Houston fabrication of single-wall and double-wall steel Underground Storage Tanks (USTs) and Aboveground Storage Tanks (ASTs) from 300 to 50,000 gallons by sister division Metal Products USA, with turnkey PEI-compliant rigging, piping, ATG integration, and TCEQ registration by Geo Petroleum.",
  },
];

const FAQS_DATA = [
  {
    category: "Environmental Risk Assessment",
    question:
      "What is the difference between a Phase I ESA and a Phase II ESA?",
    answer:
      "A Phase I ESA (ASTM E1527-21) is a non-invasive historical records review and visual site reconnaissance used to identify Recognized Environmental Conditions (RECs) and satisfy EPA All Appropriate Inquiries (AAI). A Phase II ESA (ASTM E1903) conducts intrusive Geoprobe soil borings and groundwater sampling to confirm or rule out petroleum or chemical contamination.",
  },
  {
    category: "Environmental Compliance",
    question:
      "What annual and triennial UST tests are mandated under TCEQ Title 30 TAC Chapter 334?",
    answer:
      "Texas UST operators must complete 30-day walkthrough inspections, annual Electronic Line Leak Detector (ELLD) 3.0 GPH testing, annual Automatic Tank Gauge (ATG) recertification, annual Stage I vapor recovery testing (in applicable counties), and triennial (36-month) hydrostatic spill bucket, containment sump, and cathodic protection testing.",
  },
  {
    category: "Fuel Tank Manufacturing",
    question:
      "What is the difference between a UL-142 tank and a UL-2085 Fireguard tank?",
    answer:
      "UL-142 certifies atmospheric steel aboveground tanks without thermal insulation, requiring full NFPA 30 setbacks or concrete dikes. UL-2085 STI Fireguard tanks include lightweight porous concrete insulation between double steel walls, passing a 2-hour 2,000°F furnace fire test, .30-06 ballistic resistance, and 12,000-lb vehicle impact testing for up to 50% smaller property setbacks without exterior concrete dikes.",
  },
  {
    category: "Canopy Imaging",
    question:
      "How much energy does a flush-mount LED gas station canopy retrofit save?",
    answer:
      "Upgrading legacy 320W–400W metal halide fixtures to DLC Premium IP65 flush-mount LED canopy luminaires reduces forecourt lighting electrical consumption by up to 65% while delivering 30+ foot-candles of uniform illumination compliant with IESNA RP-33-99.",
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get("q")?.toLowerCase().trim() || "";
  const section = searchParams.get("section")?.toLowerCase().trim() || "all";

  if (!VALID_SECTIONS.has(section)) {
    const message = `Unsupported section '${section}'.`;
    return NextResponse.json(
      {
        code: "invalid_section",
        message,
        error: message,
        resolution:
          "Pass section=all, entity, services, glossary, blogs, or faqs. Full schema at https://www.geopetroleum.com/openapi.json",
      },
      {
        status: 400,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      },
    );
  }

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

  const filteredFaqs = FAQS_DATA.filter((faq) => {
    if (!query) return true;
    return (
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.category.toLowerCase().includes(query)
    );
  });

  const payload: Record<string, unknown> = {
    schemaVersion: "1.1",
    generatedAt: "2026-08-14T00:00:00.000Z",
    resources: {
      llmsTxt: "https://www.geopetroleum.com/llms.txt",
      llmsFullTxt: "https://www.geopetroleum.com/llms-full.txt",
      openapiSpec: "https://www.geopetroleum.com/openapi.json",
      apiDocs: "https://www.geopetroleum.com/developers",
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
  if (section === "all" || section === "faqs") {
    payload.faqs = filteredFaqs;
  }

  return NextResponse.json(payload, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
