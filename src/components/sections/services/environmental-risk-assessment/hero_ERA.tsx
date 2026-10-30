"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const Hero_ERA: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f4f0] flex items-center">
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
        className="absolute top-0 right-0 w-72 h-full pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />

      {/* ── Green radial glow ── */}
      <div className="absolute top-0 left-0 w-[600px] h-full bg-[radial-gradient(ellipse_at_top_left,rgba(0,166,81,0.07),transparent_65%)] pointer-events-none" />

      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-r from-[#f5f4f0] via-[#f5f4f0cc] to-transparent z-10" />
        <div className="absolute inset-0 bg-linear-to-t from-[#f5f4f0] via-transparent to-transparent z-10" />
        <Image
          src="/images/services/ERA/Hero_ERA.webp"
          alt="Environmental Risk Assessment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40 hidden lg:block"
        />
      </div>

      {/* ── Corner brackets ── */}
      <div className="absolute top-8 left-6 lg:left-14 z-10 opacity-25">
        <div className="w-7 h-7 border-t-2 border-l-2 border-secondary" />
      </div>
      <div className="absolute top-8 right-6 lg:right-14 z-10 opacity-25">
        <div className="w-7 h-7 border-t-2 border-r-2 border-secondary" />
      </div>

      {/* ── Main content ── */}
      <div
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16
                      pt-32 pb-24 lg:pt-40 lg:pb-28
                      flex flex-col lg:flex-row items-center justify-between gap-14 lg:gap-16"
      >
        {/* LEFT: Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex-1 max-w-2xl text-center lg:text-left"
        >
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span
              className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Environmental Services
            </span>
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-[3rem] xl:text-6xl font-black leading-[1.05] text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <span className="text-primary">Environmental Risk Assessments</span>
            &nbsp;That Protect Your Site, Investment, and Reputation
          </h1>

          <div className="mt-6 mb-6 flex justify-center lg:justify-start">
            <div className="h-[3px] w-14 bg-accent" />
          </div>

          <div
            className="space-y-4 text-[#555] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            <p>
              With{" "}
              <span className="font-semibold text-[#1a1a1a]">
                35+ years of experience
              </span>{" "}
              in petroleum systems and environmental safety,{" "}
              <span className="font-semibold text-[#1a1a1a]">
                Geo Petroleum
              </span>{" "}
              helps businesses across{" "}
              <span className="font-semibold text-[#1a1a1a]">
                Houston, Texas, and the Southeast
              </span>{" "}
              identify, manage, and mitigate environmental risks before they
              become costly problems.
            </p>
            <p>
              Our{" "}
              <span className="font-semibold text-[#1a1a1a]">
                environmental consultants in Houston
              </span>{" "}
              combine field-tested expertise with data-driven analysis to help
              you maintain compliance, protect assets, and safeguard your
              community.
            </p>
          </div>
        </motion.div>

        {/* RIGHT: Stats + compliance badge */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="w-full lg:w-[400px] xl:w-[440px] shrink-0 flex flex-col gap-4"
        >
          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: "35+", label: "Years Experience" },
              { value: "0", label: "Incident Record" },
              { value: "Phase I–III", label: "Full ESA Coverage" },
              { value: "TX+", label: "Regional Coverage" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
                className="relative border border-[#d8d8d8] bg-white p-5 group
                           hover:border-primary transition-all duration-300"
              >
                <div className="absolute -top-px -left-px w-3 h-3 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span
                  className="block text-2xl font-black text-primary leading-none mb-1"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {s.value}
                </span>
                <span
                  className="text-[10px] uppercase tracking-[0.2em] text-[#595959]"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {s.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Compliance panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="relative border border-[#d8d8d8] bg-white p-1 shadow-sm"
          >
            <div className="absolute -top-px -left-px w-4 h-4 bg-primary" />
            <div className="absolute -top-px -right-px w-4 h-4 bg-primary" />
            <div className="absolute -bottom-px -left-px w-4 h-4 bg-primary" />
            <div className="absolute -bottom-px -right-px w-4 h-4 bg-primary" />
            <div className="h-[3px] w-full bg-primary" />
            <div className="px-5 py-4">
              <p
                className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#595959] mb-2"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Compliance Standards Met
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "EPA",
                  "TCEQ",
                  "Phase I ESA",
                  "Phase II ESA",
                  "SPCC",
                  "LPST",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-bold px-2.5 py-1 border border-primary/30
                               text-primary bg-primary/5"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Bottom green tagline bar ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="absolute bottom-0 left-0 right-0 z-20 bg-primary"
      >
        <div
          className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-4
                        flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p
            className="text-white text-sm font-bold uppercase tracking-wider text-center sm:text-left"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Trusted Environmental Risk Experts Across Texas &amp; the Southeast
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <div className="h-px w-8 bg-white opacity-30" />
            <span className="text-white text-[10px] uppercase tracking-widest opacity-85">
              Licensed · Certified · Insured
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero_ERA;
