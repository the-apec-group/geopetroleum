import { Metadata } from "next";
import Hero_Careers from "./sections/hero_careers";
import Intro_Careers from "./sections/intro_careers";
import WhyWork_Careers from "./sections/whyWork_careers";
import Jobs_Careers from "./sections/jobs_careers";
import Benefits_Careers from "./sections/benefits_careers";
import Careers_Careers from "./sections/careers_careers";
import FAQ_Careers from "./sections/faq_careers";
import CTASection from "@/components/cta";
import CareersSchema from "@/components/schema/CareersSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Careers at Geo Petroleum | Join Our Houston & Texas Team",
  description:
    "Build a rewarding career with Geo Petroleum in Houston, TX. Explore openings in environmental compliance, fuel tank manufacturing, and canopy imaging across Texas.",
  keywords: [
    "Geo Petroleum Careers",
    "Jobs in Petroleum Industry Texas",
    "Environmental Compliance Jobs Houston TX",
    "Tank Manufacturing Jobs Texas",
    "Canopy Installation Careers",
    "Field Technician Jobs Houston",
    "Project Manager Jobs Petroleum",
    "Environmental Consultant Careers Texas",
  ],
  alternates: {
    canonical: "https://www.geopetroleum.com/careers",
  },
  openGraph: {
    title: "Careers at Geo Petroleum | Join Our Houston & Texas Team",
    description:
      "Build a rewarding career with Geo Petroleum in Houston, TX. Explore openings in environmental compliance, fuel tank manufacturing, and canopy imaging across Texas.",
    url: "https://www.geopetroleum.com/careers",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Geo Petroleum | Join Our Houston & Texas Team",
    description:
      "Explore job openings in environmental compliance, UST/AST installation, tank manufacturing, and canopy imaging across Texas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CareersPage() {
  return (
    <>
      <CareersSchema />
      <BreadcrumbSchema
        id="careers-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          { name: "Careers", item: "https://www.geopetroleum.com/careers" },
        ]}
      />

      <main id="main-content" className="flex flex-col">
        <Hero_Careers />
        <Intro_Careers />
        <WhyWork_Careers />
        <Jobs_Careers />
        <Benefits_Careers />
        <Careers_Careers />
        <FAQ_Careers />
        <CTASection />
      </main>
    </>
  );
}
