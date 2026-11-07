import * as motion from "framer-motion/client";
import {
  Factory,
  ShieldCheck,
  Award,
  Truck,
  ClipboardCheck,
  Wrench,
} from "lucide-react";

const FEATURES = [
  {
    icon: Factory,
    text: "Direct Houston steel fabrication via our sister division Metal Products USA — zero broker markups",
  },
  {
    icon: ShieldCheck,
    text: "Certified to UL-142, UL-2085, STI Fireguard®, STI Flameshield®, UL-58, and STI-P3® standards",
  },
  {
    icon: Wrench,
    text: "Turnkey PEI RP100 & RP200 field installation, crane rigging, piping, and ATG commissioning",
  },
  {
    icon: ClipboardCheck,
    text: "Complete Fire Marshal (AHJ) submittals, TCEQ Chapter 334 registration, and P.E.-stamped SPCC plans",
  },
  {
    icon: Truck,
    text: "Faster Texas & Southeast regional freight logistics straight from our Houston manufacturing plant",
  },
  {
    icon: Award,
    text: "35+ years of petroleum infrastructure engineering under The APEC Group corporate ecosystem",
  },
];

const Choose_FTM = () => {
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
        className="absolute top-0 left-0 w-52 h-full pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span
              className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Why Us
            </span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Why Choose <span className="text-primary">Geo Petroleum</span> &amp;{" "}
            <span className="text-primary">Metal Products USA</span>?
          </h2>
          <div className="mt-5 flex justify-center">
            <div className="h-[3px] w-14 bg-accent" />
          </div>
          <p
            className="mt-5 text-[#555] text-base sm:text-lg leading-relaxed"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            One integrated engineering team accountable for custom steel
            fabrication, site civil coordination, regulatory permitting, and
            long-term compliance testing.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, text }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="group relative border border-[#e8e8e8] bg-[#fafaf8] p-6
                         hover:border-primary hover:shadow-[0_4px_20px_rgba(0,166,81,0.08)]
                         transition-all duration-300"
            >
              <div
                className="absolute top-0 left-0 w-full h-[3px] bg-primary
                              scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
              />
              <div
                className="absolute -top-px -right-px w-3 h-3 bg-primary
                              opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 flex items-center justify-center shrink-0
                                bg-primary/10 group-hover:bg-primary
                                transition-colors duration-300"
                >
                  <Icon
                    className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300"
                    strokeWidth={1.8}
                  />
                </div>
                <p
                  className="text-[14px] text-[#444] leading-relaxed pt-1.5 group-hover:text-[#1a1a1a] transition-colors duration-200"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  {text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Metal Products USA Partner Callout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 relative border border-[#d8d6ce] bg-[#fafaf8] p-6 sm:p-8 max-w-4xl mx-auto shadow-sm"
        >
          <div className="absolute top-0 left-0 w-full h-[3px] bg-primary" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex-1 text-center sm:text-left">
              <span
                className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary block mb-1"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Manufacturing Division · The APEC Group
              </span>
              <h3
                className="text-lg sm:text-xl font-black text-[#1a1a1a]! mb-2"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Explore Factory Tank Drawings at Metal Products USA
              </h3>
              <p
                className="text-xs sm:text-sm text-[#555] leading-relaxed"
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              >
                Looking for raw dimensional charts, shop fabrication drawings,
                or wholesale tank distribution? Visit our Houston tank
                manufacturing division directly or contact Geo Petroleum for a
                complete turnkey Supply + Installation proposal.
              </p>
            </div>
            <a
              href="https://www.metalproductsusa.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#1a1a1a] text-white hover:bg-primary transition-colors text-xs font-bold uppercase tracking-wider shrink-0"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              <span>MetalProductsUSA.com</span>
              <span className="text-primary text-sm font-normal">↗</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Choose_FTM;

