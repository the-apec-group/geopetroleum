import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt =
  "UL-Listed Fuel Tank Manufacturing & Installation (UL-142 & UL-2085) in Houston, TX — Geo Petroleum";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "UL 142 · UL 2085 Fireguard® · STI-P3®",
    titleLine1: "FUEL TANK",
    titleHighlight: "MANUFACTURING & INSTALL",
    subtitle:
      "Custom Houston-built AST & UST steel vessels (300–50,000 gal) with turnkey rigging, ATG integration, and TCEQ/SPCC registration.",
  });
}

