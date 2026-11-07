import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt =
  "Geo Petroleum Services — Compliance, Risk Assessment, Tanks & Canopies";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "Turnkey Petroleum & Environmental Services",
    titleLine1: "FULL-SPECTRUM SITE",
    titleHighlight: "COMPLIANCE & ENGINEERING",
    subtitle:
      "Phase I & II ESAs, TCEQ & EPA Tank Testing, UL-142 / UL-2085 Storage Tank Manufacturing, and Commercial Canopy Imaging.",
  });
}

