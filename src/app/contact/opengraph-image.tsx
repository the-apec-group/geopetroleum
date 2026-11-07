import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";

export const alt =
  "Contact Geo Petroleum — Request a Quote or 24/7 Spill Response";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderGeoOgCard({
    eyebrow: "24/7 Emergency Response & Project Estimates",
    titleLine1: "CONTACT OUR HOUSTON",
    titleHighlight: "ENGINEERING TEAM",
    subtitle:
      "5050 N Sam Houston Pkwy W, Suite #300, Houston, TX 77086 • Call 844-GEO-4040 for compliance, tanks, ESAs, and canopy quotes.",
  });
}

