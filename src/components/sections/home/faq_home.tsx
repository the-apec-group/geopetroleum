"use client";

import FAQ from "@/components/faq";
import { motion } from "framer-motion";

const FAQ_Home = () => {
  const faqs = [
    {
      question: "What types of fuel retail and industrial clients does Geo Petroleum serve in Texas?",
      answer:
        "Geo Petroleum serves commercial fuel retailers, independent c-store operators, bulk petroleum distributors, fleet fueling depots, municipalities, and industrial facilities across Houston, Texas, and the Gulf Coast region. Our turnkey solutions support both private enterprises and public sector infrastructure with dedicated regulatory, engineering, and maintenance expertise.",
    },
    {
      question: "What are the core environmental and petroleum services provided by Geo Petroleum?",
      answer:
        "Geo Petroleum provides comprehensive petroleum infrastructure and environmental engineering services, including Phase I/II Environmental Site Assessments (ESAs), TCEQ compliance testing, custom UL-certified fuel tank fabrication, and turnkey canopy imaging systems. We oversee projects from initial environmental due diligence through commercial commissioning and ongoing compliance management.",
    },
    {
      question: "How does Geo Petroleum ensure compliance with TCEQ and EPA regulations?",
      answer:
        "Geo Petroleum ensures compliance with Texas Commission on Environmental Quality (TCEQ) standards through certified Stage I/II vapor recovery testing, hydrostatic tank testing, ATG monitor certifications, and direct submission of regulatory documentation. Our certified inspectors resolve compliance gaps proactively to prevent notices of violation (NOVs) and costly municipal fines.",
    },
    {
      question: "Do you offer preventative maintenance for fuel dispensers and UST systems?",
      answer:
        "Geo Petroleum provides structured preventative maintenance programs for underground storage tank (UST) systems and retail fuel dispensers, including precision meter calibration, filter changes, leak detector validation, and cathodic protection monitoring. Scheduled routine service keeps fueling operations continuous, safe, and fully compliant with state and federal fire safety standards.",
    },
    {
      question: "Can Geo Petroleum upgrade our existing gas station canopy and lighting?",
      answer:
        "Geo Petroleum modernizes commercial gas station canopies through high-efficiency flush-mount LED fixture retrofits, architectural Aluminum Composite Material (ACM) fascia panels, structural repairs, and complete brand reimaging. Our engineered upgrades dramatically reduce commercial utility costs while improving nighttime forecourt visibility, customer safety, and retail sales volume.",
    },
    {
      question: "Are your environmental technicians available for emergency spill response?",
      answer:
        "Geo Petroleum deploys 24/7 emergency environmental response teams across Houston and Texas to contain hazardous fuel releases, repair active piping and tank leaks, and execute immediate site mitigation. Our certified technicians rapidly stabilize the spill perimeter, coordinate regulatory notifications, and initiate required soil and groundwater remediation protocols.",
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
