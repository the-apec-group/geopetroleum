import { Metadata } from "next";
import Hero_FTM from "@/components/sections/services/fuel-tank-manufacturing/hero_FTM";
import Intro_FTM from "@/components/sections/services/fuel-tank-manufacturing/intro_FTM";
import Services_FTM from "@/components/sections/services/fuel-tank-manufacturing/services_FTM";
import SpecsTable_FTM from "@/components/sections/services/fuel-tank-manufacturing/specsTable_FTM";
import Choose_FTM from "@/components/sections/services/fuel-tank-manufacturing/choose_FTM";
import Testimonials_FTM from "@/components/sections/services/fuel-tank-manufacturing/testimonials_FTM";
import FAQ_FTM from "@/components/sections/services/fuel-tank-manufacturing/faq_FTM";
import CTASection from "@/components/cta";
import FTMSchema from "@/components/schema/FTMSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "UL-Listed Fuel Tank Manufacturing & Installation in Houston, TX | UL-142 & UL-2085",
  description:
    "Custom UL-142, UL-2085 STI Fireguard®, Flameshield®, and STI-P3® aboveground & underground fuel storage tanks fabricated in Houston by Metal Products USA and turnkey installed to EPA & TCEQ standards by Geo Petroleum.",
  keywords: [
    "Fuel Tank Manufacturing Houston TX",
    "UL 142 Aboveground Storage Tanks Texas",
    "UL 2085 Fireguard Tanks Houston",
    "STI Flameshield Tanks",
    "STI-P3 Underground Storage Tanks",
    "Commercial Diesel Fuel Tank Installation",
    "Metal Products USA Fuel Tanks",
    "TCEQ Tank Registration and Installation",
    "Generator Belly and Day Tanks Texas",
  ],
  alternates: {
    canonical: "https://www.geopetroleum.com/services/fuel-tank-manufacturing",
  },
  openGraph: {
    title:
      "UL-Listed Fuel Tank Manufacturing & Installation in Houston, TX | Geo Petroleum",
    description:
      "Single-source fabrication and PEI-compliant installation of UL-142, UL-2085 Fireguard®, Flameshield®, and STI-P3® storage tanks across Texas and the Southeast.",
    url: "https://www.geopetroleum.com/services/fuel-tank-manufacturing",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "UL-Listed Fuel Tank Manufacturing & Installation in Houston, TX | Geo Petroleum",
    description:
      "Custom UL-142, UL-2085 Fireguard®, and STI-P3® AST/UST storage tanks built in Houston and turnkey installed across Texas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function FTMPage() {
  return (
    <>
      <FTMSchema />
      <BreadcrumbSchema
        id="ftm-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          { name: "Services", item: "https://www.geopetroleum.com/services" },
          {
            name: "Fuel Tank Manufacturing",
            item: "https://www.geopetroleum.com/services/fuel-tank-manufacturing",
          },
        ]}
      />

      <main id="main-content" className="flex flex-col">
        <Hero_FTM />
        <Intro_FTM />
        <Services_FTM />
        <SpecsTable_FTM />
        <Choose_FTM />
        <Testimonials_FTM />
        <FAQ_FTM />
        <CTASection />
      </main>
    </>
  );
}

