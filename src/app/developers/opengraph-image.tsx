import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt =
  "Geo Petroleum API & AI Agent Documentation — OpenAPI 3.1, /api/llm & llms.txt";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "OpenAPI 3.1 · /api/llm · Markdown Negotiation",
    titleLine1: "API & AI AGENT",
    titleHighlight: "DOCUMENTATION",
    subtitle:
      "Public machine-readable endpoints for TCEQ Chapter 334 compliance rules, UL-142/UL-2085 tank specs, and ASTM ESA reference data.",
  });
}

