import React from "react";
import * as motion from "framer-motion/client";
import {
  Fuel,
  Truck,
  Server,
  Plane,
  Factory,
  HardHat,
} from "lucide-react";

const TANK_SPEC_ROWS = [
  {
    standard: "UL-142 Atmospheric AST",
    wall: "Single or Double-Wall Steel",
    fireRating: "Standard Atmospheric (No Thermal Core)",
    impactRating: "Standard Industrial Gauge Steel",
    containment: "Exterior Dike or Double-Wall Interstitial",
    capacity: "300 – 50,000 Gallons",
  },
  {
    standard: "STI Flameshield® AST",
    wall: "Tight-Wrap 360° Double-Wall Steel",
    fireRating: "2-Hour Fire Exposure (SwRI 97-04)",
    impactRating: "Fire Endurance Rated",
    containment: "Built-In 110% Secondary Steel Wall",
    capacity: "300 – 25,000 Gallons",
  },
  {
    standard: "UL-2085 STI Fireguard® AST",
    wall: "Double-Wall Steel + Porous Concrete Core",
    fireRating: "2-Hour 2,000°F Furnace Fire (75% Less Heat)",
    impactRating: ".30-06 Ballistic & 12,000 lb @ 10 MPH",
    containment: "No Exterior Concrete Dike; 50% Less Setback",
    capacity: "500 – 30,000 Gallons",
  },
  {
    standard: "UL-58 / STI-P3® Underground (UST)",
    wall: "Double-Wall Steel + Dielectric Coating & Anodes",
    fireRating: "Subsurface Earth-Covered Protection",
    impactRating: "H-20 Highway Traffic Slab Load Rated",
    containment: "360° Interstitial Vacuum / Brine Monitoring",
    capacity: "1,000 – 40,000 Gallons",
  },
];

const SECTORS = [
  {
    sector: "Retail Fuel Stations & Travel Centers",
    role: "High-Throughput Multi-Product USTs",
    details:
      "Multi-compartment STI-P3® and composite underground storage systems engineered for unleaded, super, diesel, E85, and DEF dispensing.",
    icon: Fuel,
  },
  {
    sector: "Commercial Trucking & Municipal Fleets",
    role: "Turnkey Fleet Fueling Depots",
    details:
      "Skid-mounted UL-142 and UL-2085 diesel/DEF tank packages complete with fleet cardlocks, high-flow pumps, and inventory telematics.",
    icon: Truck,
  },
  {
    sector: "Hospitals & Data Centers",
    role: "Mission-Critical Generator Storage",
    details:
      "UL-2085 Fireguard® belly tanks and bulk day-tank supply vessels meeting NFPA 110, NFPA 30, and urban Fire Marshal setback codes.",
    icon: Server,
  },
  {
    sector: "Aviation FBOs & Helipads",
    role: "Jet-A & Avgas Storage Systems",
    details:
      "Epoxy-lined steel tanks with floating suction assemblies, stainless piping, and filtration cabinets for clean aviation fuel handling.",
    icon: Plane,
  },
  {
    sector: "Industrial & Petrochemical Plants",
    role: "Bulk Chemical & Lubricant Vessels",
    details:
      "Heavy-gauge vertical and horizontal atmospheric vessels engineered with custom flanged nozzles, manways, and EPA SPCC containment.",
    icon: Factory,
  },
  {
    sector: "Construction, Ag & Remote Job Sites",
    role: "Heavy-Duty Skid & Saddle Tanks",
    details:
      "Relocatable steel skid tanks with integrated spill basins, fork pockets, lifting lugs, and solar or 120V transfer pumps.",
    icon: HardHat,
  },
];

const SpecsTable_FTM: React.FC = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-[#f9f8f5] text-[#1a1a1a] overflow-hidden border-t border-[#e2e1db]">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 z-10">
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
              Engineering Specifications
            </span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            UL &amp; STI{" "}
            <span className="text-primary">Tank Standards Matrix</span>
          </h2>
          <div className="mt-5 flex justify-center">
            <div className="h-[3px] w-14 bg-accent" />
          </div>
          <p
            className="mt-5 text-[#555] text-base sm:text-lg leading-relaxed"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            Compare thermal fire endurance, ballistic ratings, secondary
            containment rules, and capacity ranges across our certified steel
            tank lines.
          </p>
        </motion.div>

        {/* Engineering Table */}
        <div className="relative border border-[#d8d8d8] bg-white p-1 shadow-sm mb-20">
          <div className="h-[3px] w-full bg-primary" />
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Comparison of UL-142, STI Flameshield, UL-2085 Fireguard, and
                STI-P3 fuel storage tank standards
              </caption>
              <thead>
                <tr
                  className="bg-[#1a1a1a] text-white text-[11px] uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  <th className="px-5 py-4 font-bold">Tank Standard</th>
                  <th className="px-5 py-4 font-bold">Wall Architecture</th>
                  <th className="px-5 py-4 font-bold">Fire Endurance</th>
                  <th className="px-5 py-4 font-bold">Impact / Load Rating</th>
                  <th className="px-5 py-4 font-bold">Containment &amp; Siting</th>
                  <th className="px-5 py-4 font-bold">Capacity Range</th>
                </tr>
              </thead>
              <tbody
                className="divide-y divide-[#ececec] text-[13px] text-[#444]"
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              >
                {TANK_SPEC_ROWS.map((row, idx) => (
                  <tr
                    key={row.standard}
                    className={
                      idx % 2 === 0
                        ? "bg-white hover:bg-primary/[0.03] transition-colors"
                        : "bg-[#fafaf8] hover:bg-primary/[0.03] transition-colors"
                    }
                  >
                    <td className="px-5 py-4 font-bold text-[#1a1a1a]">
                      {row.standard}
                    </td>
                    <td className="px-5 py-4">{row.wall}</td>
                    <td className="px-5 py-4">{row.fireRating}</td>
                    <td className="px-5 py-4">{row.impactRating}</td>
                    <td className="px-5 py-4">{row.containment}</td>
                    <td className="px-5 py-4 font-semibold text-primary whitespace-nowrap">
                      {row.capacity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sectors Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span
            className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary block mb-3"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Industries Served
          </span>
          <h3
            className="text-2xl sm:text-3xl font-black text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Engineered for Commercial, Retail &amp; Mission-Critical Fueling
          </h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECTORS.map(({ sector, role, details, icon: Icon }, i) => (
            <motion.div
              key={sector}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              viewport={{ once: true }}
              className="border border-[#e0e0e0] bg-white p-6 hover:border-primary transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 flex items-center justify-center bg-primary/10 text-primary shrink-0">
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </div>
                <div>
                  <h4
                    className="text-[14px] font-black text-[#1a1a1a]! leading-tight"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {sector}
                  </h4>
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider text-primary"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {role}
                  </span>
                </div>
              </div>
              <p
                className="text-[13px] text-[#666] leading-relaxed"
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              >
                {details}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecsTable_FTM;

