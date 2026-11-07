import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt =
  "Geo Petroleum Insights & Regulatory Guides — Houston, TX";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "Technical Insights & Regulatory Updates",
    titleLine1: "PETROLEUM & ENVIRONMENTAL",
    titleHighlight: "KNOWLEDGE HUB",
    subtitle:
      "Field-tested guides on TCEQ UST compliance, Phase I/II ESAs, UL-listed storage tanks, dispenser maintenance, and forecourt design.",
  });
}

