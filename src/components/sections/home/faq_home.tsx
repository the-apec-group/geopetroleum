"use client";

import FAQ from "@/components/faq";
import { motion } from "framer-motion";

const FAQ_Home = () => {
  const faqs = [
    {
      question: "What types of fuel retail and industrial clients does Geo Petroleum serve in Texas?",
      answer:
        "Geo Petroleum partners with commercial fuel retailers, independent distributors, heavy fleet operators, municipalities, and large-scale industrial facilities across Houston, Texas, and the greater Southeast region.",
    },
    {
      question: "What are the core environmental and petroleum services provided by Geo Petroleum?",
      answer:
        "We provide end-to-end turnkey solutions, including TCEQ/EPA environmental compliance testing, fuel system installations, preventative maintenance, risk assessments, and modern gas station canopy design.",
    },
    {
      question: "How does Geo Petroleum ensure compliance with TCEQ and EPA regulations?",
      answer:
        "Our certified technicians conduct rigorous hydrostatic testing, Stage I/II vapor recovery checks, and ATG monitor validations. We handle all compliance paperwork and digital reporting to ensure you avoid notices of violation (NOVs) and costly fines.",
    },
    {
      question: "Do you offer preventative maintenance for fuel dispensers and UST systems?",
      answer:
        "Yes. We offer customized, scheduled maintenance programs for Underground Storage Tanks (USTs) and fuel dispensers, including filter changes, meter calibration, and emergency spill response to eliminate costly operational downtime.",
    },
    {
      question: "Can Geo Petroleum upgrade our existing gas station canopy and lighting?",
      answer:
        "Absolutely. Our design division specializes in canopy imaging, high-efficiency flush-mount LED upgrades, and custom Aluminum Composite Material (ACM) panel integration to enhance your brand's curb appeal and nighttime safety.",
    },
    {
      question: "Are your environmental technicians available for emergency spill response?",
      answer:
        "Yes, our hazardous material and environmental response teams are available 24/7 to mitigate spills, repair active leaks, and coordinate immediate remediation efforts to protect your site and the surrounding environment.",
    },
  ];

  return (
    <section className="relative bg-white py-24 lg:py-32 overflow-hidden">
      {/* ── Engineering grid texture ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* ── Diagonal stripe accent (right edge) ── */}
      <div
        className="absolute top-0 right-0 w-52 h-full pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-14"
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
            className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>

          <p
            className="mt-5 text-[#666] max-w-2xl mx-auto leading-relaxed text-base sm:text-lg"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            Find quick answers about our services, safety standards, and project
            process.
          </p>
        </motion.div>

        {/* ── FAQ list ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <FAQ faqs={faqs} />
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ_Home;
