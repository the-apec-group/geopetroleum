"use client";

import FAQ from "@/components/faq";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "What is involved in a Phase I Environmental Site Assessment (ESA)?",
    answer:
      "A Phase I Environmental Site Assessment (ESA) conducted by Geo Petroleum investigates historical property records, aerial photography, regulatory databases, and physical site conditions to identify Recognized Environmental Conditions (RECs). This standardized investigation satisfies EPA All Appropriate Inquiries (AAI) and ASTM E1527 standards, protecting purchasers and commercial lenders from legacy environmental liability.",
  },
  {
    question: "How often do fuel retailers need to conduct Stage I and Stage II Vapor Recovery testing in Texas?",
    answer:
      "TCEQ regulations mandate that Texas fuel retailers perform Stage I vapor recovery testing—including pressure decay and dynamic backpressure checks—on an annual basis. For facilities retaining active Stage II recovery or completing decommissioning, Geo Petroleum performs certified validation testing to ensure full compliance with Texas Title 30 TAC Chapter 115 air quality standards.",
  },
  {
    question: "What are the compliance requirements for Underground Storage Tanks (USTs)?",
    answer:
      "Underground Storage Tank (UST) compliance under TCEQ Title 30 TAC Chapter 334 requires 30-day walkthrough inspections, annual automatic tank gauge (ATG) functionality calibrations, line leak detector testing, and triennial hydrostatic sump and spill bucket testing. Geo Petroleum provides certified full-cycle monitoring, recordkeeping, and testing to prevent tank system failures and administrative enforcement actions.",
  },
  {
    question: "Does Geo Petroleum manufacture UL-listed Aboveground Storage Tanks (ASTs)?",
    answer:
      "Geo Petroleum engineers and fabricates custom aboveground storage tanks (ASTs) adhering strictly to Underwriters Laboratories UL 142, UL 2085 2-hour fire-rated (Fireguard®), and Flameshield® standards. Our Houston manufacturing facility produces single-wall and double-wall steel storage vessels equipped with emergency venting, interstitial monitoring, and turn-key fuel dispenser skid assemblies.",
  },
  {
    question: "Why should a gas station upgrade to flush-mount LED canopy lighting?",
    answer:
      "Commercial gas stations upgrading to flush-mount LED canopy fixtures reduce forecourt electrical power demand by up to 65% while delivering uniform, glare-free luminaire coverage exceeding 30 foot-candles. Geo Petroleum’s IP65-rated LED retrofits eliminate ongoing ballasting maintenance, seal canopy decking against moisture and insect infiltration, and enhance driver safety.",
  },
];

const FAQ_Services = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-[#f5f4f0] overflow-hidden">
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
        className="absolute top-0 right-0 w-52 h-full pointer-events-none opacity-[0.045]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 z-10">
        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span
              className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Got Questions?
            </span>
            <div className="h-px w-8 bg-primary" />
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Frequently Asked Questions
          </h2>

          <div className="mt-5 flex justify-center">
            <div className="h-[3px] w-14 bg-accent" />
          </div>

          <p
            className="mt-5 text-[#666] text-base leading-relaxed"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            Find quick answers about our services, safety standards, and project
            process.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <FAQ faqs={faqs} />
        </div>
      </div>
    </section>
  );
};

export default FAQ_Services;
