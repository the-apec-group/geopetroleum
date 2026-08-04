import Footer from "@/components/footer";
import Header from "@/components/header";
import { Metadata } from "next";
import CTASection from "@/components/cta";
import Hero_ERA from "@/components/sections/services/environmental-risk-assessment/hero_ERA";
import Intro_ERA from "@/components/sections/services/environmental-risk-assessment/intro_ERA";
import Phases_ERA from "@/components/sections/services/environmental-risk-assessment/phases_ERA";
import Choose_ERA from "@/components/sections/services/environmental-risk-assessment/choose_ERA";
import Services_ERA from "@/components/sections/services/environmental-risk-assessment/services_ERA";
import Testimonial_ERA from "@/components/sections/services/environmental-risk-assessment/testimonials_ERA";
import FAQ_ERA from "@/components/sections/services/environmental-risk-assessment/faq_ERA";
import ERASchema from "@/components/schema/ERASchema";

export const metadata: Metadata = {
  title: "Environmental Risk Assessment Services | Geo Petroleum",
  description: "Geo Petroleum provides professional environmental risk assessments in Houston — identify hazards, ensure compliance, and protect your business investment.",
  robots: 'index,follow',
  alternates: {
    canonical: 'https://www.geopetroleum.com/services/environmental-risk-assessment',
  },
};

const ERA: React.FC = () => {
  return (
    <div className='flex flex-col'>
      <ERASchema />
      <Header />
      <Hero_ERA />
      <Intro_ERA />
      <Phases_ERA />
      <CTASection />
      <Choose_ERA />
      <Services_ERA />
      <Testimonial_ERA />
      <FAQ_ERA />
      <Footer />
    </div>
  );
};

export default ERA;