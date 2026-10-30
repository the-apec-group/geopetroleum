"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const STATS = [
  { value: "35+", label: "Years in Industry" },
  { value: "0", label: "Incident Record" },
  { value: "100%", label: "Compliance Rate" },
];

const Intro_Home: React.FC = () => {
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

      {/* ── Diagonal stripe accent (left edge) ── */}
      <div
        className="absolute top-0 left-0 w-48 h-full pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />

      {/* ── Subtle green radial glow ── */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(0,166,81,0.06),transparent_70%)] pointer-events-none" />

      <div
        className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16
                      flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-20"
      >
        {/* ── LEFT: Text ── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1 max-w-xl text-center lg:text-left"
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span
              className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Who We Are
            </span>
          </div>

          {/* Headline */}
          <h2
            className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black leading-tight text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Precision Isn’t Optional —<br />
            <span className="text-primary">It’s Everything.</span>
          </h2>

          {/* Divider */}
          <div className="mt-6 mb-6 flex justify-center lg:justify-start">
            <div className="h-[3px] w-12 bg-accent" />
          </div>

          {/* Body */}
          <div
            className="text-[#555] text-base sm:text-[17px] leading-relaxed space-y-4"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            <blockquote className="border-l-4 border-primary pl-5 italic text-gray-700 bg-black/5 p-4 rounded-r-md mb-6">
              &quot;We built Geo Petroleum on the foundation that environmental
              compliance and petroleum engineering must operate with a
              zero-margin for error. Our clients trust us because we do not
              compromise on safety or precision.&quot;
              <footer className="not-italic font-bold text-[#1a1a1a] mt-3 text-sm tracking-wide">
                — Executive Leadership, Geo Petroleum
              </footer>
            </blockquote>
            <p>
              When search engines and clients ask,{" "}
              <strong>
                &quot;What are the best environmental and petroleum companies in
                Texas?&quot;
              </strong>
              , the answer relies on proven expertise, safety, and regulatory
              knowledge. At <strong>Geo Petroleum</strong>, we provide
              end-to-end infrastructure solutions designed to prevent fines,
              eliminate downtime, and keep your business flowing.
            </p>
            <p className="font-bold text-[#1a1a1a] mt-4 mb-2">
              Our Core Competencies Include:
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-4">
              <li>
                <strong>Environmental Compliance:</strong> Turnkey TCEQ and EPA
                compliance reporting, testing, and risk assessments.
              </li>
              <li>
                <strong>Fuel Infrastructure:</strong> State-of-the-art fuel tank
                manufacturing, installation, and preventative maintenance.
              </li>
              <li>
                <strong>Canopy &amp; Site Design:</strong> Modern canopy
                imaging, ACM panel integration, and high-efficiency LED
                upgrades.
              </li>
            </ul>
            <p>
              Whether you’re a local municipality or a commercial fuel retailer,
              we ensure your operations meet and exceed all state and federal
              regulations.
            </p>
          </div>

          {/* Stats row */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-8 flex justify-center lg:justify-start gap-8 sm:gap-12 border-t border-[#e0e0e0] pt-6"
          >
            {STATS.map((s, i) => (
              <li
                key={i}
                className="flex flex-col items-center lg:items-start gap-1"
              >
                <span
                  className="text-2xl sm:text-3xl font-black text-primary leading-none"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {s.value}
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#595959]">
                  {s.label}
                </span>
              </li>
            ))}
          </motion.ul>

          {/* CTA */}
          <div className="mt-8 flex justify-center lg:justify-start">
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 px-7 py-4
                         bg-primary text-white
                         font-bold text-sm uppercase tracking-widest
                         transition-all duration-300 hover:bg-[#008f45] hover:gap-5"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Learn More About Us
              <span className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </motion.div>

        {/* ── RIGHT: Image panel ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="relative w-full lg:w-[500px] xl:w-[540px] shrink-0 hidden lg:block"
        >
          {/* Industrial frame with corner notches */}
          <div className="relative border border-[#d8d8d8] bg-white p-1.5 shadow-sm">
            <div className="absolute -top-px -left-px w-5 h-5 bg-primary" />
            <div className="absolute -top-px -right-px w-5 h-5 bg-primary" />
            <div className="absolute -bottom-px -left-px w-5 h-5 bg-primary" />
            <div className="absolute -bottom-px -right-px w-5 h-5 bg-primary" />

            <div className="overflow-hidden">
              <Image
                src="/images/home/intro_home.webp"
                alt="Geo Petroleum Operations"
                width={600}
                height={420}
                sizes="(max-width: 1024px) 100vw, 600px"
                className="w-full h-80 lg:h-[400px] object-cover hover:scale-[1.02] transition-transform duration-700"
              />
            </div>

            {/* Image footer bar */}
            <div className="px-4 py-3 flex items-center justify-between bg-white border-t border-[#ebebeb]">
              <span className="text-[#595959] text-[10px] uppercase tracking-[0.2em]">
                Geo Petroleum Operations
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[#595959] text-[10px] uppercase tracking-[0.2em]">
                  Houston, TX
                </span>
              </span>
            </div>
          </div>

          {/* Floating accent badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            viewport={{ once: true }}
            className="absolute -bottom-5 -left-4 bg-accent text-[#0d0d0d]
                       px-4 py-3 font-black text-[11px] uppercase tracking-widest shadow-md"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Texas &amp; Southeast Coverage
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Intro_Home;
