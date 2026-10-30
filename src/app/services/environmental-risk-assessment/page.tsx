import { Metadata } from "next";
import Hero_ERA from "@/components/sections/services/environmental-risk-assessment/hero_ERA";
import Intro_ERA from "@/components/sections/services/environmental-risk-assessment/intro_ERA";
import Services_ERA from "@/components/sections/services/environmental-risk-assessment/services_ERA";
import Phases_ERA from "@/components/sections/services/environmental-risk-assessment/phases_ERA";
import Choose_ERA from "@/components/sections/services/environmental-risk-assessment/choose_ERA";
import Testimonials_ERA from "@/components/sections/services/environmental-risk-assessment/testimonials_ERA";
import FAQ_ERA from "@/components/sections/services/environmental-risk-assessment/faq_ERA";
import CTASection from "@/components/cta";
import ERASchema from "@/components/schema/ERASchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Environmental Risk Assessment in Houston, TX | Phase I & II ESA Experts",
  description:
    "Geo Petroleum provides environmental risk assessments across Houston and Texas — including Phase I & II ESAs, soil and groundwater testing, tank evaluations, and TCEQ compliance reporting.",
  keywords: [
    "Environmental Risk Assessment Houston TX",
    "Phase I Environmental Site Assessment Texas",
    "Phase II ESA Houston",
    "Soil and Groundwater Testing Texas",
    "Environmental Due Diligence Houston",
    "UST and AST Risk Evaluation",
    "TCEQ Environmental Consulting",
    "EPA Compliance Reporting Texas",
    "Geo Petroleum Environmental Services",
  ],
  alternates: {
    canonical:
      "https://www.geopetroleum.com/services/environmental-risk-assessment",
  },
  openGraph: {
    title:
      "Environmental Risk Assessment in Houston, TX | Phase I & II ESA Experts | Geo Petroleum",
    description:
      "ASTM E1527 Phase I & Phase II Environmental Site Assessments (ESAs), soil and groundwater sampling, and TCEQ compliance reporting across Houston and Texas.",
    url: "https://www.geopetroleum.com/services/environmental-risk-assessment",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Environmental Risk Assessment in Houston, TX | Phase I & II ESA Experts | Geo Petroleum",
    description:
      "ASTM E1527 Phase I & Phase II Environmental Site Assessments (ESAs), soil and groundwater sampling, and TCEQ compliance reporting across Houston and Texas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ERAPage() {
  return (
    <>
      <ERASchema />
      <BreadcrumbSchema
        id="era-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          { name: "Services", item: "https://www.geopetroleum.com/services" },
          {
            name: "Environmental Risk Assessment",
            item: "https://www.geopetroleum.com/services/environmental-risk-assessment",
          },
        ]}
      />

      <main id="main-content" className="flex flex-col">
        <Hero_ERA />
        <Intro_ERA />
        <Services_ERA />
        <Phases_ERA />
        <Choose_ERA />
        <Testimonials_ERA />
        <FAQ_ERA />
        <CTASection />
      </main>
    </>
  );
}
