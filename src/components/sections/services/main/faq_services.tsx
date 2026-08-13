"use client";

import FAQ from "@/components/faq";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "What is involved in a Phase I Environmental Site Assessment (ESA)?",
    answer:
      "A Phase I ESA identifies recognized environmental conditions (RECs) at a commercial property. We conduct historical research, site inspections, and regulatory record reviews to protect buyers from liability under the EPA's All Appropriate Inquiries (AAI) rule.",
  },
  {
    question: "How often do fuel retailers need to conduct Stage I and Stage II Vapor Recovery testing in Texas?",
    answer:
      "TCEQ regulations mandate that Stage I vapor recovery systems undergo pressure decay testing annually. While Stage II decommissioning is widespread, any active systems must pass rigorous functionality testing to prevent VOC emissions.",
  },
  {
    question: "What are the compliance requirements for Underground Storage Tanks (USTs)?",
    answer:
      "UST operators must perform monthly walkthrough inspections, annual ATG system validations, and 3-year hydrostatic testing of spill buckets and containment sumps to remain compliant with state and federal EPA guidelines.",
  },
  {
    question: "Does Geo Petroleum manufacture UL-listed Aboveground Storage Tanks (ASTs)?",
    answer:
      "Yes, through our dedicated manufacturing division, we engineer and fabricate custom ASTs that strictly adhere to UL 142, UL 2085, and API standards, ensuring maximum fire resistance and secondary containment.",
  },
  {
    question: "Why should a gas station upgrade to flush-mount LED canopy lighting?",
    answer:
      "Upgrading to high-efficiency LED flush mounts reduces energy consumption by up to 60%, drastically lowers maintenance costs by eliminating bug-catchers, and provides a brighter, safer forecourt that attracts more nighttime traffic.",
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
