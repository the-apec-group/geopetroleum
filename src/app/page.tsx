import { Metadata } from "next";
import Core_Home from "@/components/sections/home/core_home";
import Expertise_Home from "@/components/sections/home/expertise_home";
import FAQ_Home from "@/components/sections/home/faq_home";
import Hero_Home from "@/components/sections/home/hero_home";
import Industries_Home from "@/components/sections/home/industries_home";
import Intro_Home from "@/components/sections/home/intro_home";
import MissionAssocs_Home from "@/components/sections/home/missionAssocs_home";
import Testimonials_Home from "@/components/sections/home/testimonials_home";
import CTASection from "@/components/cta";
import HomeSchema from "@/components/schema/HomeSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: {
    absolute:
      "Geo Petroleum | Environmental & Petroleum Solutions in Houston, TX",
  },
  description:
    "Geo Petroleum delivers environmental compliance, fuel tank manufacturing, and custom canopy solutions across Houston and Texas. Trusted by fuel retailers, fleets, and municipalities for 35+ years.",
  keywords: [
    "Environmental Services in Houston TX",
    "Petroleum Services in Texas",
    "Environmental Risk Assessment",
    "Environmental Compliance Solutions",
    "Canopy Imaging Solutions",
    "Fuel Tank Manufacturing",
    "TCEQ Compliance",
    "EPA Regulations",
    "Geo Petroleum",
  ],
  alternates: {
    canonical: "https://www.geopetroleum.com",
  },
  openGraph: {
    title: "Geo Petroleum | Environmental & Petroleum Solutions in Houston, TX",
    description:
      "Geo Petroleum delivers environmental compliance, fuel tank manufacturing, and custom canopy solutions across Houston and Texas. Trusted by fuel retailers, fleets, and municipalities for 35+ years.",
    url: "https://www.geopetroleum.com",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geo Petroleum | Environmental & Petroleum Solutions in Houston, TX",
    description:
      "Geo Petroleum delivers environmental compliance, fuel tank manufacturing, and custom canopy solutions across Houston and Texas. Trusted for 35+ years.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HomePage() {
  return (
    <>
      <HomeSchema />
      <BreadcrumbSchema
        id="home-breadcrumb"
        items={[{ name: "Home", item: "https://www.geopetroleum.com" }]}
      />

      <main id="main-content" className="flex flex-col">
        <Hero_Home />
        <Intro_Home />
        <Core_Home />
        <Expertise_Home />
        <Industries_Home />
        <MissionAssocs_Home />
        <Testimonials_Home />
        <FAQ_Home />
        <CTASection />
      </main>
    </>
  );
}
