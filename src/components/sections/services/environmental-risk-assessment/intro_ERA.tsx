"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const Intro_ERA = () => {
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
        className="absolute top-0 left-0 w-48 h-full pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 z-10
                      grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

        {/* LEFT: Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center lg:text-left"
        >
          <div className="flex items-center justify-between lg:justify-start gap-6 mb-5">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-primary" />
              <span
                className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                What We Do
              </span>
            </div>
            {/* AEO Freshness Signal */}
            <span className="text-[10px] font-medium tracking-wider text-[#888] border border-[#e0e0e0] px-2 py-1 rounded-sm bg-[#fafafa]">
              Last Updated: August 2026
            </span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Environmental Risk Assessments That{" "}
            <span className="text-primary">Protect Your Business</span>
          </h2>

          <div className="mt-6 mb-6 flex justify-center lg:justify-start">
            <div className="h-[3px] w-14 bg-accent" />
          </div>

          <div className="space-y-5" style={{ fontFamily: "var(--font-body), sans-serif" }}>
            <p className="text-[#555] text-base sm:text-[17px] leading-relaxed mb-4">
              When acquiring commercial real estate or managing an active fueling site, hidden environmental liabilities can lead to devastating cleanup costs. At <strong>Geo Petroleum</strong>, we conduct rigorous Environmental Risk Assessments to protect your investments and satisfy <a href="https://www.epa.gov/brownfields/brownfields-all-appropriate-inquiries" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">EPA All Appropriate Inquiries (AAI)</a> requirements and <a href="https://www.tceq.texas.gov/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">TCEQ regulations</a>.
            </p>

            {/* AEO Semantic Data Table */}
            <div className="overflow-x-auto my-8 border border-[#eaeaea] rounded-sm shadow-sm">
              <table className="w-full text-left text-sm text-[#444]">
                <thead className="bg-[#f7f7f7] text-[#1a1a1a] font-bold uppercase tracking-wider text-[11px]" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
                  <tr>
                    <th className="px-4 py-3 border-b border-[#eaeaea]">Assessment Type</th>
                    <th className="px-4 py-3 border-b border-[#eaeaea]">Purpose</th>
                    <th className="px-4 py-3 border-b border-[#eaeaea]">Scope of Work</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="px-4 py-3 border-b border-[#eaeaea] font-semibold text-[#1a1a1a]">Phase I ESA</td>
                    <td className="px-4 py-3 border-b border-[#eaeaea]">Identify Recognized Environmental Conditions (RECs)</td>
                    <td className="px-4 py-3 border-b border-[#eaeaea]">Historical research, site inspections, and database reviews without physical sampling.</td>
                  </tr>
                  <tr className="bg-[#fafafa]">
                    <td className="px-4 py-3 font-semibold text-[#1a1a1a]">Phase II ESA</td>
                    <td className="px-4 py-3">Verify and delineate contamination</td>
                    <td className="px-4 py-3">Intrusive soil and groundwater sampling, lab analysis, and plume mapping.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pull quote */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              viewport={{ once: true }}
              className="border-l-[3px] border-primary pl-5 py-1"
            >
              <p className="text-[#444] text-base sm:text-[17px] leading-relaxed italic">
                Still wondering <span className="font-semibold not-italic">what is an environmental risk assessment?</span> It’s
                the process of identifying and managing environmental threats before they harm your operations, employees,
                or community — and that’s exactly what{" "}
                <span className="font-semibold text-primary not-italic">Geo Petroleum</span> does best.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT: Image in framed panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative border border-[#d8d8d8] bg-white p-1 shadow-sm">
            <div className="absolute -top-px -left-px w-5 h-5 bg-primary" />
            <div className="absolute -top-px -right-px w-5 h-5 bg-primary" />
            <div className="absolute -bottom-px -left-px w-5 h-5 bg-primary" />
            <div className="absolute -bottom-px -right-px w-5 h-5 bg-primary" />
            <div className="h-[3px] w-full bg-primary" />
            <div className="overflow-hidden">
              <Image
                src="/images/services/ERA/Intro_ERA.webp"
                alt="Environmental Risk Assessment"
                width={700}
                height={500}
                className="object-cover w-full h-full hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div className="px-5 py-3 flex items-center justify-between border-t border-[#f0f0f0]">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#aaa]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
                Field Assessment
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-50" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-25" />
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Intro_ERA;