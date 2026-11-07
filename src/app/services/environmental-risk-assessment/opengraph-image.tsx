import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt =
  "Environmental Risk Assessment (Phase I & II ESA) in Houston & Texas — Geo Petroleum";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "ASTM E1527-21 & E1903 Due Diligence",
    titleLine1: "ENVIRONMENTAL RISK",
    titleHighlight: "ASSESSMENT (PHASE I & II)",
    subtitle:
      "Soil & groundwater sampling, tank integrity evaluations, REC identification, and TCEQ TRRP corrective action planning across Texas.",
  });
}

