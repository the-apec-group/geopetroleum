import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt =
  "Careers at Geo Petroleum — Environmental & Petroleum Jobs in Houston, TX";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "Join Our Houston & Texas Field Teams",
    titleLine1: "BUILD YOUR CAREER AT",
    titleHighlight: "GEO PETROLEUM",
    subtitle:
      "Now hiring UST compliance specialists, petroleum service technicians, canopy installation crews, and certified tank fabricators.",
  });
}

