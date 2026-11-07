import { BLOG_POSTS } from "@/data/blogs";
import { GLOSSARY_TERMS } from "@/data/glossary";

/**
 * Determines whether an incoming HTTP Accept header explicitly prefers
 * `text/markdown` (or `text/x-markdown`) over `text/html`.
 */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes("text/markdown") && !lower.includes("text/x-markdown")) {
    return false;
  }

  let markdownQ = -1;
  let htmlQ = -1;

  for (const part of lower.split(",")) {
    const segments = part.trim().split(";").map((s) => s.trim());
    const mediaType = segments[0];
    let q = 1.0;
    for (let i = 1; i < segments.length; i++) {
      if (segments[i].startsWith("q=")) {
        const parsed = Number.parseFloat(segments[i].slice(2));
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (mediaType === "text/markdown" || mediaType === "text/x-markdown") {
      markdownQ = Math.max(markdownQ, q);
    } else if (mediaType === "text/html" || mediaType === "application/xhtml+xml") {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return markdownQ > 0 && markdownQ >= htmlQ;
}

const STATIC_MARKDOWN_PAGES: Record<string, string> = {
  "/": `# Geo Petroleum — Environmental & Petroleum Solutions in Houston, TX

Geo Petroleum (founded in 1990, headquartered at **5050 N Sam Houston Pkwy W, Suite #300, Houston, TX 77086**, and an operating company of **The APEC Group**) delivers turnkey environmental engineering, regulatory compliance, UL-listed fuel tank manufacturing, and retail fuel canopy imaging across Texas and the Southeast United States.

## Core Services
- [All Services Overview](https://www.geopetroleum.com/services)
- [Environmental Risk Assessment (Phase I & II ESA)](https://www.geopetroleum.com/services/environmental-risk-assessment): ASTM E1527-21 Phase I & ASTM E1903 Phase II ESAs, subsurface soil/groundwater testing, and TCEQ TRRP closure.
- [Environmental Compliance Solutions (TCEQ & EPA)](https://www.geopetroleum.com/services/environmental-compliance-solutions): TCEQ Title 30 TAC Chapter 334 testing, Stage I/II vapor recovery, triennial hydrostatic sump/spill bucket testing, ATG recertification, SPCC plans, and NOV resolution.
- [Canopy Imaging Solutions](https://www.geopetroleum.com/services/canopy-imaging-solutions): Structural steel canopy fabrication, Kynar 500 ACM fascia branding, and DLC Premium flush-mount LED lighting retrofits.
- [Fuel Tank Manufacturing & Installation](https://www.geopetroleum.com/services/fuel-tank-manufacturing): UL-142, UL-2085 STI Fireguard, STI Flameshield, and STI-P3 AST/UST storage tanks (300–50,000 gallons) fabricated in Houston by sister division Metal Products USA and turnkey installed by Geo Petroleum.

## Technical & Developer Resources
- [Compliance Glossary](https://www.geopetroleum.com/glossary)
- [Technical Insights & Blog](https://www.geopetroleum.com/blogs)
- [API & AI Integration Documentation](https://www.geopetroleum.com/developers)
- [Structured Knowledge API (/api/llm)](https://www.geopetroleum.com/api/llm)
- [OpenAPI 3.1 Specification (/openapi.json)](https://www.geopetroleum.com/openapi.json)
- [LLM Summary (/llms.txt)](https://www.geopetroleum.com/llms.txt)
- [Full Technical Corpus (/llms-full.txt)](https://www.geopetroleum.com/llms-full.txt)

## Contact Houston Headquarters
- **Address:** 5050 N Sam Houston Pkwy W, Suite #300, Houston, TX 77086
- **Phone:** 844-GEO-4040 (+1-844-436-4040)
- **Email:** info@geopetroleum.com
- **Web Inquiry:** [Contact Geo Petroleum](https://www.geopetroleum.com/contact)
`,

  "/services": `# Petroleum & Environmental Services — Geo Petroleum

Turnkey environmental consulting, regulatory compliance testing, UL-listed tank manufacturing, and forecourt canopy engineering across Houston, Texas, and the Southeast.

1. **[Environmental Risk Assessment](https://www.geopetroleum.com/services/environmental-risk-assessment)** — ASTM E1527-21 Phase I & ASTM E1903 Phase II ESAs, soil/groundwater chromatography, and remediation.
2. **[Environmental Compliance Solutions](https://www.geopetroleum.com/services/environmental-compliance-solutions)** — TCEQ Title 30 TAC Chapter 334 & EPA 40 CFR 280/112 testing, Stage I vapor recovery, hydrostatic testing, ATG calibration, and SPCC plans.
3. **[Canopy Imaging Solutions](https://www.geopetroleum.com/services/canopy-imaging-solutions)** — Custom retail fuel canopies, ACM fascia cladding, major-brand reimaging, and IP65 LED retrofits.
4. **[Fuel Tank Manufacturing & Installation](https://www.geopetroleum.com/services/fuel-tank-manufacturing)** — UL-142, UL-2085 Fireguard, Flameshield, and STI-P3 AST/UST vessels fabricated in Houston by Metal Products USA and installed by Geo Petroleum.

Request a project estimate at [https://www.geopetroleum.com/contact](https://www.geopetroleum.com/contact) or call **844-GEO-4040**.
`,

  "/services/environmental-risk-assessment": `# Environmental Risk Assessment (Phase I & II ESA) — Geo Petroleum

ASTM E1527-21 Phase I Environmental Site Assessments, ASTM E1903 Phase II subsurface soil & groundwater investigations, and Phase III remediation across Houston and Texas.

- **Standards:** ASTM E1527-21, ASTM E1903-19, EPA 40 CFR Part 312 (All Appropriate Inquiries), TCEQ TRRP (30 TAC Chapter 350).
- **Deliverables:** Recognized Environmental Condition (REC) screening, Geoprobe soil borings, groundwater monitoring wells, BTEX/TPH/MTBE lab analysis, and Corrective Action Plans (CAP).
- **Contact:** [Request an ESA Consultation](https://www.geopetroleum.com/contact) · 844-GEO-4040
`,

  "/services/environmental-compliance-solutions": `# Environmental Compliance Solutions (TCEQ & EPA) — Geo Petroleum

Full-service UST & AST environmental compliance testing, permitting, and 24/7 spill response across Houston and Texas.

- **Standards:** TCEQ Title 30 TAC Chapter 334, 30 TAC Chapter 115, EPA 40 CFR Part 280 & Part 112 (SPCC), PEI RP1200, NACE SP0285.
- **Core Testing:** Annual Electronic Line Leak Detector (ELLD) testing, Stage I vapor recovery pressure decay, triennial hydrostatic spill bucket & containment sump testing, Veeder-Root ATG recertification, cathodic protection surveys, and TCEQ Notice of Violation (NOV) resolution.
- **Contact:** [Schedule Compliance Testing](https://www.geopetroleum.com/contact) · 844-GEO-4040
`,

  "/services/canopy-imaging-solutions": `# Canopy Imaging Solutions — Geo Petroleum

Custom fuel station canopy structural fabrication, Kynar 500 ACM fascia cladding, major oil brand conversions, and DLC-listed flush-mount LED forecourt lighting retrofits.

- **Standards:** ASTM E84 Class A fire-rated ACM, AAMA 2605 fluoropolymer coatings, 140+ MPH Gulf Coast wind-load engineering, IESNA RP-33-99 forecourt illumination, UL 1598.
- **Brands Supported:** Shell, ExxonMobil, Chevron, Texaco, Valero, Phillips 66, 76, Sunoco, and independent C-store brands.
- **Contact:** [Request a Canopy Quote](https://www.geopetroleum.com/contact) · 844-GEO-4040
`,

  "/services/fuel-tank-manufacturing": `# UL-Listed Fuel Tank Manufacturing & Installation — Geo Petroleum

Custom aboveground (AST) and underground (UST) steel storage tanks fabricated in Houston, TX by sister division **Metal Products USA** and turnkey installed to EPA & TCEQ standards by **Geo Petroleum**.

- **Standards:** UL-142, UL-2085, STI Fireguard (2-hour 2,000°F furnace fire rated), STI Flameshield, UL-58, STI-P3, NFPA 30 / 30A, PEI RP100 / RP200.
- **Capacities:** 300 to 50,000 gallons in single-wall, double-wall, and multi-compartment configurations with skids, saddles, OSHA stairs, STPs, and Veeder-Root ATG integration.
- **Contact:** [Request a Tank Quote](https://www.geopetroleum.com/contact) · [Metal Products USA](https://www.metalproductsusa.com/) · 844-GEO-4040
`,

  "/contact": `# Contact Geo Petroleum — Houston Headquarters

- **Headquarters:** 5050 N Sam Houston Pkwy W, Suite #300, Houston, TX 77086
- **Toll-Free Phone:** 844-GEO-4040 (+1-844-436-4040)
- **Email:** info@geopetroleum.com
- **Business Hours:** Monday–Friday, 8:00 AM – 5:00 PM CST (24/7 Emergency Spill Response)
- **Programmatic Inquiry Endpoint:** \`POST https://www.geopetroleum.com/api/contact\` (documented at [/openapi.json](https://www.geopetroleum.com/openapi.json))
`,

  "/careers": `# Careers at Geo Petroleum — Houston, TX

Join Geo Petroleum's team of environmental geologists, TCEQ compliance technicians, canopy installers, and tank manufacturing specialists in Houston, Texas.

- **Open Roles:** Petroleum Service Technician, Environmental Compliance Specialist, Canopy Fabrication & Installation Crew, Tank Manufacturing Welder / Fitter, Project Estimator / Coordinator.
- **Apply Online:** [https://www.geopetroleum.com/careers](https://www.geopetroleum.com/careers)
`,

  "/privacy-policy": `# Privacy Policy — Geo Petroleum

Geo Petroleum respects visitor privacy and uses submitted contact and career application information solely to respond to business inquiries, project estimates, and employment applications. Full policy HTML is available at [https://www.geopetroleum.com/privacy-policy](https://www.geopetroleum.com/privacy-policy).
`,

  "/terms-of-use": `# Terms of Use — Geo Petroleum

Use of [https://www.geopetroleum.com](https://www.geopetroleum.com) and its technical documentation is subject to Geo Petroleum's corporate terms of use. Full terms HTML is available at [https://www.geopetroleum.com/terms-of-use](https://www.geopetroleum.com/terms-of-use).
`,

  "/developers": `# Geo Petroleum API & AI Agent Documentation

Geo Petroleum provides public, unauthenticated JSON and Markdown endpoints so AI coding assistants, procurement agents, and RAG systems can query verified environmental regulations, tank specifications, and corporate service capabilities.

## Authentication & Rate Limits
- **Authentication:** None required for read-only endpoints (\`/api/llm\`, \`/openapi.json\`, \`/llms.txt\`, \`/llms-full.txt\`).
- **Rate Limits:** Read endpoints allow standard caching (\`s-maxage=3600\`). Write endpoints (\`POST /api/contact\`, \`POST /api/careers\`) enforce 3 requests per 60 seconds per IP.

## Endpoints
1. **OpenAPI 3.1 Spec:** \`GET https://www.geopetroleum.com/openapi.json\`
2. **Structured Knowledge API:** \`GET https://www.geopetroleum.com/api/llm?section=all&q=ul-2085\`
3. **Contact Inquiry Submission:** \`POST https://www.geopetroleum.com/api/contact\`
4. **LLM Context Indexes:** [https://www.geopetroleum.com/llms.txt](https://www.geopetroleum.com/llms.txt) and [https://www.geopetroleum.com/llms-full.txt](https://www.geopetroleum.com/llms-full.txt)
`,
};

export function renderRouteMarkdown(pathname: string): {
  status: 200 | 404;
  body: string;
} {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  if (STATIC_MARKDOWN_PAGES[normalized]) {
    return { status: 200, body: STATIC_MARKDOWN_PAGES[normalized] };
  }

  if (normalized === "/glossary") {
    const lines = [
      "# Petroleum & Environmental Compliance Glossary — Geo Petroleum",
      "",
      "Authoritative definitions for UST/AST storage tanks, TCEQ Title 30 TAC Chapter 334, EPA SPCC, ASTM ESAs, and canopy engineering.",
      "",
      ...GLOSSARY_TERMS.map(
        (t) =>
          `## ${t.term} (${t.acronym})\n- **Category:** ${t.category}\n- **Standards:** ${t.standards.join(", ")}\n- **Summary:** ${t.shortDefinition}\n`,
      ),
    ];
    return { status: 200, body: lines.join("\n") };
  }

  if (normalized === "/blogs") {
    const lines = [
      "# Geo Petroleum Technical Insights & Regulatory Guides",
      "",
      ...BLOG_POSTS.map(
        (p) =>
          `- **[${p.title}](https://www.geopetroleum.com/blogs/${p.slug})** (${p.date} · ${p.category}) — ${p.excerpt}`,
      ),
      "",
    ];
    return { status: 200, body: lines.join("\n") };
  }

  if (normalized.startsWith("/blogs/")) {
    const slug = normalized.slice("/blogs/".length);
    const post = BLOG_POSTS.find((p) => p.slug === slug);
    if (post) {
      return {
        status: 200,
        body: `# ${post.title}\n\n- **Published:** ${post.date}\n- **Author:** ${post.author} (${post.authorRole})\n- **Category:** ${post.category}\n- **Canonical URL:** https://www.geopetroleum.com/blogs/${post.slug}\n\n> ${post.excerpt}\n\nFor the complete article and structured data, visit https://www.geopetroleum.com/blogs/${post.slug} or query \`https://www.geopetroleum.com/api/llm?section=blogs&q=${encodeURIComponent(slug)}\`.\n`,
      };
    }
  }

  return {
    status: 404,
    body: `# 404 Not Found — Geo Petroleum

The requested path \`${pathname}\` does not exist on \`www.geopetroleum.com\`.

## Helpful Machine-Readable & Navigation Links
- **LLM Summary & Agent Instructions:** [https://www.geopetroleum.com/llms.txt](https://www.geopetroleum.com/llms.txt)
- **API & Developer Documentation:** [https://www.geopetroleum.com/developers](https://www.geopetroleum.com/developers)
- **OpenAPI 3.1 Specification:** [https://www.geopetroleum.com/openapi.json](https://www.geopetroleum.com/openapi.json)
- **XML Sitemap:** [https://www.geopetroleum.com/sitemap.xml](https://www.geopetroleum.com/sitemap.xml)
- **Services Overview:** [https://www.geopetroleum.com/services](https://www.geopetroleum.com/services)
`,
  };
}

