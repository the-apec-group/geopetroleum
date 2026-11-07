import * as motion from "framer-motion/client";
import {
  Factory,
  Flame,
  Layers,
  Sliders,
  Wrench,
  FileCheck2,
} from "lucide-react";

const SERVICES = [
  {
    icon: Factory,
    num: "01",
    title: "UL-142 Atmospheric Aboveground Storage Tanks (AST)",
    desc: "Single-wall and double-wall steel atmospheric tanks from 300 to 50,000 gallons for diesel, gasoline, DEF, lubricants, and aviation fuel.",
  },
  {
    icon: Flame,
    num: "02",
    title: "UL-2085 STI Fireguard® Protected Tanks",
    desc: "2-hour 2,000°F furnace-tested insulated double-wall steel tanks with ballistic and 12,000-lb vehicle collision protection for reduced property setbacks.",
  },
  {
    icon: Layers,
    num: "03",
    title: "STI-P3® & Double-Wall Underground Storage Tanks (UST)",
    desc: "Cathodically protected and secondary-contained underground tanks engineered to EPA 40 CFR Part 280 and TCEQ Title 30 TAC Chapter 334 standards.",
  },
  {
    icon: Sliders,
    num: "04",
    title: "Multi-Compartment Vessels, Skids & OSHA Access Packages",
    desc: "Custom split-compartment fabrication, heavy structural saddles, containment basins, OSHA-compliant stairs/catwalks, and internal epoxy linings.",
  },
  {
    icon: Wrench,
    num: "05",
    title: "Turnkey Crane Rigging, Fuel Piping & ATG Integration",
    desc: "Complete civil pad coordination, crane setting, double-wall product piping, submersible turbine pumps (STPs), and Veeder-Root TLS-450PLUS integration.",
  },
  {
    icon: FileCheck2,
    num: "06",
    title: "Fire Marshal Submittals, TCEQ Registration & SPCC Plans",
    desc: "End-to-end municipal AHJ permitting, TCEQ construction notifications, P.E.-certified EPA SPCC plans, and hydrostatic/tightness startup testing.",
  },
];

const Services_FTM: React.FC = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-[#f5f4f0] overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        className="absolute top-0 right-0 w-52 h-full pointer-events-none opacity-[0.045]"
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
              Service Scope
            </span>
            <div className="h-px w-8 bg-primary" />
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Our{" "}
            <span className="text-primary">
              Tank Manufacturing &amp; Installation
            </span>{" "}
            Capabilities
          </h2>
          <div className="mt-5 flex justify-center">
            <div className="h-[3px] w-14 bg-accent" />
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map(({ icon: Icon, num, title, desc }, i) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="group relative border border-[#e0e0e0] bg-white p-6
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
                <div className="flex-1 pt-0.5">
                  <span
                    className="text-[10px] font-black tracking-widest text-[#bbb] group-hover:text-primary transition-colors duration-300 block mb-1"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {num}
                  </span>
                  <h3
                    className="text-[15px] font-black text-[#1a1a1a]! leading-snug group-hover:text-primary transition-colors duration-300 mb-2"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-[13px] text-[#666] leading-relaxed"
                    style={{ fontFamily: "var(--font-body), sans-serif" }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services_FTM;

