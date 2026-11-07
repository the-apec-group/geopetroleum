import { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Geo Petroleum API & AI Agent Documentation | Knowledge Corpus & OpenAPI",
  description:
    "Developer and AI agent documentation for Geo Petroleum's public Knowledge API (/api/llm), OpenAPI 3.1 specification (/openapi.json), Markdown content negotiation, and llms.txt corpus.",
  alternates: {
    canonical: "https://www.geopetroleum.com/developers",
  },
  openGraph: {
    title: "Geo Petroleum API & AI Agent Documentation | Geo Petroleum",
    description:
      "Query verified TCEQ Chapter 334 rules, UL-142/UL-2085 tank specs, Phase I/II ESA standards, and submit B2B inquiries via Geo Petroleum's OpenAPI-documented endpoints.",
    url: "https://www.geopetroleum.com/developers",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geo Petroleum API & AI Agent Documentation",
    description:
      "Public OpenAPI 3.1 spec, /api/llm JSON corpus, Markdown negotiation, and llms.txt endpoints for AI agents and RAG pipelines.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const ENDPOINTS = [
  {
    method: "GET",
    path: "/api/llm",
    operationId: "queryGeoPetroleumKnowledge",
    auth: "None (Public Read-Only)",
    desc: "Structured JSON knowledge graph covering corporate entity data, environmental & petroleum services, 14+ technical glossary definitions, engineering articles, and FAQs. Supports ?q=<keyword> and ?section=all|entity|services|glossary|blogs|faqs.",
  },
  {
    method: "GET",
    path: "/openapi.json",
    operationId: "getOpenApiSpec",
    auth: "None (Public Read-Only)",
    desc: "Machine-readable OpenAPI 3.1.0 specification with typed parameter schemas, operationIds, response payloads, and structured error formats for LLM function calling.",
  },
  {
    method: "POST",
    path: "/api/contact",
    operationId: "submitGeoPetroleumInquiry",
    auth: "None (IP Rate Limited: 3 req / 60s)",
    desc: "Submits a commercial consultation or project quote request for Phase I/II ESAs, TCEQ compliance testing, UL-142/UL-2085 storage tanks, or canopy imaging.",
  },
  {
    method: "GET",
    path: "/llms.txt & /llms-full.txt",
    operationId: "getLlmContextCorpus",
    auth: "None (Public Read-Only)",
    desc: "Plain-text Markdown context summary (/llms.txt) with agent when-to-use instructions and complete engineering specification tables (/llms-full.txt).",
  },
];

export default function DevelopersPage() {
  return (
    <>
      <BreadcrumbSchema
        id="developers-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          {
            name: "API & AI Documentation",
            item: "https://www.geopetroleum.com/developers",
          },
        ]}
      />

      <main id="main-content" className="flex flex-col bg-[#f5f4f0]">
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 border-b border-[#dedcd4] overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.07) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-16 z-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span
                className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Machine-Readable Infrastructure
              </span>
            </div>

            <h1
              className="text-3xl sm:text-5xl font-black leading-tight text-[#1a1a1a]! max-w-3xl"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Geo Petroleum <span className="text-primary">API</span> &amp; AI
              Agent Documentation
            </h1>

            <div className="mt-6 mb-6">
              <div className="h-[3px] w-14 bg-accent" />
            </div>

            <p
              className="text-[#555] text-base sm:text-lg leading-relaxed max-w-2xl"
              style={{ fontFamily: "var(--font-body), sans-serif" }}
            >
              Public, zero-authentication endpoints enabling AI procurement
              assistants, environmental compliance tools, and RAG systems to
              retrieve verified TCEQ Title 30 TAC Chapter 334 testing schedules,
              UL-142 / UL-2085 tank specifications, and ASTM ESA standards.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/openapi.json"
                className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-[#008f45] transition-colors"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                OpenAPI 3.1 Spec (/openapi.json) →
              </a>
              <a
                href="/api/llm"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#c8c8c8] bg-white text-[#1a1a1a] text-xs font-bold uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Live JSON Corpus (/api/llm)
              </a>
              <a
                href="/llms.txt"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#c8c8c8] bg-white text-[#1a1a1a] text-xs font-bold uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                llms.txt
              </a>
            </div>
          </div>
        </section>

        {/* Endpoints & Examples */}
        <section className="py-20 bg-white">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
            {/* Authentication & Content Negotiation */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-[#e0e0e0] bg-[#fafaf8] p-6">
                <div className="h-[3px] w-12 bg-primary mb-4" />
                <h2
                  className="text-lg font-black text-[#1a1a1a]! mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Authentication &amp; Rate Limits
                </h2>
                <p
                  className="text-sm text-[#555] leading-relaxed"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  All read endpoints (<code>/api/llm</code>,{" "}
                  <code>/openapi.json</code>, <code>/llms.txt</code>,{" "}
                  <code>/llms-full.txt</code>) are public and require{" "}
                  <strong>no API key or Bearer token</strong>. Write endpoints (
                  <code>POST /api/contact</code>) enforce a sliding-window limit
                  of 3 requests per 60 seconds per client IP and return
                  structured JSON error codes (<code>code</code>,{" "}
                  <code>message</code>, <code>resolution</code>).
                </p>
              </div>

              <div className="border border-[#e0e0e0] bg-[#fafaf8] p-6">
                <div className="h-[3px] w-12 bg-primary mb-4" />
                <h2
                  className="text-lg font-black text-[#1a1a1a]! mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Markdown Content Negotiation
                </h2>
                <p
                  className="text-sm text-[#555] leading-relaxed"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  Every public route on <code>www.geopetroleum.com</code>{" "}
                  supports HTTP content negotiation. Send{" "}
                  <code>Accept: text/markdown</code> on any page URL to receive
                  a token-efficient <code>text/markdown; charset=utf-8</code>{" "}
                  representation with <code>Vary: Accept</code> instead of HTML.
                </p>
              </div>
            </div>

            {/* Endpoints List */}
            <div>
              <h2
                className="text-2xl sm:text-3xl font-black text-[#1a1a1a]! mb-6"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Available Endpoints
              </h2>
              <div className="divide-y divide-[#e8e8e8] border border-[#dcdcdc]">
                {ENDPOINTS.map((ep) => (
                  <div key={ep.path} className="p-6 bg-white">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span
                        className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-1 ${
                          ep.method === "POST"
                            ? "bg-[#1a1a1a] text-white"
                            : "bg-primary text-white"
                        }`}
                        style={{
                          fontFamily: "var(--font-montserrat), sans-serif",
                        }}
                      >
                        {ep.method}
                      </span>
                      <code className="text-sm font-bold text-[#1a1a1a]">
                        {ep.path}
                      </code>
                      <span className="text-xs text-[#666] ml-auto">
                        {ep.auth}
                      </span>
                    </div>
                    <p
                      className="text-sm text-[#555] leading-relaxed"
                      style={{ fontFamily: "var(--font-body), sans-serif" }}
                    >
                      {ep.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Example Requests */}
            <div>
              <h2
                className="text-2xl sm:text-3xl font-black text-[#1a1a1a]! mb-6"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Example Requests
              </h2>
              <div className="space-y-5">
                <div className="border border-[#2a2f2d] bg-[#161918] text-[#e8efeb] p-5 overflow-x-auto">
                  <p className="text-[11px] uppercase tracking-widest text-primary font-bold mb-2">
                    1. Search Tank Standards in Structured JSON
                  </p>
                  <pre className="text-xs leading-relaxed">
                    <code>{`curl -sS "https://www.geopetroleum.com/api/llm?section=glossary&q=UL%202085"`}</code>
                  </pre>
                </div>

                <div className="border border-[#2a2f2d] bg-[#161918] text-[#e8efeb] p-5 overflow-x-auto">
                  <p className="text-[11px] uppercase tracking-widest text-primary font-bold mb-2">
                    2. Fetch Any Page as Clean Markdown
                  </p>
                  <pre className="text-xs leading-relaxed">
                    <code>{`curl -sS -H "Accept: text/markdown" "https://www.geopetroleum.com/services/fuel-tank-manufacturing"`}</code>
                  </pre>
                </div>

                <div className="border border-[#2a2f2d] bg-[#161918] text-[#e8efeb] p-5 overflow-x-auto">
                  <p className="text-[11px] uppercase tracking-widest text-primary font-bold mb-2">
                    3. Submit a Commercial Project Inquiry
                  </p>
                  <pre className="text-xs leading-relaxed">
                    <code>{`curl -sS -X POST "https://www.geopetroleum.com/api/contact" \\
  -H "Content-Type: application/json" \\
  -d '{
    "fullName": "Jordan Taylor",
    "companyName": "Gulf Coast Fleet Logistics",
    "email": "jtaylor@example.com",
    "serviceNeeded": "Fuel Tank Manufacturing (UL-142 / UL-2085)",
    "siteScope": "Houston, TX (12,000-gal diesel depot)",
    "message": "Requesting quote for double-wall UL-2085 Fireguard tank + SPCC plan."
  }'`}</code>
                  </pre>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#ececec] flex flex-wrap items-center justify-between gap-4">
              <p
                className="text-sm text-[#555]"
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              >
                Need human engineering support? Reach our Houston headquarters
                directly.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-[#008f45] transition-colors"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Contact Engineering Team →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

