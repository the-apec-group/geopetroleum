import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt = "Privacy Policy — Geo Petroleum";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "Corporate Governance & Data Protection",
    titleLine1: "PRIVACY",
    titleHighlight: "POLICY",
    subtitle:
      "How Geo Petroleum collects, safeguards, and processes commercial inquiry and recruitment information.",
  });
}

