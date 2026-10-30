"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV_ITEMS } from "@/components/constants";
import { MapPin, Phone, Clock, Mail, Linkedin, Facebook } from "lucide-react";

const SERVICE_LINKS = [
  {
    label: "Environmental Risk Assessment",
    href: "/services/environmental-risk-assessment",
  },
  {
    label: "Environmental Compliance",
    href: "/services/environmental-compliance-solutions",
  },
  {
    label: "Canopy Imaging Solutions",
    href: "/services/canopy-imaging-solutions",
  },
  {
    label: "Fuel Tank Manufacturing",
    href: "https://www.metalproductsusa.com/",
    external: true,
  },
  {
    label: "Compliance Glossary",
    href: "/glossary",
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#1a1a1a] text-white overflow-hidden">
      {/* ── Engineering grid texture ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* ── Diagonal stripe accent (right edge) ── */}
      <div
        className="absolute top-0 right-0 w-56 h-full pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #fff 14px, #fff 15px)",
        }}
      />

      {/* ── Green top border ── */}
      <div className="h-[3px] w-full bg-primary" />

      {/* ── Main footer grid ── */}
      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* ── Col 1: Brand (4 cols) ── */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link href="/" className="inline-block w-fit">
              <Image
                src="/logos/components/header/Geo-Petroleum.webp"
                alt="Geo Petroleum"
                width={180}
                height={60}
                style={{ height: "auto" }}
                className="w-auto max-h-12 brightness-0 invert"
              />
            </Link>

            <p
              className="text-[#b5b5b5] text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: "var(--font-body), sans-serif" }}
            >
              Delivering trusted environmental compliance, fuel infrastructure,
              and canopy solutions across Houston, Texas, and the Southeast for
              35+ years.
            </p>

            {/* Badge */}
            <div className="flex flex-wrap gap-2 pt-1">
              {["Licensed", "Certified", "Insured", "EPA & TCEQ"].map((b) => (
                <span
                  key={b}
                  className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 border border-primary/40 text-primary bg-primary/5"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {b}
                </span>
              ))}
            </div>

            {/* Socials (44x44px touch targets) */}
            <div className="flex items-center gap-3 pt-1">
              <span
                className="text-[10px] uppercase tracking-[0.2em] text-[#a3a3a3]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Follow
              </span>
              <div className="h-px w-4 bg-[#444]" />
              <div className="flex gap-2">
                <a
                  href="https://www.linkedin.com/company/geopetroleum"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Geo Petroleum on LinkedIn"
                  className="w-11 h-11 flex items-center justify-center border border-[#3a3a3a] text-[#b5b5b5] hover:border-primary hover:bg-primary hover:text-white transition-all duration-200"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Geo Petroleum on Facebook"
                  className="w-11 h-11 flex items-center justify-center border border-[#3a3a3a] text-[#b5b5b5] hover:border-primary hover:bg-primary hover:text-white transition-all duration-200"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* ── Col 2: Navigation (2 cols) ── */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2.5 mb-1">
              <div className="h-px w-5 bg-primary" />
              <span
                className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Navigate
              </span>
            </div>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-xs font-semibold uppercase tracking-wider text-[#b5b5b5] hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Services (3 cols) ── */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="flex items-center gap-2.5 mb-1">
              <div className="h-px w-5 bg-primary" />
              <span
                className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Our Services
              </span>
            </div>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map(({ label, href, external }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target={external ? "_blank" : "_self"}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="text-xs text-[#b5b5b5] hover:text-white transition-colors duration-200 flex items-center gap-2 group leading-snug"
                    style={{ fontFamily: "var(--font-body), sans-serif" }}
                  >
                    <span className="text-[10px] text-primary opacity-70 group-hover:opacity-100 transition-opacity shrink-0">
                      →
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Contact (3 cols) ── */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="flex items-center gap-2.5 mb-1">
              <div className="h-px w-5 bg-primary" />
              <span
                className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Contact Us
              </span>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="w-7 h-7 flex items-center justify-center bg-primary/15 border border-primary/30 text-primary shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span
                  className="text-xs text-[#b5b5b5] leading-relaxed"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  5050 N Sam Houston Pkwy W, Suite #300
                  <br />
                  Houston, TX 77086
                </span>
              </li>

              <li className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center bg-primary/15 border border-primary/30 text-primary shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <a
                  href="tel:844-GEO-4040"
                  className="text-xs text-[#b5b5b5] hover:text-white transition-colors duration-200 font-semibold"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  844-GEO-4040
                </a>
              </li>

              <li className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center bg-primary/15 border border-primary/30 text-primary shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <a
                  href="mailto:info@geopetroleum.com"
                  className="text-xs text-[#b5b5b5] hover:text-white transition-colors duration-200"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  info@geopetroleum.com
                </a>
              </li>

              <li className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center bg-primary/15 border border-primary/30 text-primary shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                </span>
                <span
                  className="text-xs text-[#b5b5b5]"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  Mon – Fri: 8:00 AM – 5:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative border-t border-[#2a2a2a]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <p
              className="text-[11px] text-[#a3a3a3]"
              style={{ fontFamily: "var(--font-body), sans-serif" }}
            >
              © {new Date().getFullYear()} Geo Petroleum. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-[11px] text-[#a3a3a3]">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <span>·</span>
              <Link
                href="/terms-of-use"
                className="hover:text-white transition-colors"
              >
                Terms of Use
              </Link>
            </div>
          </div>

          <a
            href="https://www.northernware.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-[#a3a3a3] hover:text-[#d4d4d4] transition-colors duration-200 tracking-wide"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            powered by{" "}
            <span className="text-[#c7c7c7] font-semibold">northernware</span> —{" "}
            <span className="italic text-[#a3a3a3]">
              build superior software
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
