import FAQ from "@/components/faq";
import * as motion from "framer-motion/client";

const faqs = [
  {
    question:
      "What is the difference between a UL-142 tank and a UL-2085 Fireguard® tank?",
    answer:
      "UL-142 certifies atmospheric single-wall and double-wall steel aboveground tanks without thermal insulation, typically requiring full NFPA 30 property-line setbacks or exterior concrete dikes. UL-2085 STI Fireguard® tanks incorporate lightweight porous concrete insulation between double steel walls, passing a 2-hour 2,000°F furnace fire test, .30-06 ballistic resistance, and 12,000-lb vehicle impact testing — allowing up to 50% smaller property setbacks without exterior concrete dikes.",
  },
  {
    question: "Who manufactures Geo Petroleum's fuel storage tanks?",
    answer:
      "All custom steel storage tanks are fabricated in Houston, Texas by our sister division Metal Products USA under The APEC Group umbrella, while Geo Petroleum's PEI-certified crews manage site engineering, rigging, piping, ATG integration, and TCEQ/EPA regulatory registration. This factory-to-forecourt integration eliminates third-party broker markups and scheduling delays.",
  },
  {
    question: "What tank capacities and custom configurations can you build?",
    answer:
      "We fabricate cylindrical and rectangular steel storage vessels ranging from 300 gallons to 50,000 gallons in single-wall, double-wall, and multi-compartment configurations (such as split diesel/DEF or regular/super unleaded compartments). Custom factory packages include structural steel skids, saddles, OSHA stairs and catwalks, submersible pump risers, internal epoxy linings for jet fuel or biodiesel, and pre-plumbed dispensing cabinets.",
  },
  {
    question:
      "Do you handle TCEQ tank registration, permitting, and SPCC plans in Texas?",
    answer:
      "Yes. Geo Petroleum manages the entire Texas regulatory lifecycle — including local Fire Marshal (AHJ) plan submittals, TCEQ Title 30 TAC Chapter 334 construction notifications and UST/AST registrations, Professional Engineer (P.E.)-certified EPA 40 CFR Part 112 SPCC plans for facilities exceeding 1,320 gallons of aboveground storage, and startup hydrostatic/tightness testing.",
  },
  {
    question:
      "Do you manufacture and install both Underground (UST) and Aboveground (AST) tanks?",
    answer:
      "Yes. In addition to UL-142, UL-2085 Fireguard®, and STI Flameshield® aboveground tanks, we supply and install UL-58 / STI-P3® cathodically protected steel and composite double-wall Underground Storage Tanks (USTs) in full compliance with PEI RP100, PEI RP200, and TCEQ Chapter 334 secondary containment standards.",
  },
  {
    question:
      "Which industries and facilities use your fuel storage tank systems?",
    answer:
      "We engineer and install fuel storage systems for retail gas stations and travel centers, commercial trucking and municipal fleet depots, hospital and data center mission-critical backup generators, aviation FBOs, construction and agricultural yards, and petrochemical industrial facilities across Houston, Texas, and the Southeast United States.",
  },
];

const FAQ_FTM = () => {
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
        className="absolute top-0 right-0 w-52 h-full pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span
              className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Got Questions?
            </span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-5 flex justify-center">
            <div className="h-[3px] w-14 bg-accent" />
          </div>
          <p
            className="mt-5 text-[#666] text-base leading-relaxed"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            Answers on UL-142 vs. UL-2085 specifications, custom tank
            capacities, Fire Marshal setbacks, and TCEQ permitting.
          </p>
        </motion.div>
        <div className="max-w-3xl mx-auto">
          <FAQ faqs={faqs} />
        </div>
      </div>
    </section>
  );
};

export default FAQ_FTM;

