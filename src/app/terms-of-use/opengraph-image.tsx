import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt = "Terms of Use — Geo Petroleum";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "Legal & Website Governance",
    titleLine1: "TERMS OF",
    titleHighlight: "USE",
    subtitle:
      "Terms and conditions governing access to Geo Petroleum digital resources, technical guides, and inquiry portals.",
  });
}

