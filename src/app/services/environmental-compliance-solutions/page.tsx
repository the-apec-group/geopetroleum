import { Metadata } from "next";
import Hero_ECS from "@/components/sections/services/environmental-compliance-solutions/hero_ECS";
import Intro_ECS from "@/components/sections/services/environmental-compliance-solutions/intro_ECS";
import Services_ECS from "@/components/sections/services/environmental-compliance-solutions/services_ECS";
import ComplianceTable_ECS from "@/components/sections/services/environmental-compliance-solutions/complianceTable_ECS";
import Choose_ECS from "@/components/sections/services/environmental-compliance-solutions/choose_ECS";
import Testimonials_ECS from "@/components/sections/services/environmental-compliance-solutions/testimonials_ECS";
import FAQ_ECS from "@/components/sections/services/environmental-compliance-solutions/faq_ECS";
import CTASection from "@/components/cta";
import ECSSchema from "@/components/schema/ECSSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Environmental Compliance Solutions in Houston, TX | EPA & TCEQ Consulting",
  description:
    "Geo Petroleum provides environmental compliance solutions across Houston and Texas — including TCEQ & EPA permitting, tank testing, spill prevention, and site remediation for fuel retailers, industrial operators, and municipalities.",
  keywords: [
    "Environmental Compliance Solutions",
    "Environmental Consulting Houston TX",
    "TCEQ Compliance Services",
    "EPA Regulatory Permitting Texas",
    "UST and AST Tank Testing",
    "Spill Prevention and Response Plans",
    "Environmental Site Remediation Houston",
    "Petroleum Environmental Services Texas",
    "Geo Petroleum Compliance Division",
  ],
  alternates: {
    canonical:
      "https://www.geopetroleum.com/services/environmental-compliance-solutions",
  },
  openGraph: {
    title:
      "Environmental Compliance Solutions in Houston, TX | EPA & TCEQ Consulting | Geo Petroleum",
    description:
      "TCEQ & EPA permitting, UST/AST hydrostatic and vapor recovery testing, SPCC plans, and site remediation across Houston and Texas.",
    url: "https://www.geopetroleum.com/services/environmental-compliance-solutions",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Environmental Compliance Solutions in Houston, TX | EPA & TCEQ Consulting | Geo Petroleum",
    description:
      "TCEQ & EPA permitting, UST/AST hydrostatic and vapor recovery testing, SPCC plans, and site remediation across Houston and Texas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ECSPage() {
  return (
    <>
      <ECSSchema />
      <BreadcrumbSchema
        id="ecs-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          { name: "Services", item: "https://www.geopetroleum.com/services" },
          {
            name: "Environmental Compliance Solutions",
            item: "https://www.geopetroleum.com/services/environmental-compliance-solutions",
          },
        ]}
      />

      <main id="main-content" className="flex flex-col">
        <Hero_ECS />
        <Intro_ECS />
        <Services_ECS />
        <ComplianceTable_ECS />
        <Choose_ECS />
        <Testimonials_ECS />
        <FAQ_ECS />
        <CTASection />
      </main>
    </>
  );
}
