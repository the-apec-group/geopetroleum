"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const Hero_Home: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f4f0] flex items-center">
      {/* ── Architectural grid background ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* ── Diagonal hatch accent (top-right corner) ── */}
      <div
        className="absolute top-0 right-0 w-72 h-72 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #1e1e1e 0px, #1e1e1e 2px, transparent 2px, transparent 12px)",
        }}
      />

      {/* ── Green vertical rule on left edge ── */}
      <div className="absolute left-0 top-0 h-full w-1 bg-linear-to-b from-transparent via-primary to-transparent opacity-60" />

      {/* ── Soft green glow top-left ── */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(0,166,81,0.08),transparent_70%)] pointer-events-none" />

      {/* ── Corner bracket top-left ── */}
      <div className="absolute top-8 left-6 lg:left-14 pointer-events-none opacity-30">
        <div className="w-7 h-7 border-t-2 border-l-2 border-secondary" />
      </div>
      {/* ── Corner bracket top-right ── */}
      <div className="absolute top-8 right-6 lg:right-14 pointer-events-none opacity-30">
        <div className="w-7 h-7 border-t-2 border-r-2 border-secondary" />
      </div>

      {/* ── Main Layout ── */}
      <div
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16
                      pt-32 pb-24 lg:pt-40 lg:pb-28
                      flex flex-col xl:flex-row items-center justify-between gap-14 lg:gap-16"
      >
        {/* ══ LEFT COLUMN — Text ══ */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex-1 max-w-2xl text-center xl:text-left"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex items-center justify-center xl:justify-start gap-3 mb-6"
          >
            <div className="h-px w-8 bg-primary" />
            <span
              className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Environmental &amp; Petroleum Solutions
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Trusted Environmental
            <span className="block text-primary">&amp; Petroleum</span>
            Solutions in Houston
          </motion.h1>

          {/* Yellow rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="origin-left mt-6 mb-6 flex justify-center xl:justify-start"
          >
            <div className="h-[3px] w-14 bg-accent" />
          </motion.div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="text-[#555] text-base sm:text-lg leading-relaxed max-w-xl mx-auto xl:mx-0"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            Delivering comprehensive{" "}
            <span className="font-semibold text-[#1a1a1a]">
              fuel infrastructure, environmental compliance,
            </span>{" "}
            and{" "}
            <span className="font-semibold text-[#1a1a1a]">
              canopy solutions
            </span>{" "}
            — keeping your operations safe, efficient, and ready for the future.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center xl:justify-start gap-4"
          >
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-3 px-8 py-4
                         bg-primary text-white
                         font-bold text-sm uppercase tracking-widest
                         overflow-hidden transition-all duration-300
                         hover:bg-[#008f45] hover:gap-5 w-full sm:w-auto justify-center"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              <span>Request a Consultation</span>
              <span className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-4
                         border border-[#c8c8c8] hover:border-primary
                         text-[#444] hover:text-primary
                         font-semibold text-sm uppercase tracking-wider
                         transition-all duration-300 bg-white/60 w-full sm:w-auto justify-center"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Our Services
            </Link>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-12 pt-8 border-t border-[#e0e0e0]
                       grid grid-cols-3 gap-6 max-w-md mx-auto xl:mx-0"
          >
            {[
              { value: "35+", label: "Years Active" },
              { value: "100%", label: "TCEQ Compliant" },
              { value: "TX+", label: "Regional Reach" },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center xl:items-start"
              >
                <span
                  className="text-2xl sm:text-3xl font-black text-primary leading-none"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {stat.value}
                </span>
                <span className="mt-1 text-[11px] uppercase tracking-widest text-[#595959]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ══ RIGHT COLUMN — GIF in clean industrial frame ══ */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative flex-1 flex items-center justify-center w-full max-w-2xl xl:max-w-none"
        >
          {/* Outer frame */}
          <div className="relative w-full border border-[#d8d8d8] bg-white p-1.5 shadow-sm">
            {/* Corner notches — green */}
            <div className="absolute -top-px -left-px w-5 h-5 bg-primary" />
            <div className="absolute -top-px -right-px w-5 h-5 bg-primary" />
            <div className="absolute -bottom-px -left-px w-5 h-5 bg-primary" />
            <div className="absolute -bottom-px -right-px w-5 h-5 bg-primary" />

            {/* Top accent bar */}
            <div className="h-[3px] w-full bg-primary mb-1.5" />

            {/* Video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              aria-label="Geo Petroleum one-stop-shop animation"
              className="w-full h-full object-contain block"
            >
              <source src="/images/home/GeoOneStopShop.mp4" type="video/mp4" />
            </video>

            {/* Bottom label bar */}
            <div className="mt-1.5 px-4 py-2.5 bg-[#f9f9f7] border-t border-[#ebebeb] flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#595959]">
                Geo Petroleum — One Stop Shop
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary inline-block animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest text-[#595959]">
                  Houston, TX
                </span>
              </span>
            </div>
          </div>

          {/* Floating yellow badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="absolute -bottom-5 -left-4 hidden sm:flex items-center gap-2.5
                       bg-accent text-[#0d0d0d] px-4 py-2.5 shadow-md
                       font-black text-xs uppercase tracking-widest"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <span>⚡</span>
            <span>Full-Service Provider</span>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Bottom green bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="absolute bottom-0 left-0 right-0 z-20 bg-primary"
      >
        <div
          className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-4
                        flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p
            className="text-white text-sm sm:text-base font-bold uppercase tracking-wider text-center sm:text-left"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Powering Safe, Compliant &amp; Modern Fuel Operations Across Texas
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <div className="h-px w-8 bg-white opacity-40" />
            <span className="text-white text-xs uppercase tracking-widest opacity-80">
              Est. Houston, TX
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero_Home;
