import { Metadata } from "next";
import Hero_CIS from "@/components/sections/services/canopy-imaging-solutions/hero_CIS";
import Intro_CIS from "@/components/sections/services/canopy-imaging-solutions/intro_CIS";
import Services_CIS from "@/components/sections/services/canopy-imaging-solutions/services_CIS";
import Choose_CIS from "@/components/sections/services/canopy-imaging-solutions/choose_CIS";
import Testimonials_CIS from "@/components/sections/services/canopy-imaging-solutions/testimonials_CIS";
import FAQ_CIS from "@/components/sections/services/canopy-imaging-solutions/faq_CIS";
import CTASection from "@/components/cta";
import CISSchema from "@/components/schema/CISSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Canopy Imaging Solutions in Houston, TX | Gas Station Branding & Design",
  description:
    "Geo Petroleum designs, fabricates, and installs custom fuel station canopies across Houston, Texas, and the Southeast. Enhance brand visibility, safety, and curb appeal with our durable, weather-resistant canopy imaging solutions.",
  keywords: [
    "Canopy Imaging Solutions",
    "Gas Station Canopy Design",
    "Fuel Station Branding Texas",
    "LED Canopy Lighting Houston",
    "Custom Canopy Fabrication",
    "Canopy Refurbishment Services",
    "Retail Fuel Station Canopies",
    "Canopy Installation Houston TX",
    "Geo Petroleum Canopy Division",
  ],
  alternates: {
    canonical:
      "https://www.geopetroleum.com/services/canopy-imaging-solutions",
  },
  openGraph: {
    title:
      "Canopy Imaging Solutions in Houston, TX | Gas Station Branding & Design | Geo Petroleum",
    description:
      "Custom fuel station canopy design, ACM fascia fabrication, LED canopy retrofits, and turnkey forecourt installation across Houston, Texas, and the Southeast.",
    url: "https://www.geopetroleum.com/services/canopy-imaging-solutions",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Canopy Imaging Solutions in Houston, TX | Gas Station Branding & Design | Geo Petroleum",
    description:
      "Custom fuel station canopy design, ACM fascia fabrication, LED canopy retrofits, and turnkey forecourt installation across Texas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CISPage() {
  return (
    <>
      <CISSchema />
      <BreadcrumbSchema
        id="cis-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          { name: "Services", item: "https://www.geopetroleum.com/services" },
          {
            name: "Canopy Imaging Solutions",
            item: "https://www.geopetroleum.com/services/canopy-imaging-solutions",
          },
        ]}
      />

      <main id="main-content" className="flex flex-col">
        <Hero_CIS />
        <Intro_CIS />
        <Services_CIS />
        <Choose_CIS />
        <Testimonials_CIS />
        <FAQ_CIS />
        <CTASection />
      </main>
    </>
  );
}
