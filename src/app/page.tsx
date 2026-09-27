import Header from "@/components/header";
import type { Metadata } from "next";
import Footer from "@/components/footer";
import Hero_Home from "@/components/sections/home/hero_home";
import Intro_Home from "@/components/sections/home/intro_home";
import CTASection from "@/components/cta";
import MissionAssocs_Home from "@/components/sections/home/missionAssocs_home";
import HomeSchema from "@/components/schema/HomeSchema";
import Expertise_Home from "@/components/sections/home/expertise_home";
import Core_Home from "@/components/sections/home/core_home";
import Testimonial_Home from "@/components/sections/home/testimonials_home";
import Industries_Home from "@/components/sections/home/industries_home";
import FAQ_Home from "@/components/sections/home/faq_home";

export const metadata: Metadata = {
  title: "Houston Petroleum Equipment, UST Installation & TCEQ Compliance | Geo Petroleum",
  description: "Geo Petroleum delivers safe, reliable petroleum and environmental services in Houston. Trusted experts for fuel systems, compliance, and infrastructure.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.geopetroleum.com/",
  },
  openGraph: {
    title: "Houston Petroleum Equipment, UST Installation & TCEQ Compliance | Geo Petroleum",
    description: "Geo Petroleum delivers safe, reliable petroleum and environmental services in Houston. Trusted experts for fuel systems, compliance, and infrastructure.",
    url: "https://www.geopetroleum.com/",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Houston Petroleum Equipment, UST Installation & TCEQ Compliance | Geo Petroleum",
    description: "Geo Petroleum delivers safe, reliable petroleum and environmental services in Houston. Trusted experts for fuel systems, compliance, and infrastructure.",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col">
      <HomeSchema />
      <Header />
      <Hero_Home />
      <Intro_Home />
      <Expertise_Home />
      <MissionAssocs_Home />
      <Core_Home />
      <CTASection />
      <Testimonial_Home />
      <Industries_Home />
      <FAQ_Home />
      <Footer />
    </div>
  );
}
