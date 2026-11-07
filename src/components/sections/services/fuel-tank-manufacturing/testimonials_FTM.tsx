import React from "react";
import * as motion from "framer-motion/client";
import TestimonialCarousel, {
  type TestimonialItem,
} from "@/components/TestimonialCarousel";

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Marcus D.",
    company: "Regional Logistics Fleet Director",
    location: "Houston, TX",
    text: "Having Metal Products USA fabricate our 12,000-gallon UL-2085 Fireguard diesel/DEF split tank locally in Houston while Geo Petroleum handled crane rigging, Fire Marshal approval, and our SPCC plan cut six weeks off our depot schedule.",
  },
  {
    name: "Patricia V.",
    company: "Healthcare Facilities Engineering VP",
    location: "Sugar Land, TX",
    text: "Our hospital expansion required backup generator day-tank storage within tight urban property setbacks. Geo Petroleum engineered a custom UL-2085 system with Veeder-Root monitoring that passed AHJ inspection on the first walkthrough.",
  },
  {
    name: "alan R.",
    company: "Multi-Site Travel Center Developer",
    location: "San Antonio, TX",
    text: "From double-wall underground storage tanks to submersible pumps and TCEQ Chapter 334 registration, Geo Petroleum delivered complete single-source accountability across our three newest Texas travel plazas.",
  },
];

const Testimonials_FTM: React.FC = () => {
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

        <TestimonialCarousel
          testimonials={TESTIMONIALS.map((t) =>
            t.name === "alan R." ? { ...t, name: "Alan R." } : t,
          )}
          cardBg="white"
        />
      </div>
    </section>
  );
};

export default Testimonials_FTM;

