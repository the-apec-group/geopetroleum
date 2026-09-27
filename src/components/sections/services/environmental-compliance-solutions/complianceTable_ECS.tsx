"use client";

import React from "react";
import { motion } from "framer-motion";
import { Table, ShieldAlert, CheckCircle2, Wrench, Cpu, Gauge, Fuel } from "lucide-react";

const COMPLIANCE_ROWS = [
  {
    category: "Electronic Line Leak Detector (ELLD)",
    rule: "TCEQ 30 TAC §334.50(b)(2) & EPA §280.44",
    frequency: "Annual (12 Months)",
    equipment: "Pressurized underground product piping lines & STPs",
    mandate: "Must trigger pump shutdown at simulated 3.0 GPH leak at 10 PSI; immediate delivery freeze if failed",
  },
  {
    category: "Stage I Vapor Recovery Pressure Decay",
    rule: "TCEQ 30 TAC §115.221 & EPA Stage I Rules",
    frequency: "Annual (12 Months)",
    equipment: "Vapor recovery adaptors, dry-break poppet valves, PV vents",
    mandate: "Ensures volatile organic compounds (VOCs) are contained; failure incurs Notice of Violation (NOV)",
  },
  {
    category: "Hydrostatic Spill Bucket Integrity",
    rule: "TCEQ 30 TAC §334.48(g) & PEI RP1200",
    frequency: "Triennial (36 Months)",
    equipment: "Underground fill and vapor connection spill containment buckets",
    mandate: "1-hour liquid level hold or vacuum test; cracked buckets permit direct fuel release into subsoil",
  },
  {
    category: "Containment Sump Hydrostatic Testing",
    rule: "TCEQ 30 TAC §334.45(c) & PEI RP1200",
    frequency: "Triennial (36 Months)",
    equipment: "Submersible turbine pump (STP) sumps & dispenser under-pan sumps",
    mandate: "Must maintain constant water level test for 60 minutes; required for all double-walled systems",
  },
  {
    category: "Automatic Tank Gauge (ATG) Recertification",
    rule: "TCEQ 30 TAC §334.50(e) & EPA §280.40",
    frequency: "Annual (12 Months)",
    equipment: "ATG consoles (Veeder-Root TLS-350/450, Franklin INCON), probes & sensors",
    mandate: "Validation of 0.1/0.2 GPH leak detection accuracy, probe calibration, battery backup, and alarm relays",
  },
  {
    category: "30-Day Periodic Walkthrough Inspection",
    rule: "TCEQ 30 TAC §334.48 & EPA §280.36",
    frequency: "Monthly (Every 30 Days)",
    equipment: "Spill buckets, dispenser sumps, breakaway valves, hanging hardware",
    mandate: "Documented visual examination for seepage, fuel accumulation, debris, and active ATG alarm clears",
  },
  {
    category: "Cathodic Protection (CP) Survey",
    rule: "TCEQ 30 TAC §334.49 & NACE SP0285",
    frequency: "Triennial (36 Months)",
    equipment: "Sacrificial anode & impressed current cathodic protection on steel tanks",
    mandate: "NACE-certified test confirming minimum -850 mV structure-to-soil potential; prevent tank perforation",
  },
];

const BRAND_ENTITIES = [
  {
    brand: "Wayne / Dover Fueling Solutions",
    role: "Fuel Dispensers & Payment Systems",
    systems: "Wayne Ovation®, Helix™, Vista dispensers, iGEM electronic boards, and Wayne Nucleus/NAMOS integration.",
    icon: Fuel,
  },
  {
    brand: "OPW Fluid Transfer & Containment",
    role: "Containment Sumps, Nozzles & Flex Pipes",
    systems: "OPW Fibrelite sumps, Duralock flex connectors, 11A/11B automatic shut-off nozzles, and 21GV vapor check valves.",
    icon: Wrench,
  },
  {
    brand: "Franklin Fueling Systems (FE Petro)",
    role: "Submersible Turbine Pumps & Monitoring",
    systems: "FE Petro 1.5HP/2HP STP variable speed pumps, MagSHELL interstitial sensors, and INCON TS-550 ATG consoles.",
    icon: Cpu,
  },
  {
    brand: "Veeder-Root Automatic Tank Gauging",
    role: "ATG Consoles & Precision Probes",
    systems: "Veeder-Root TLS-350, TLS-450PLUS, Mag Plus magnetostrictive probes, interstitial liquid sensors, and PLLD line leak sensors.",
    icon: Gauge,
  },
  {
    brand: "Verifone Forecourt Solutions",
    role: "Point-of-Sale (POS) & EMV Interfaces",
    systems: "Verifone Commander™ site controllers, RubyCi consoles, and outdoor EMV chip reader compliance architectures.",
    icon: Cpu,
  },
  {
    brand: "Gilbarco Veeder-Root",
    role: "Dispensers & Submersible Equipment",
    systems: "Encore® 700 S dispensers, Red Jacket® submersible turbine pumps, and The Legacy® fleet commercial dispensers.",
    icon: Fuel,
  },
];

