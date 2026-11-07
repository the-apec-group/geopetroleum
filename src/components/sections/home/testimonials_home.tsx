import React from "react";
import * as motion from "framer-motion/client";
import TestimonialCarousel, {
  type TestimonialItem,
} from "@/components/TestimonialCarousel";

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Robert L.",
    company: "Multi-Site Fuel Retailer",
    location: "Houston, TX",
    text: "Geo Petroleum’s team went above and beyond to identify compliance gaps at one of our sites. They resolved everything before our state inspection — saving us thousands in potential fines. Professional, responsive, and reliable.",
  },
  {
    name: "Linda M.",
    company: "Gas Station Owner",
    location: "Sugar Land, TX",
    text: "Our old canopy was faded and outdated. Geo Petroleum designed and installed a new LED canopy that completely transformed our site. It boosted visibility, and our sales went up within weeks. True professionals.",
  },
  {
    name: "Carlos G.",
    company: "Industrial Facility Manager",
    location: "Baytown, TX",
    text: "We were struggling with TCEQ reporting and documentation. Geo Petroleum’s compliance team took over everything — testing, permits, and record updates. Now we’re fully compliant and stress-free.",
  },
  {
    name: "Jessica R.",
    company: "Commercial Developer",
    location: "Conroe, TX",
    text: "Before opening our new site, we hired Geo Petroleum for an environmental risk assessment. They identified minor soil contamination early, coordinated cleanup, and saved us months of delays. Couldn’t ask for better service.",
  },
];

const Testimonial_Home: React.FC = () => {
  return (
    <section className="relative bg-[#f5f4f0] py-24 lg:py-32 overflow-hidden">
      {/* ── Engineering grid texture ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* ── Diagonal stripe accent (right edge) ── */}
      <div
        className="absolute top-0 right-0 w-56 h-full pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />

      {/* ── Large faint quote mark in background ── */}
      <div
        aria-hidden="true"
        className="absolute top-8 left-1/2 -translate-x-1/2 text-[320px] font-black leading-none
                   text-primary opacity-[0.04] pointer-events-none select-none"
        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
      >
        &quot;
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span
              className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Client Feedback
            </span>
            <div className="h-px w-8 bg-primary" />
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            What Our <span className="text-primary">Clients</span> Say
          </h2>
        </motion.div>

        <TestimonialCarousel testimonials={TESTIMONIALS} cardBg="white" />
      </div>
    </section>
  );
};

export default Testimonial_Home;
