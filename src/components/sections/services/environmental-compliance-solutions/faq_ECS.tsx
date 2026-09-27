"use client";

import FAQ from "@/components/faq";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Who do you serve with your environmental compliance services?",
    answer:
      "Geo Petroleum delivers environmental compliance services to commercial fuel retailers, convenience store chains, petroleum jobbers, fleet operations, municipal transit authorities, and industrial petrochemical plants throughout Houston and Texas. Our credentialed environmental compliance specialists tailor testing, monitoring, and compliance documentation to meet each facility's unique operational profile.",
  },
  {
    question: "Can you handle all compliance paperwork and permitting?",
    answer:
      "Geo Petroleum manages complete regulatory paperwork, state operating registrations, spill prevention plans, and annual compliance submissions directly with the Texas Commission on Environmental Quality (TCEQ) and EPA. We prepare, submit, and archive digital documentation to ensure your fueling facility maintains an active, violation-free operating certificate.",
  },
  {
    question: "Do you provide spill prevention and response?",
    answer:
      "Geo Petroleum engineers comprehensive Spill Prevention, Control, and Countermeasure (SPCC) plans, containment inspections, and 24/7 rapid emergency spill remediation services for commercial and industrial fueling operations across Texas. In the event of a release, our HAZMAT response technicians immediately contain petroleum discharges, isolate leaks, and fulfill mandatory state reporting.",
  },
  {
    question: "Are your services specific to Texas regulations?",
    answer:
      "Geo Petroleum specializes in Texas environmental regulations, strictly aligning all field testing and compliance monitoring with TCEQ Title 30 TAC Chapter 334 and Texas Health and Safety Codes. Our deep institutional knowledge of regional TCEQ offices across Houston, Austin, and San Antonio ensures rapid resolution of municipal and state regulatory requirements.",
  },
  {
    question: "Do you test both underground and aboveground tanks?",
    answer:
      "Geo Petroleum certified technicians perform diagnostic testing and integrity evaluations for both Underground Storage Tanks (USTs) and Aboveground Storage Tanks (ASTs) in compliance with EPA, PEI RP100/RP200, and STI SP001 standards. Our diagnostic suite covers hydrostatic spill bucket testing, interstitial vacuum checks, overfill prevention inspections, and cathodic corrosion protection monitoring.",
  },
  {
    question: "What makes Geo Petroleum different from other environmental companies in Houston, TX?",
    answer:
      "Geo Petroleum is a single-source petroleum contractor in Houston providing turnkey integration across environmental compliance, tank testing, in-house tank manufacturing, and commercial canopy imaging under one organization. Rather than outsourcing repairs, our licensed specialists diagnose violations, fabricate replacement infrastructure, and execute environmental remediation with zero third-party delay.",
  },
];

const FAQ_ECS = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
      <div className="absolute top-0 right-0 w-52 h-full pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }} />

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
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>Got Questions?</span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>Frequently Asked Questions</h2>
          <div className="mt-5 flex justify-center">
            <div className="h-[3px] w-14 bg-accent" />
          </div>
          <p className="mt-5 text-[#666] text-base leading-relaxed"
            style={{ fontFamily: "var(--font-body), sans-serif" }}>
            Find quick answers about our environmental compliance services, safety standards, and project process.
          </p>
        </motion.div>
        <div className="max-w-3xl mx-auto">
          <FAQ faqs={faqs} />
        </div>
      </div>
    </section>
  );
};

export default FAQ_ECS;