const ComplianceTable_ECS: React.FC = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-[#f9f8f5] text-[#1a1a1a] overflow-hidden border-t border-[#e2e1db]">
      {/* Background grid accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span
              className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              High-Density Regulatory Matrix
            </span>
            <div className="h-px w-8 bg-primary" />
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            TCEQ Title 30 TAC Chapter 334 <br />
            <span className="text-primary">UST Compliance &amp; Testing Schedule</span>
          </h2>

          <div className="mt-5 flex justify-center">
            <div className="h-[3px] w-14 bg-accent" />
          </div>

          <p
            className="mt-5 text-[#555] text-base sm:text-lg leading-relaxed"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            The Texas Commission on Environmental Quality (TCEQ) and EPA 40 CFR Part 280 mandate strict periodic inspections for commercial underground storage tank systems. Below is the statutory testing frequency schedule enforced across Houston and Texas fueling facilities.
          </p>
        </motion.div>

        {/* High Information Density Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative bg-white border border-[#dcdad3] shadow-md overflow-hidden mb-20"
        >
          <div className="bg-[#1a1a1a] px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#333]">
            <div className="flex items-center gap-2 text-white">
              <Table className="w-5 h-5 text-primary" />
              <span
                className="font-bold uppercase tracking-wider text-xs sm:text-sm"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Texas Storage Tank Statutory Testing Matrix
              </span>
            </div>
            <span className="text-[11px] text-[#999] uppercase tracking-wider font-semibold">
              Authority: TCEQ &middot; EPA Region 6 &middot; PEI RP1200
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-[#f0eee6] border-b border-[#d8d5cb] text-[#222]">
                  <th
                    className="py-3.5 px-4 font-bold uppercase tracking-wider w-[24%]"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    Testing / Inspection Scope
                  </th>
                  <th
                    className="py-3.5 px-4 font-bold uppercase tracking-wider w-[20%]"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    Statutory Rule Code
                  </th>
                  <th
                    className="py-3.5 px-4 font-bold uppercase tracking-wider w-[16%]"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    Mandatory Frequency
                  </th>
                  <th
                    className="py-3.5 px-4 font-bold uppercase tracking-wider w-[20%]"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    Regulated Components
                  </th>
                  <th
                    className="py-3.5 px-4 font-bold uppercase tracking-wider w-[20%]"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    Enforcement Consequence
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e4dc]">
                {COMPLIANCE_ROWS.map((row, i) => (
                  <tr
                    key={i}
                    className={`transition-colors ${
                      i % 2 === 0 ? "bg-white hover:bg-[#fbfaf7]" : "bg-[#f7f6f1] hover:bg-[#f1efe8]"
                    }`}
                  >
                    <td className="py-3 px-4 font-bold text-[#1a1a1a] align-top">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{row.category}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#555] font-mono text-xs align-top">
                      {row.rule}
                    </td>
                    <td className="py-3 px-4 text-[#1a1a1a] font-semibold align-top">
                      <span className="inline-block px-2 py-0.5 bg-[#eaf3eb] text-[#1c6628] border border-[#c4e0c8] text-xs font-bold rounded-xs">
                        {row.frequency}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-[#444] text-xs leading-relaxed align-top">
                      {row.equipment}
                    </td>
                    <td className="py-3 px-4 text-[#666] text-xs leading-relaxed align-top">
                      {row.mandate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Third-Party Brand & Forecourt Equipment Entity Co-occurrence */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="border-t border-[#dfddd5] pt-16"
        >
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary" />
              <span
                className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Forecourt Equipment Partnerships &amp; Service Systems
              </span>
              <div className="h-px w-8 bg-primary" />
            </div>

            <h3
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1a1a1a]! leading-tight"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Certified Testing &amp; Repair for <br />
              <span className="text-primary">Leading Petroleum Equipment Brands</span>
            </h3>

            <p
              className="mt-4 text-[#555] text-sm sm:text-base leading-relaxed"
              style={{ fontFamily: "var(--font-body), sans-serif" }}
            >
              Geo Petroleum certified environmental technicians and licensed UST specialists inspect, calibrate, and service forecourt systems from top global manufacturers. We provide authorized warranty support, preventative maintenance, and emergency compliance repairs across Houston and the Southeast.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BRAND_ENTITIES.map(({ brand, role, systems, icon: Icon }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="group relative bg-white border border-[#e0ded6] p-6 hover:border-primary hover:shadow-md transition-all duration-300"
              >
                <div className="absolute top-0 left-0 w-full h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 flex items-center justify-center bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4
                      className="font-bold text-[15px] text-[#1a1a1a] group-hover:text-primary transition-colors duration-200"
                      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                    >
                      {brand}
                    </h4>
                    <span className="text-[11px] text-[#888] font-semibold uppercase tracking-wider block">
                      {role}
                    </span>
                  </div>
                </div>
                <p
                  className="text-xs text-[#555] leading-relaxed mt-2"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  {systems}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Contextual Entity Anchor Callout */}
          <div className="mt-12 bg-white border-l-4 border-primary border-y border-r border-[#dcdad3] p-6 max-w-4xl mx-auto shadow-xs">
            <div className="flex items-start gap-4">
              <ShieldAlert className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <div>
                <h5
                  className="font-bold text-sm sm:text-base text-[#1a1a1a] mb-1"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Authorized Service &amp; Emergency UST Compliance in Houston, TX
                </h5>
                <p
                  className="text-xs sm:text-[13.5px] text-[#555] leading-relaxed"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  Authorized distributor and certified installer workflows for <strong>Wayne (Dover Fueling Solutions)</strong> fuel dispensers, <strong>OPW containment sumps</strong>, <strong>Franklin Fueling Systems (FE Petro)</strong> turbine pumps, <strong>Veeder-Root TLS consoles</strong>, and <strong>Verifone POS systems</strong>. All inspections are conducted under PEI RP1200, NFPA 30A, and TCEQ Title 30 TAC Chapter 334 regulations.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ComplianceTable_ECS;
