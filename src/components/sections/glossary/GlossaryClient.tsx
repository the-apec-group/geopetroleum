"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, BookOpen, ShieldCheck, ChevronRight, X, ArrowUpRight, BookMarked, Table } from "lucide-react";
import { GLOSSARY_CATEGORIES, GLOSSARY_TERMS } from "@/data/glossary";

export default function GlossaryClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.acronym.toLowerCase().includes(q) ||
        item.shortDefinition.toLowerCase().includes(q) ||
        item.fullDetails.toLowerCase().includes(q) ||
        item.standards.some((s) => s.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#f5f4f0] text-[#1a1a1a]">
      {/* ── HERO BANNER ── */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 bg-[#161616] text-white overflow-hidden border-b border-[#2e2e2e]">
        {/* Engineering grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Top green accent strip */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-primary" />

        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-none mb-6">
              <BookMarked className="w-3.5 h-3.5 text-primary" />
              <span
                className="text-[11px] font-black uppercase tracking-[0.2em] text-[#ccc]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Technical Definitions & Statutory Reference
              </span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white mb-6 leading-[1.1]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Petroleum & Environmental <br />
              <span className="text-primary">Compliance Glossary</span>
            </h1>

            <p
              className="text-[#aaa] text-base sm:text-lg leading-relaxed max-w-2xl"
              style={{ fontFamily: "var(--font-body), sans-serif" }}
            >
              Authoritative technical definitions and statutory explanations for underground storage tanks (USTs), aboveground storage tanks (ASTs), TCEQ Title 30 TAC regulations, SPCC plans, UL certifications, and commercial forecourt engineering.
            </p>
          </div>

          {/* Search Box in Hero */}
          <div className="mt-10 max-w-2xl relative">
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-[#888]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search terms, acronyms (e.g. UST, SPCC, UL 2085, TCEQ)..."
                className="w-full bg-[#202020] border border-[#3a3a3a] text-white pl-12 pr-10 py-4 text-sm sm:text-base focus:outline-none focus:border-primary transition-colors placeholder:text-[#666]"
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 text-[#888] hover:text-white transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#888]">
              <span>Search across {GLOSSARY_TERMS.length} curated industry terms</span>
              {searchQuery && (
                <span>Found {filteredTerms.length} matching definitions</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FILTER TABS ── */}
      <section className="bg-white border-b border-[#e5e4de] sticky top-16 lg:top-[68px] z-20 shadow-xs">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            {GLOSSARY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                  selectedCategory === cat
                    ? "bg-primary border-primary text-white"
                    : "bg-[#f9f9f7] border-[#e0e0e0] text-[#555] hover:border-[#bbb] hover:text-[#1a1a1a]"
                }`}
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── GLOSSARY LIST ── */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          {filteredTerms.length === 0 ? (
            <div className="bg-white border border-[#e0e0e0] p-12 text-center max-w-xl mx-auto my-8">
              <BookOpen className="w-10 h-10 text-[#bbb] mx-auto mb-4" />
              <h3
                className="text-lg font-bold text-[#1a1a1a] mb-2"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                No Matching Terms Found
              </h3>
              <p className="text-sm text-[#666] mb-6">
                We couldn&apos;t find any technical terms matching &ldquo;{searchQuery}&rdquo;. Try another acronym or reset your filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="px-5 py-2.5 bg-primary text-white text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredTerms.map((item, index) => {
                const isExpanded = expandedId === item.id;

                return (
                  <article
                    key={item.id}
                    id={item.id}
                    itemScope
                    itemType="https://schema.org/DefinedTerm"
                    className="relative bg-white border border-[#e0e0e0] hover:border-[#c5c4be] transition-all duration-200 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md"
                  >
                    {/* Top corner accent notch */}
                    <div className="absolute top-0 right-0 w-3 h-3 bg-primary" />

                    <div className="p-6 sm:p-8">
                      {/* Meta badges row */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2">
                          <span
                            className="px-2.5 py-1 bg-[#1a1a1a] text-white text-[11px] font-black tracking-widest uppercase"
                            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                          >
                            <span itemProp="termCode">{item.acronym}</span>
                          </span>
                          <span
                            className="text-[11px] text-[#777] font-semibold uppercase tracking-wider bg-[#f2f1ec] px-2.5 py-1 border border-[#e5e4de]"
                            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                          >
                            {item.category}
                          </span>
                          {item.comparisonTable && (
                            <span
                              className="inline-flex items-center gap-1 text-[11px] text-primary font-bold uppercase tracking-wider bg-primary/10 px-2.5 py-1 border border-primary/25"
                              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                            >
                              <Table className="w-3 h-3" />
                              Spec Table Included
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-bold text-[#aaa]">
                          #{String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Term Title */}
                      <h2
                        itemProp="name"
                        className="text-xl sm:text-2xl font-black text-[#1a1a1a] mb-4 tracking-tight leading-snug"
                        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                      >
                        {item.term}
                      </h2>

                      {/* Direct Answer Formula Callout */}
                      <div className="relative pl-4 py-3 bg-[#faf9f5] border-l-3 border-primary mb-5">
                        <p
                          itemProp="description"
                          className="text-[14px] text-[#333] font-medium leading-relaxed"
                          style={{ fontFamily: "var(--font-body), sans-serif" }}
                        >
                          {item.shortDefinition}
                        </p>
                      </div>

                      {/* Expandable Technical Details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden pt-2 pb-4 text-sm text-[#555] leading-relaxed border-t border-[#f0eee6] space-y-4"
                            style={{ fontFamily: "var(--font-body), sans-serif" }}
                          >
                            <div>
                              <span className="font-bold text-[#1a1a1a] block mb-1 uppercase tracking-wider text-xs" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
                                Engineering & Compliance Breakdown:
                              </span>
                              <p className="text-[#444] text-[13.5px] leading-relaxed">{item.fullDetails}</p>
                            </div>

                            {/* Structured Comparison Table */}
                            {item.comparisonTable && (
                              <div className="pt-2">
                                <span
                                  className="font-bold text-[#1a1a1a] block mb-2 uppercase tracking-wider text-[11px]"
                                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                                >
                                  {item.comparisonTable.caption || "Technical Specification & Comparison Matrix:"}
                                </span>
                                <div className="overflow-x-auto border border-[#e0e0e0] bg-[#faf9f5] shadow-xs">
                                  <table className="w-full text-left text-xs border-collapse">
                                    <thead>
                                      <tr className="bg-[#1a1a1a] text-white">
                                        {item.comparisonTable.headers.map((h, idx) => (
                                          <th
                                            key={idx}
                                            className="py-2.5 px-3 font-semibold uppercase tracking-wider border-b border-[#333] whitespace-nowrap"
                                            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                                          >
                                            {h}
                                          </th>
                                        ))}
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#e5e4de]">
                                      {item.comparisonTable.rows.map((row, rIdx) => (
                                        <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-[#f5f4f0]"}>
                                          {row.map((cell, cIdx) => (
                                            <td
                                              key={cIdx}
                                              className={`py-2 px-3 text-[#333] align-top ${
                                                cIdx === 0 ? "font-semibold text-[#1a1a1a]" : ""
                                              }`}
                                            >
                                              {cell}
                                            </td>
                                          ))}
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            )}

                            {/* Standards / Authorities */}
                            {item.standards.length > 0 && (
                              <div>
                                <span className="font-bold text-[#1a1a1a] block mb-1.5 uppercase tracking-wider text-[11px]" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
                                  Governing Standards & Rules:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {item.standards.map((std) => (
                                    <span
                                      key={std}
                                      className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#eef5ee] text-[#1c6628] px-2 py-0.5 border border-[#cbe3ce]"
                                    >
                                      <ShieldCheck className="w-3 h-3 shrink-0" />
                                      {std}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Related Terms */}
                            {item.relatedTerms && item.relatedTerms.length > 0 && (
                              <div className="pt-1">
                                <span className="text-[11px] text-[#888] font-bold uppercase tracking-wider mr-2" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
                                  Related Topics:
                                </span>
                                <span className="text-xs text-[#666]">
                                  {item.relatedTerms.join(" · ")}
                                </span>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Bottom Actions Row */}
                    <div className="px-6 sm:px-8 py-3.5 bg-[#fbfbfa] border-t border-[#f0eee6] flex items-center justify-between text-xs">
                      <button
                        onClick={() => toggleExpand(item.id)}
                        className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-primary hover:text-[#008f45] transition-colors cursor-pointer"
                        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                      >
                        <span>{isExpanded ? "Collapse Details" : "View Technical Standards"}</span>
                        <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`} />
                      </button>

                      {item.serviceLink && (
                        <Link
                          href={item.serviceLink.href}
                          className="inline-flex items-center gap-1 font-semibold text-[#666] hover:text-primary transition-colors"
                          style={{ fontFamily: "var(--font-body), sans-serif" }}
                        >
                          <span>{item.serviceLink.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* ── CONSULTATION CTA BANNER ── */}
          <div className="mt-16 bg-[#1e1e1e] text-white p-8 sm:p-12 border-l-4 border-primary relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span
                  className="text-[11px] font-black uppercase tracking-[0.22em] text-primary block mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Expert Regulatory Assistance
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Need Help Resolving TCEQ or UST Compliance?
                </h3>
                <p className="text-sm text-[#aaa] max-w-2xl leading-relaxed" style={{ fontFamily: "var(--font-body), sans-serif" }}>
                  Our licensed technicians and environmental consultants in Houston handle certified testing, AST/UST engineering, SPCC development, and NOV remediation across Texas.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href="tel:+18444364040"
                  className="px-5 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs font-bold uppercase tracking-wider text-center transition-colors"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Call 844-GEO-4040
                </a>
                <Link
                  href="/contact"
                  className="px-6 py-3.5 bg-primary hover:opacity-90 text-white text-xs font-black uppercase tracking-wider text-center transition-opacity"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Request Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
