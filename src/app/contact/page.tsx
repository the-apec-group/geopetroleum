import { Metadata } from "next";
import Hero_Contact from "./sections/hero_contact";
import Intro_Contact from "./sections/intro_contact";
import Overview_Contact from "./sections/overview_contact";
import OfficeProcess_Contact from "./sections/officeProcess_contact";
import Choose_Contact from "./sections/choose_contact";
import CTASection from "@/components/cta";
import ContactSchema from "@/components/schema/ContactSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Geo Petroleum | Houston, TX Petroleum Experts",
  },
  description:
    "Contact Geo Petroleum for TCEQ environmental compliance, Phase I & II ESAs, canopy imaging, and UL-listed fuel tank manufacturing in Houston, TX.",
  keywords: [
    "Contact Geo Petroleum",
    "Petroleum Services Houston TX",
    "Environmental Compliance Texas",
    "Fuel Tank Manufacturing Contact",
    "Canopy Imaging Quote",
    "TCEQ Compliance Consultation",
    "Environmental Risk Assessment Houston",
    "Petroleum Equipment Supplier Texas",
  ],
  alternates: {
    canonical: "https://www.geopetroleum.com/contact",
  },
  openGraph: {
    title:
      "Contact Geo Petroleum | Environmental & Petroleum Experts in Houston, TX",
    description:
      "Request a consultation or quote from Geo Petroleum for TCEQ compliance, Phase I/II ESAs, UL-listed storage tanks, and gas station canopy imaging.",
    url: "https://www.geopetroleum.com/contact",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Contact Geo Petroleum | Environmental & Petroleum Experts in Houston, TX",
    description:
      "Call 844-GEO-4040 or message our Houston headquarters for environmental compliance, risk assessments, and petroleum infrastructure services.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactSchema />
      <BreadcrumbSchema
        id="contact-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          { name: "Contact Us", item: "https://www.geopetroleum.com/contact" },
        ]}
      />

      <main id="main-content" className="flex flex-col">
        <Hero_Contact />
        <Intro_Contact />
        <Overview_Contact />
        <OfficeProcess_Contact />
        <Choose_Contact />
        <CTASection />
      </main>
    </>
  );
}
