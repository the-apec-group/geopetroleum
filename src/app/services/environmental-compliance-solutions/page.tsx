import Footer from "@/components/footer";
import Header from "@/components/header";
import { Metadata } from "next";
import CTASection from "@/components/cta";
import ECSSchema from "@/components/schema/ECSSchema";
import Hero_ECS from "@/components/sections/services/environmental-compliance-solutions/hero_ECS";
import Intro_ECS from "@/components/sections/services/environmental-compliance-solutions/intro_ECS";
import Choose_ECS from "@/components/sections/services/environmental-compliance-solutions/choose_ECS";
import Services_ECS from "@/components/sections/services/environmental-compliance-solutions/services_ECS";
import ComplianceTable_ECS from "@/components/sections/services/environmental-compliance-solutions/complianceTable_ECS";
import Testimonial_ECS from "@/components/sections/services/environmental-compliance-solutions/testimonials_ECS";
import FAQ_ECS from "@/components/sections/services/environmental-compliance-solutions/faq_ECS";

export const metadata: Metadata = {
  title: "Environmental Compliance Solutions | Houston Experts",
  description: "Geo Petroleum delivers expert environmental compliance solutions in Houston — inspections, permitting, and testing to keep your business safe and certified.",
  robots: 'index,follow',
  alternates: {
    canonical: 'https://www.geopetroleum.com/services/environmental-compliance-solutions',
  },
};

const ECS: React.FC = () => {
  return (
    <div className='flex flex-col'>
      <ECSSchema />
      <Header />
      <Hero_ECS />
      <Intro_ECS />
      <Choose_ECS />
      <Services_ECS />
      <ComplianceTable_ECS />
      <CTASection />
      <Testimonial_ECS />
      <FAQ_ECS />
      <Footer />
    </div>
  );
};

export default ECS;