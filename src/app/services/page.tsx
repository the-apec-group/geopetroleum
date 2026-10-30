import { Metadata } from "next";
import Hero_Services from "@/components/sections/services/main/hero_services";
import Intro_Services from "@/components/sections/services/main/intro_services";
import Services_Services from "@/components/sections/services/main/services_services";
import Testimonials_Services from "@/components/sections/services/main/testimonials_services";
import FAQ_Services from "@/components/sections/services/main/faq_services";
import CTASection from "@/components/cta";
import ServicesSchema from "@/components/schema/ServicesSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Petroleum & Environmental Services in Houston, TX | Compliance, Tanks & Canopies",
  description:
    "Geo Petroleum delivers comprehensive petroleum and environmental services across Houston and Texas — including environmental risk assessments, TCEQ compliance, canopy imaging, and custom fuel tank manufacturing.",
  keywords: [
    "Petroleum Services in Texas",
    "Environmental Services Houston TX",
    "Environmental Risk Assessment",
    "Environmental Compliance Solutions",
    "Canopy Imaging Solutions",
    "Fuel Tank Manufacturing",
    "TCEQ Compliance Services",
    "EPA Regulations Texas",
    "Geo Petroleum",
  ],
  alternates: {
    canonical: "https://www.geopetroleum.com/services",
  },
  openGraph: {
    title:
      "Petroleum & Environmental Services in Houston, TX | Geo Petroleum",
    description:
      "Environmental risk assessments, TCEQ & EPA compliance solutions, UL-listed fuel tank manufacturing, and custom canopy imaging across Texas.",
    url: "https://www.geopetroleum.com/services",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Petroleum & Environmental Services in Houston, TX | Geo Petroleum",
    description:
      "Environmental risk assessments, TCEQ & EPA compliance solutions, UL-listed fuel tank manufacturing, and custom canopy imaging across Texas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesSchema />
      <BreadcrumbSchema
        id="services-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          { name: "Services", item: "https://www.geopetroleum.com/services" },
        ]}
      />

      <main id="main-content" className="flex flex-col">
        <Hero_Services />
        <Intro_Services />
        <Services_Services />
        <Testimonials_Services />
        <FAQ_Services />
        <CTASection />
      </main>
    </>
  );
}
