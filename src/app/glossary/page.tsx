import { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import GlossaryClient from "@/components/sections/glossary/GlossaryClient";
import GlossarySchema from "@/components/schema/GlossarySchema";
import { GLOSSARY_TERMS } from "@/data/glossary";

export const metadata: Metadata = {
  title: "Petroleum & Environmental Compliance Glossary",
  description:
    "Authoritative technical definitions and statutory explanations for underground storage tanks (USTs), aboveground storage tanks (ASTs), TCEQ Title 30 TAC regulations, SPCC plans, UL certifications, and commercial forecourt engineering.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.geopetroleum.com/glossary",
  },
  openGraph: {
    title: "Petroleum & Environmental Compliance Glossary | Geo Petroleum",
    description:
      "Authoritative technical definitions and statutory explanations for underground storage tanks (USTs), aboveground storage tanks (ASTs), TCEQ Title 30 TAC regulations, SPCC plans, and UL certifications.",
    url: "https://www.geopetroleum.com/glossary",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Petroleum & Environmental Compliance Glossary | Geo Petroleum",
    description:
      "Authoritative technical definitions and statutory explanations for underground storage tanks (USTs), aboveground storage tanks (ASTs), TCEQ Title 30 TAC regulations, SPCC plans, and UL certifications.",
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
    <div className="flex flex-col min-h-screen">
      <GlossarySchema terms={schemaTerms} />
      <Header />
      <main className="flex-1">
        <GlossaryClient />
      </main>
      <Footer />
    </div>
  );
}
