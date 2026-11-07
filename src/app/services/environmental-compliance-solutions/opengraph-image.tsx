import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt =
  "Environmental Compliance Solutions (TCEQ & EPA) in Houston, TX — Geo Petroleum";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "TCEQ Title 30 TAC 334 & EPA 40 CFR 280",
    titleLine1: "ENVIRONMENTAL",
    titleHighlight: "COMPLIANCE SOLUTIONS",
    subtitle:
      "UST/AST hydrostatic testing, Stage I/II vapor recovery, Veeder-Root ATG calibration, SPCC plans, and rapid NOV resolution.",
  });
}

