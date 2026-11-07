import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt =
  "Commercial Gas Station Canopy Imaging & LED Retrofits — Geo Petroleum";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "Forecourt Architecture & Brand Conversions",
    titleLine1: "CANOPY IMAGING",
    titleHighlight: "& LED RETROFIT SOLUTIONS",
    subtitle:
      "Structural steel fabrication, hurricane-rated Kynar 500 ACM fascia cladding, and high-output flush-mount LED lighting across Texas.",
  });
}

