"use client";

import FAQ from "@/components/faq";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Who do you serve with your environmental risk assessment services?",
    answer:
      "Geo Petroleum provides environmental risk assessment services to commercial property developers, financial institutions, fuel distributors, industrial logistics centers, and retail gas station operators throughout Houston, Texas, and the Gulf Coast. We assist stakeholders with comprehensive pre-acquisition environmental due diligence, portfolio underwriting, and municipal brownfield site evaluations.",
  },
  {
    question: "What’s included in an Environmental Risk Assessment?",
    answer:
      "An Environmental Risk Assessment performed by Geo Petroleum includes historical land-use title reviews, environmental regulatory database audits, physical site inspections, soil vapor testing, and groundwater quality analyses. We identify Recognized Environmental Conditions (RECs) and quantify potential contamination liabilities to deliver clear, legally defensible recommendations.",
  },
  {
    question: "Do you handle both aboveground and underground storage tanks?",
    answer:
      "Geo Petroleum inspects and evaluates both Underground Storage Tank (UST) and Aboveground Storage Tank (AST) installations for structural integrity, secondary containment adequacy, and corrosion risks. Our licensed team conducts ultrasonic wall thickness measurements, vacuum testing, and leak detection audits conforming with EPA, TCEQ, and Steel Tank Institute (STI) standards.",
  },
  {
    question: "Can you provide compliance documentation for regulators?",
    answer:
      "Geo Petroleum delivers certified environmental documentation formatted to satisfy the reporting criteria of the Texas Commission on Environmental Quality (TCEQ), EPA Region 6, and local municipal health departments. Our certified environmental reports satisfy statutory All Appropriate Inquiries (AAI) criteria and support CERCLA innocent landowner defense claims.",
  },
  {
    question: "Do you assist with mitigation if issues are found?",
    answer:
      "Geo Petroleum engineers comprehensive Corrective Action Plans (CAP) and mitigation strategies whenever environmental hazards, contamination plumes, or equipment defects are identified during testing. Our Houston remediation division coordinates soil excavation, vapor recovery extraction, groundwater monitoring, and TCEQ regulatory closure documentation to restore site compliance.",
  },
  {
    question: "Do you offer environmental site assessments for property transactions?",
    answer:
      "Geo Petroleum delivers standardized Phase I and Phase II Environmental Site Assessments (ESAs) tailored specifically for commercial real estate acquisitions, SBA loan financing, and industrial property transfers in Texas. Our rapid turnaround times protect commercial buyers and lenders against multimillion-dollar legacy contamination liabilities under ASTM E1527 standards.",
  },
  {
    question: "How do your consultants in Houston support clients?",
    answer:
      "Geo Petroleum’s certified environmental consultants in Houston deliver direct boots-on-the-ground regulatory counsel, comprehensive site investigations, and immediate liaison support with TCEQ and municipal enforcement officers. We guide clients through complex environmental regulations, permitting approvals, and risk mitigation strategies to keep commercial development projects on schedule.",
  },
];

const FAQ_ERA = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        className="absolute top-0 right-0 w-52 h-full pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 z-10">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
              Got Questions?
            </span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
            Frequently Asked Questions
          </h2>
          <div className="mt-5 flex justify-center">
            <div className="h-[3px] w-14 bg-accent" />
          </div>
          <p className="mt-5 text-[#666] text-base leading-relaxed"
            style={{ fontFamily: "var(--font-body), sans-serif" }}>
            Find quick answers about our environmental risk assessment services, safety standards, and project process.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <FAQ faqs={faqs} />
        </div>

      </div>
    </section>
  );
};

export default FAQ_ERA;