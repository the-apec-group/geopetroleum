import React from "react";
import * as motion from "framer-motion/client";
import TestimonialCarousel, {
  type TestimonialItem,
} from "@/components/TestimonialCarousel";

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Sara L.",
    company: "Fuel Distributor",
    location: "Houston, TX",
    text: "Geo Petroleum’s compliance experts handled our site inspections and permitting from start to finish. They identified potential issues before our audit and kept us fully compliant — saving us time and stress.",
  },
  {
    name: "Kevin H.",
    company: "C-Store Operations VP",
    location: "Pearland, TX",
    text: "When we acquired two older stations with pending TCEQ Notices of Violation, Geo Petroleum completed hydrostatic spill bucket repairs, ELLD testing, and closeout documentation in record time.",
  },
  {
    name: "Raymond T.",
    company: "Municipal Fleet Supervisor",
    location: "Galveston County, TX",
    text: "Their structured 30-day walkthrough recordkeeping and annual Stage I vapor recovery testing keep our public works fueling depot 100% aligned with Title 30 TAC Chapter 334.",
  },
];

const Testimonial_ECS: React.FC = () => {
  return (
    <section className="relative bg-[#f5f4f0] py-24 lg:py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        className="absolute top-0 left-0 w-52 h-full pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-8 left-1/2 -translate-x-1/2 text-[280px] font-black leading-none
                   text-[#1a1a1a] opacity-[0.025] pointer-events-none select-none"
        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
      >
        &quot;
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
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
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            What Our Clients Say
          </h2>
          <div className="mt-5 flex justify-center">
            <div className="h-[3px] w-14 bg-accent" />
          </div>
        </motion.div>

        <TestimonialCarousel testimonials={TESTIMONIALS} cardBg="white" />
      </div>
    </section>
  );
};

export default Testimonial_ECS;
