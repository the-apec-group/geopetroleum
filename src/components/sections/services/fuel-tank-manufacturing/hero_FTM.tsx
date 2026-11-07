import * as motion from "framer-motion/client";
import Link from "next/link";

const Hero_FTM: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f4f0] flex items-center">
      {/* Engineering grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Diagonal stripe accent */}
      <div
        className="absolute top-0 right-0 w-72 h-full pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, transparent, transparent 14px, #1e1e1e 14px, #1e1e1e 15px)",
        }}
      />
      <div className="absolute top-0 left-0 w-[600px] h-full bg-[radial-gradient(ellipse_at_top_left,rgba(0,166,81,0.08),transparent_65%)] pointer-events-none" />

      {/* Corner brackets */}
      <div className="absolute top-8 left-6 lg:left-14 z-10 opacity-25">
        <div className="w-7 h-7 border-t-2 border-l-2 border-secondary" />
      </div>
      <div className="absolute top-8 right-6 lg:right-14 z-10 opacity-25">
        <div className="w-7 h-7 border-t-2 border-r-2 border-secondary" />
      </div>

      <div
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16
                      pt-32 pb-28 lg:pt-40 lg:pb-32
                      flex flex-col lg:flex-row items-center justify-between gap-14 lg:gap-16"
      >
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex-1 max-w-2xl text-center lg:text-left"
        >
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span
              className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Tank Fabrication &amp; Turnkey Installation
            </span>
          </div>

          <h1
            className="text-3xl sm:text-5xl xl:text-6xl font-black leading-[1.05] text-[#1a1a1a]!"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <span className="text-primary">
              UL-Listed Fuel Tank Manufacturing
            </span>{" "}
            &amp; Turnkey Installation in Texas
          </h1>

          <div className="mt-6 mb-6 flex justify-center lg:justify-start">
            <div className="h-[3px] w-14 bg-accent" />
          </div>

          <div
            className="space-y-4 text-[#555] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            <p>
              Precision-engineered{" "}
              <span className="font-semibold text-[#1a1a1a]">
                UL-142, UL-2085 Fireguard®, STI Flameshield®, and STI-P3®
              </span>{" "}
              aboveground and underground fuel storage tanks fabricated in
              Houston by our sister division{" "}
              <span className="font-semibold text-[#1a1a1a]">
                Metal Products USA
              </span>
              .
            </p>
            <p>
              From custom steel vessel fabrication to{" "}
              <span className="font-semibold text-[#1a1a1a]">
                PEI-compliant rigging, piping, Veeder-Root ATG integration, and
                TCEQ / EPA registration
              </span>
              , Geo Petroleum delivers single-source accountability from factory
              floor to forecourt startup.
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4
                         bg-primary text-white font-bold text-xs sm:text-sm uppercase tracking-widest
                         transition-all duration-300 hover:bg-[#008f45] w-full sm:w-auto"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Request a Tank Quote
              <span className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <a
              href="https://www.metalproductsusa.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4
                         border border-[#c8c8c8] bg-white text-[#1a1a1a]
                         font-bold text-xs sm:text-sm uppercase tracking-widest
                         transition-all duration-300 hover:border-primary hover:text-primary w-full sm:w-auto"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Metal Products USA Specs
              <span className="text-primary text-sm leading-none">↗</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="w-full lg:w-[400px] xl:w-[440px] shrink-0 flex flex-col gap-4"
        >
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: "UL 2085", label: "2-Hr Fire Rated" },
              { value: "50,000", label: "Max Gallon Cap." },
              { value: "UL 142", label: "Atmospheric AST" },
              { value: "STI-P3®", label: "Protected UST" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
                className="relative border border-[#d8d8d8] bg-white p-5 group
                           hover:border-primary transition-all duration-300"
              >
                <div className="absolute -top-px -left-px w-3 h-3 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span
                  className="block text-2xl font-black text-primary leading-none mb-1"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {s.value}
                </span>
                <span
                  className="text-[10px] uppercase tracking-[0.2em] text-[#595959]"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {s.label}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="relative border border-[#d8d8d8] bg-white p-1 shadow-sm"
          >
            <div className="absolute -top-px -left-px w-4 h-4 bg-primary" />
            <div className="absolute -top-px -right-px w-4 h-4 bg-primary" />
            <div className="absolute -bottom-px -left-px w-4 h-4 bg-primary" />
            <div className="absolute -bottom-px -right-px w-4 h-4 bg-primary" />
            <div className="h-[3px] w-full bg-primary" />
            <div className="px-5 py-4">
              <p
                className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#595959] mb-2"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Engineering Certifications
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "UL 142",
                  "UL 2085",
                  "STI Fireguard®",
                  "STI Flameshield®",
                  "STI-P3®",
                  "NFPA 30/30A",
                  "TCEQ TAC 334",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-bold px-2.5 py-1 border border-primary/30
                               text-primary bg-primary/5"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="absolute bottom-0 left-0 right-0 z-20 bg-primary"
      >
        <div
          className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-4
                        flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p
            className="text-white text-sm font-bold uppercase tracking-wider text-center sm:text-left"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Houston-Built UL Storage Tanks &amp; Turnkey Installation Across
            Texas &amp; the Southeast
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <div className="h-px w-8 bg-white opacity-30" />
            <span className="text-white text-[10px] uppercase tracking-widest opacity-85">
              PEI · STI · UL Listed
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero_FTM;

