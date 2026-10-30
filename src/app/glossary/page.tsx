import type { Metadata } from "next";
import GlossarySchema from "@/components/schema/GlossarySchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import GlossaryClient from "@/components/sections/glossary/GlossaryClient";
import { GLOSSARY_TERMS } from "@/data/glossary";

export const metadata: Metadata = {
  title:
    "Petroleum & Environmental Compliance Glossary (UST, AST, TCEQ, SPCC)",
  description:
    "Comprehensive technical glossary of Texas petroleum and environmental compliance terms: UST, AST, TCEQ TAC Chapter 334, SPCC Plan, UL 142, UL 2085, Fireguard, Phase I & II ESA, Stage I/II Vapor Recovery, and ATG.",
  keywords: [
    "UST definition",
    "AST fuel tank definition",
    "TCEQ Title 30 TAC Chapter 334",
    "SPCC Plan requirements Texas",
    "UL 142 vs UL 2085",
    "Fireguard vs Flameshield",
    "Phase I ESA vs Phase II ESA",
    "Recognized Environmental Condition REC",
    "Stage I Vapor Recovery Texas",
    "Automatic Tank Gauge ATG",
    "Petroleum compliance glossary",
  ],
  alternates: {
    canonical: "https://www.geopetroleum.com/glossary",
  },
  openGraph: {
    title:
      "Petroleum & Environmental Compliance Glossary | Geo Petroleum (Houston, TX)",
    description:
      "Authoritative definitions for UST, AST, TCEQ Chapter 334, SPCC Plans, UL 142/2085, Fireguard, Phase I/II ESAs, and forecourt engineering standards.",
    url: "https://www.geopetroleum.com/glossary",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Petroleum & Environmental Compliance Glossary | Geo Petroleum (Houston, TX)",
    description:
      "Authoritative definitions for UST, AST, TCEQ Chapter 334, SPCC Plans, UL 142/2085, Fireguard, Phase I/II ESAs, and forecourt engineering standards.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function GlossaryPage() {
  const schemaTerms = GLOSSARY_TERMS.map((t) => ({
    name: t.term,
    termCode: t.acronym,
    description: t.shortDefinition,
    category: t.category,
  }));

  return (
    <main id="main-content">
      <GlossarySchema terms={schemaTerms} />
      <BreadcrumbSchema
        id="glossary-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          {
            name: "Compliance Glossary",
            item: "https://www.geopetroleum.com/glossary",
          },
        ]}
      />
      <GlossaryClient />
    </main>
  );
}
