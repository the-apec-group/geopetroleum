import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt =
  "Petroleum & Environmental Compliance Glossary — Geo Petroleum";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "Technical Engineering Reference",
    titleLine1: "PETROLEUM & TCEQ",
    titleHighlight: "COMPLIANCE GLOSSARY",
    subtitle:
      "Authoritative definitions & engineering standards for UST, AST, TCEQ 334, SPCC, UL-142, UL-2085 Fireguard, Phase I/II ESA & ATG.",
  });
}

