import * as motion from "framer-motion/client";
import Link from "next/link";

const Intro_FTM = () => {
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

      <div
        className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 z-10
                      grid lg:grid-cols-2 gap-16 lg:gap-20 items-center"
      >
        {/* LEFT */}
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
                Factory-to-Forecourt Integration
              </span>
            </div>
            <span className="text-[10px] font-medium tracking-wider text-[#666] border border-[#e0e0e0] px-2 py-1 rounded-sm bg-[#fafafa]">
              Houston Fabrication
            </span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Single-Source{" "}
            <span className="text-primary">
              Tank Fabrication, Rigging &amp; Regulatory Startup
            </span>
          </h2>

          <div className="mt-6 mb-6 flex justify-center lg:justify-start">
            <div className="h-[3px] w-14 bg-accent" />
          </div>

          <div
            className="space-y-5"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            <p className="text-[#555] text-base sm:text-[17px] leading-relaxed">
              Most petroleum contractors rely on out-of-state tank brokers,
              creating long lead times, freight delays, and split warranty
              responsibility. Under{" "}
              <strong>The APEC Group</strong> umbrella,{" "}
              <strong>Geo Petroleum</strong> partners directly with our sister
              manufacturing division,{" "}
              <a
                href="https://www.metalproductsusa.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                Metal Products USA
              </a>
              , to fabricate custom UL-listed tanks right here in Houston and
              deploy our own PEI-certified installation crews to your site.
            </p>

            {/* Semantic AST vs UST Selection Table */}
            <div className="overflow-x-auto my-8 border border-[#eaeaea] rounded-sm shadow-sm text-left">
              <table className="w-full text-left text-sm text-[#444]">
                <thead
                  className="bg-[#f7f7f7] text-[#1a1a1a] font-bold uppercase tracking-wider text-[11px]"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  <tr>
                    <th className="px-4 py-3 border-b border-[#eaeaea]">
                      Configuration
                    </th>
                    <th className="px-4 py-3 border-b border-[#eaeaea]">
                      Design Standards
                    </th>
                    <th className="px-4 py-3 border-b border-[#eaeaea]">
                      Primary Use Case
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="px-4 py-3 border-b border-[#eaeaea] font-semibold text-[#1a1a1a]">
                      Aboveground (AST)
                    </td>
                    <td className="px-4 py-3 border-b border-[#eaeaea]">
                      UL-142, UL-2085 Fireguard®, Flameshield®
                    </td>
                    <td className="px-4 py-3 border-b border-[#eaeaea]">
                      Fleet depots, generators, bulk plants, tight urban lots
                    </td>
                  </tr>
                  <tr className="bg-[#fafafa]">
                    <td className="px-4 py-3 font-semibold text-[#1a1a1a]">
                      Underground (UST)
                    </td>
                    <td className="px-4 py-3">
                      UL-58, STI-P3®, Composite Double-Wall
                    </td>
                    <td className="px-4 py-3">
                      Retail C-stores, travel centers, high-throughput forecourts
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              viewport={{ once: true }}
              className="border-l-[3px] border-primary pl-5 py-1 text-left"
            >
              <p className="text-[#444] text-base sm:text-[17px] leading-relaxed italic">
                Need help choosing between bare-steel UL-142 and thermally
                insulated UL-2085 tanks? Read our{" "}
                <Link
                  href="/blogs/ul-142-vs-ul-2085-fuel-storage-tanks-texas"
                  className="text-primary hover:underline font-semibold not-italic"
                >
                  Texas Operator&apos;s Guide to UL-142 vs. UL-2085 Storage
                  Tanks
                </Link>
                .
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT: Technical Blueprint Schematic Panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          viewport={{ once: true }}
        >
          <div className="relative border border-[#d8d8d8] bg-[#161918] text-white p-1 shadow-sm">
            <div className="absolute -top-px -left-px w-5 h-5 bg-primary" />
            <div className="absolute -top-px -right-px w-5 h-5 bg-primary" />
            <div className="absolute -bottom-px -left-px w-5 h-5 bg-primary" />
            <div className="absolute -bottom-px -right-px w-5 h-5 bg-primary" />
            <div className="h-[3px] w-full bg-primary" />

            <div className="p-6 sm:p-8 relative overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.12]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(0,166,81,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(0,166,81,0.35) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    CAD Cross-Section // UL-2085 Fireguard®
                  </span>
                  <span
                    className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 border border-primary/40 text-primary bg-primary/10"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    2,000°F / 2-Hr Rated
                  </span>
                </div>

                {/* SVG Multi-Wall Tank Cross-Section Diagram */}
                <svg
                  viewBox="0 0 520 260"
                  role="img"
                  aria-label="Cross-section blueprint of a UL-2085 Fireguard double-wall insulated steel fuel tank"
                  className="w-full h-auto my-2"
                >
                  {/* Vent risers */}
                  <rect
                    x="150"
                    y="16"
                    width="14"
                    height="36"
                    fill="#252b28"
                    stroke="#00a651"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="144"
                    y="10"
                    width="26"
                    height="8"
                    fill="#00a651"
                  />
                  <rect
                    x="253"
                    y="22"
                    width="14"
                    height="30"
                    fill="#252b28"
                    stroke="#f5c518"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="246"
                    y="16"
                    width="28"
                    height="7"
                    fill="#f5c518"
                  />
                  <rect
                    x="356"
                    y="18"
                    width="12"
                    height="46"
                    fill="#252b28"
                    stroke="#00a651"
                    strokeWidth="1.5"
                  />

                  {/* Outer Secondary Steel Wall */}
                  <rect
                    x="48"
                    y="50"
                    width="424"
                    height="156"
                    rx="28"
                    fill="#202623"
                    stroke="#00a651"
                    strokeWidth="2.5"
                  />

                  {/* Porous Lightweight Concrete Insulation Layer */}
                  <rect
                    x="62"
                    y="64"
                    width="396"
                    height="128"
                    rx="20"
                    fill="#2f3733"
                    stroke="#7ee2a8"
                    strokeWidth="1.2"
                    strokeDasharray="5 3"
                  />

                  {/* Primary UL Steel Inner Tank */}
                  <rect
                    x="84"
                    y="84"
                    width="352"
                    height="88"
                    rx="12"
                    fill="#111614"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />

                  {/* Fuel Level Fill */}
                  <rect
                    x="88"
                    y="116"
                    width="344"
                    height="52"
                    rx="8"
                    fill="rgba(0,166,81,0.22)"
                  />
                  <line
                    x1="88"
                    y1="116"
                    x2="432"
                    y2="116"
                    stroke="#00a651"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />

                  {/* Steel Saddles */}
                  <polygon
                    points="110,206 146,206 158,236 98,236"
                    fill="#2b312e"
                    stroke="#888"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="374,206 410,206 422,236 362,236"
                    fill="#2b312e"
                    stroke="#888"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="32"
                    y1="237"
                    x2="488"
                    y2="237"
                    stroke="#555"
                    strokeWidth="2"
                  />

                  {/* Callout Labels */}
                  <text
                    x="157"
                    y="46"
                    fill="#9ee6bc"
                    fontSize="8.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    ATG / FILL
                  </text>
                  <text
                    x="260"
                    y="46"
                    fill="#f5c518"
                    fontSize="8.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    EMERG. VENT
                  </text>
                  <text
                    x="362"
                    y="46"
                    fill="#9ee6bc"
                    fontSize="8.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    INTERSTITIAL
                  </text>
                  <text
                    x="260"
                    y="105"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    PRIMARY UL STEEL CONTAINMENT VESSEL
                  </text>
                  <text
                    x="260"
                    y="77"
                    fill="#c8d4ce"
                    fontSize="8.5"
                    fontWeight="600"
                    textAnchor="middle"
                  >
                    3&quot; POROUS CONCRETE THERMAL INSULATION (75% LESS HEAT
                    TRANSFER)
                  </text>
                  <text
                    x="260"
                    y="198"
                    fill="#00a651"
                    fontSize="8.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    360° OUTER STEEL SECONDARY CONTAINMENT + BALLISTIC SHIELD
                  </text>
                </svg>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-[#9aa39e]">
                      Ballistic Rating
                    </span>
                    <span className="text-xs font-bold text-white">
                      .30-06 Rifle Tested
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-[#9aa39e]">
                      Vehicle Impact
                    </span>
                    <span className="text-xs font-bold text-white">
                      12,000 lb @ 10 MPH
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="block text-[10px] uppercase tracking-widest text-[#9aa39e]">
                      Containment Dike
                    </span>
                    <span className="text-xs font-bold text-primary">
                      Not Required (UL-2085)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 py-3 bg-[#111413] flex items-center justify-between border-t border-white/10">
              <span
                className="text-[10px] uppercase tracking-[0.18em] text-[#9aa39e]"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Fabricated by Metal Products USA · Houston, TX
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

export default Intro_FTM;

