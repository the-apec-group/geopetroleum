export interface ComparisonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GlossaryItem {
  id: string;
  term: string;
  acronym: string;
  category: "Regulations & Compliance" | "Storage Tanks (UST & AST)" | "Environmental Due Diligence" | "Canopy & Forecourt";
  shortDefinition: string; // Direct Answer formula (35-50 words)
  fullDetails: string;
  standards: string[];
  relatedTerms?: string[];
  comparisonTable?: ComparisonTable;
  serviceLink?: {
    label: string;
    href: string;
  };
}

export const GLOSSARY_CATEGORIES = [
  "All",
  "Regulations & Compliance",
  "Storage Tanks (UST & AST)",
  "Environmental Due Diligence",
  "Canopy & Forecourt",
] as const;

export const GLOSSARY_TERMS: GlossaryItem[] = [
  {
    id: "ust-vs-ast",
    term: "UST vs. AST (Storage Tank Comparison)",
    acronym: "UST vs. AST",
    category: "Storage Tanks (UST & AST)",
    shortDefinition:
      "Underground Storage Tanks (USTs) store fuel sub-surface to preserve forecourt real estate but require rigorous leak detection and corrosion monitoring under TCEQ TAC 334. Aboveground Storage Tanks (ASTs) sit on surface slabs, offering lower installation capital expenditures and simplified visual inspection under EPA SPCC mandates.",
    fullDetails:
      "Choosing between UST and AST systems depends on site acreage, fuel throughput, local zoning codes, and regulatory oversight. USTs require interstitial brine or vacuum sensors, cathodic protection, and triennial hydrostatic sump testing. ASTs require secondary dike containment, collision bollards, emergency venting under UL 142/2085, and Spill Prevention, Control, and Countermeasure (SPCC) engineering plans.",
    standards: ["TCEQ 30 TAC §334", "EPA 40 CFR Part 280", "EPA 40 CFR Part 112 (SPCC)", "PEI RP100", "PEI RP200"],
    relatedTerms: ["Underground Storage Tank (UST)", "Aboveground Storage Tank (AST)", "SPCC Plan"],
    comparisonTable: {
      caption: "UST vs. AST Engineering & Regulatory Comparison Matrix",
      headers: ["Parameter / Feature", "Underground Storage Tank (UST)", "Aboveground Storage Tank (AST)"],
      rows: [
        ["Governing Fabrication Standard", "UL 58, UL 1316, STI-P3®, ACT-100U®", "UL 142, UL 2085, STI Fireguard®, Flameshield®"],
        ["Real Estate / Siting Footprint", "100% Sub-surface; forecourt fully drivable", "Requires dedicated surface pad & NFPA property setbacks"],
        ["Release Detection Method", "Continuous electronic interstitial probe & ATG (0.1/0.2 GPH)", "Direct visual inspection, interstitial vacuum/liquid gauge"],
        ["Secondary Containment", "Double-wall tank + containment sumps (hydrostatic tested)", "Double-wall steel envelope or concrete dike / vault"],
        ["Primary Regulatory Mandate", "TCEQ Title 30 TAC Chapter 334 / EPA 40 CFR 280", "EPA 40 CFR Part 112 (SPCC Plan) / NFPA 30 & 30A"],
        ["Installation Capital Cost", "Higher (excavation, shoring, backfill, piping sumps)", "Lower (concrete pad, electrical hookup, impact bollards)"],
        ["Primary Retail/Commercial Use", "High-volume retail gas stations & truck stops", "Commercial fleet yards, emergency generators, aviation depots"],
      ],
    },
    serviceLink: {
      label: "Explore Compliance Solutions",
      href: "/services/environmental-compliance-solutions",
    },
  },
  {
    id: "ust",
    term: "Underground Storage Tank",
    acronym: "UST",
    category: "Storage Tanks (UST & AST)",
    shortDefinition:
      "An Underground Storage Tank (UST) is a tank and connected underground piping system having at least 10 percent of its combined volume submerged below ground level. In Texas, USTs storing petroleum must feature double-wall containment, automatic tank gauging, and active interstitial release detection under TCEQ Title 30 TAC Chapter 334.",
    fullDetails:
      "Modern retail fueling USTs are fabricated from fiberglass-reinforced plastic (FRP) or polyurethane-jacketed steel (ACT-100U / STI-P3). Systems incorporate submersible turbine pumps (STPs), pressurized double-wall fiberglass or flex piping, transition containment sumps, and overfill prevention flapper valves. Facilities must employ certified Class A, B, and C operators and retain 3 years of digital compliance records.",
    standards: ["TCEQ Title 30 TAC Chapter 334", "EPA 40 CFR Part 280", "PEI RP100", "UL 58", "UL 1316"],
    relatedTerms: ["UST vs. AST", "Automatic Tank Gauge (ATG)", "Hydrostatic Testing"],
    serviceLink: {
      label: "UST Testing & Compliance",
      href: "/services/environmental-compliance-solutions",
    },
  },
  {
    id: "ast",
    term: "Aboveground Storage Tank",
    acronym: "AST",
    category: "Storage Tanks (UST & AST)",
    shortDefinition:
      "An Aboveground Storage Tank (AST) is a stationary, surface-mounted atmospheric vessel engineered for bulk fuel, diesel, or chemical storage above ground. AST installations require secondary containment, normal and emergency venting, overfill alarms, and adherence to NFPA 30, NFPA 30A, and EPA SPCC rules.",
    fullDetails:
      "ASTs are commonly deployed for commercial fleet operations, construction fueling depots, backup generators, and industrial manufacturing plants. Unlike USTs, ASTs allow immediate visual examination for corrosion and flange seepage. Fabrication standards include single-wall tanks with concrete vault enclosures or self-contained double-wall designs conforming to UL 142, UL 2085, or SwRI 97-04.",
    standards: ["UL 142", "UL 2085", "NFPA 30 / 30A", "EPA 40 CFR Part 112", "STI SP001"],
    relatedTerms: ["UL 142 vs. UL 2085", "Fireguard® vs. Flameshield®", "SPCC Plan"],
    serviceLink: {
      label: "Metal Products USA (Tank Fabrication Division)",
      href: "https://www.metalproductsusa.com/",
    },
  },
  {
    id: "tceq-tac-334",
    term: "TCEQ Title 30 TAC Chapter 334",
    acronym: "TCEQ TAC 334",
    category: "Regulations & Compliance",
    shortDefinition:
      "TCEQ Title 30 Texas Administrative Code (TAC) Chapter 334 is the comprehensive state regulatory framework governing underground and aboveground storage tanks in Texas. The chapter dictates technical registration, design standards, secondary containment, operator training, release detection, financial assurance, and permanent closure procedures.",
    fullDetails:
      "Enforced by the Texas Commission on Environmental Quality (TCEQ), Chapter 334 establishes strict requirements to prevent petroleum spills into Texas groundwater aquifers. Regulated tank owners must maintain active financial assurance, conduct 30-day periodic walkthrough inspections, submit annual tank registration renewals, and report suspected releases within 24 hours to avoid administrative enforcement penalties.",
    standards: ["30 TAC Chapter 334", "Texas Water Code Chapter 26", "EPA 40 CFR Part 280"],
    relatedTerms: ["Notice of Violation (NOV)", "Underground Storage Tank (UST)"],
    comparisonTable: {
      caption: "TCEQ Title 30 TAC Chapter 334 Compliance & Testing Schedule",
      headers: ["Inspection / Testing Mandate", "Regulatory Section", "Mandatory Frequency", "Enforcement & Operational Risk"],
      rows: [
        ["Electronic Line Leak Detector (ELLD)", "30 TAC §334.50(b)(2)", "Annual (Every 12 mos)", "Pump shutdown; failure to trigger at 3.0 GPH incurs civil penalty"],
        ["Stage I Vapor Recovery Pressure Decay", "30 TAC §115.221", "Annual (Every 12 mos)", "Vapor leakage violation; potential delivery hold / TCEQ NOV"],
        ["Hydrostatic Spill Bucket Integrity", "30 TAC §334.48(g)", "Triennial (Every 36 mos)", "Cracked buckets fail liquid test; mandatory replacement"],
        ["Containment Sump Hydrostatic Testing", "30 TAC §334.45(c)", "Triennial (Every 36 mos)", "STP and dispenser sumps must hold water level 1 hour under PEI RP1200"],
        ["Automatic Tank Gauge (ATG) Recertification", "30 TAC §334.50(e)", "Annual (Every 12 mos)", "Console calibration, backup battery & alarm validation"],
        ["Routine Visual Walkthrough Inspection", "30 TAC §334.48", "Every 30 Days", "Check spill buckets for fuel/debris; log ATG passing status"],
      ],
    },
    serviceLink: {
      label: "TCEQ Compliance Consulting",
      href: "/services/environmental-compliance-solutions",
    },
  },
  {
    id: "spcc-plan",
    term: "Spill Prevention, Control, and Countermeasure Plan",
    acronym: "SPCC",
    category: "Regulations & Compliance",
    shortDefinition:
      "An SPCC Plan is an EPA-mandated document under 40 CFR Part 112 requiring facilities with aggregate aboveground oil or fuel storage capacity exceeding 1,320 gallons to implement engineering controls. The plan outlines secondary containment structures, operational inspection routines, drainage management, and emergency spill response protocols.",
    fullDetails:
      "A complete SPCC plan must be reviewed and certified by a licensed Professional Engineer (PE) every five years. It requires documented visual tank integrity inspections (STI SP001 standard), certified secondary containment volume calculations (110% of largest vessel plus 25-year 24-hour storm rainfall), dedicated discharge response kits, and annual employee spill prevention training records.",
    standards: ["EPA 40 CFR Part 112", "Clean Water Act §311", "STI SP001", "PEI RP200"],
    relatedTerms: ["Aboveground Storage Tank (AST)", "UL 142 vs. UL 2085"],
    serviceLink: {
      label: "Environmental Compliance Solutions",
      href: "/services/environmental-compliance-solutions",
    },
  },
  {
    id: "ul-142-vs-ul-2085",
    term: "UL 142 vs. UL 2085 (Steel Tank Standards)",
    acronym: "UL 142 vs. UL 2085",
    category: "Storage Tanks (UST & AST)",
    shortDefinition:
      "UL 142 certifies steel atmospheric aboveground storage tanks for flammable liquids with basic secondary containment but no thermal insulation. UL 2085 certifies protected aboveground tanks providing 2-hour furnace fire exposure protection, ballistic bullet resistance, and high-impact vehicle collision shielding.",
    fullDetails:
      "Municipal fire marshals and IBC/IFC building codes strictly govern where UL 142 and UL 2085 tanks may be sited. UL 142 tanks require substantial property line setbacks and secondary containment dikes. Conversely, UL 2085 insulated tanks allow reduced setbacks to property lines and public buildings, making them ideal for urban fueling facilities, commercial depots, and generator day tanks without requiring exterior concrete dikes.",
    standards: ["Underwriters Laboratories UL 142", "Underwriters Laboratories UL 2085", "NFPA 30", "NFPA 30A", "Uniform Fire Code"],
    relatedTerms: ["Fireguard® vs. Flameshield®", "Aboveground Storage Tank (AST)"],
    comparisonTable: {
      caption: "UL 142 vs. UL 2085 Specification & Building Code Comparison",
      headers: ["Specification Attribute", "UL 142 Standard Tank", "UL 2085 Protected Tank", "STI Flameshield®", "STI Fireguard®"],
      rows: [
        ["Primary Certification", "UL 142 Steel Atmospheric", "UL 2085 Protected / Insulated", "UL 142 & SwRI 97-04 (2-hr)", "UL 2085 & SwRI 93-01 (Insulated)"],
        ["Wall Construction", "Single or Double-Wall Steel", "Double-Wall Steel w/ Concrete Insulation", "Tight-wrap Double Steel Walls", "Double Steel w/ Lightweight Porous Concrete"],
        ["Thermal Fire Resistance", "None (Atmospheric steel only)", "2-Hour 2,000°F furnace fire exposure", "2-Hour fire endurance (no insulation)", "2-Hour 2,000°F furnace fire endurance (75% less heat transfer)"],
        ["Ballistic Projectile Test", "Not Tested / No Rating", "Passed 5-round .30-06 ballistic test", "Not Tested", "Passed .30-06 caliber rifle bullet test"],
        ["Vehicle Collision Impact", "No Impact Protection", "Passed 12,000 lb truck at 10 mph test", "No Collision Protection", "Passed 12,000 lb impact test without leakage"],
        ["Secondary Dike Required?", "Yes (or double-wall w/ setback)", "No secondary dike required", "Subject to local fire marshal AHJ", "No exterior concrete dike required"],
        ["Property Line Setback", "Full NFPA 30 property setback", "Up to 50% setback reduction allowed", "Standard NFPA 30 setback", "Minimum property setback under IFC / NFPA 30A"],
        ["Typical Capacity Range", "300 to 50,000 Gallons", "500 to 30,000 Gallons", "300 to 25,000 Gallons", "500 to 30,000 Gallons"],
        ["Primary Applications", "Bulk oil, industrial waste fluids", "Commercial fleets, urban day tanks", "Farm fuel, commercial diesel", "Hospitals, mission-critical backup generators, retail depots"],
      ],
    },
    serviceLink: {
      label: "Metal Products USA (UL Tank Fabrication Partner)",
      href: "https://www.metalproductsusa.com/",
    },
  },
  {
    id: "fireguard-vs-flameshield",
    term: "Fireguard® vs. Flameshield® (Protected Tanks)",
    acronym: "Fireguard® vs. Flameshield®",
    category: "Storage Tanks (UST & AST)",
    shortDefinition:
      "Fireguard® tanks feature lightweight porous concrete insulation between double steel walls meeting UL 2085 2-hour furnace fire test, projectile, and vehicle impact standards. Flameshield® tanks are tight-wrap double-wall steel tanks certified under SwRI 97-04 and UL 142 for 2-hour fire endurance without insulating aggregate.",
    fullDetails:
      "Both tank designs are licensed through the Steel Tank Institute (STI). Fireguard® provides 75% lower heat transfer than standard double-wall tanks, protecting fuel from boiling, auto-ignition, and vaporization during catastrophic external fires. Flameshield® provides 100% secondary containment and 2-hour fire exposure rating in a lighter-weight, lower-cost profile where full UL 2085 vehicle impact and ballistic ratings are not locally mandated.",
    standards: ["STI Fireguard®", "STI Flameshield®", "UL 2085", "UL 142", "SwRI 97-04"],
    relatedTerms: ["UL 142 vs. UL 2085", "Aboveground Storage Tank (AST)"],
    comparisonTable: {
      caption: "STI Fireguard® vs. STI Flameshield® Engineering Spec Comparison",
      headers: ["Engineering Criteria", "STI Fireguard® Protected Tank", "STI Flameshield® Fire-Tested Tank"],
      rows: [
        ["STI License & Standard", "STI Fireguard® / UL 2085", "STI Flameshield® / UL 142 / SwRI 97-04"],
        ["Insulation Layer", "Lightweight cellular porous concrete aggregate between walls", "Air space / tight-wrap double steel (no concrete core)"],
        ["Furnace Fire Endurance", "2-Hour 2,000°F furnace fire test with < 260°F internal temp rise", "2-Hour fire exposure test without secondary containment rupture"],
        ["Heat Transfer Reduction", "Reduces thermal conduction by 75% vs. raw steel", "Standard thermal conductivity through steel envelope"],
        ["Ballistics & Impact Proof", "Certified bullet-resistant and 12,000 lb vehicle impact proof", "Fire endurance only; no vehicle impact certification"],
        ["Weight Profile", "Heavier due to internal insulating concrete layer", "Significantly lighter; reduced shipping & rigging expense"],
        ["Typical Siting Context", "Urban zones, lot lines, retail fueling depots, mission-critical gensets", "Industrial yards, fleet parking, rural fueling facilities"],
      ],
    },
    serviceLink: {
      label: "Metal Products USA (Protected Tank Division)",
      href: "https://www.metalproductsusa.com/",
    },
  },
  {
    id: "phase-i-esa",
    term: "Phase I Environmental Site Assessment",
    acronym: "Phase I ESA",
    category: "Environmental Due Diligence",
    shortDefinition:
      "A Phase I Environmental Site Assessment (ESA) is a non-invasive investigation evaluating historical aerial photographs, regulatory agency records, fire insurance maps, and visual site conditions under ASTM E1527-21. The report identifies Recognized Environmental Conditions (RECs) to satisfy EPA All Appropriate Inquiries (AAI).",
    fullDetails:
      "Commercial real estate lenders, petroleum station buyers, and property developers mandate Phase I ESAs to qualify for Landowner Liability Protections (LLPs) under the federal Comprehensive Environmental Response, Compensation, and Liability Act (CERCLA). The assessment does not include physical sampling but concludes with an authoritative determination of whether intrusive Phase II subsurface testing is warranted.",
    standards: ["ASTM E1527-21", "EPA 40 CFR Part 312 (AAI)", "CERCLA §101(35)(B)"],
    relatedTerms: ["Phase II ESA", "Recognized Environmental Condition (REC)"],
    comparisonTable: {
      caption: "Phase I ESA vs. Phase II ESA Environmental Due Diligence Comparison",
      headers: ["Due Diligence Parameter", "Phase I ESA (Preliminary Investigation)", "Phase II ESA (Subsurface Delineation)"],
      rows: [
        ["Governing Industry Standard", "ASTM E1527-21 & EPA AAI (40 CFR Part 312)", "ASTM E1903-19 & TCEQ Texas Risk Reduction Program (TRRP)"],
        ["Investigation Methodology", "Non-invasive: Historical aerials, Sanborn maps, agency databases, site inspection", "Intrusive: Soil borings, groundwater monitoring wells, sub-slab soil vapor pins"],
        ["Laboratory Chemical Assay", "No sampling or chemical laboratory analysis performed", "VOC, BTEX, TPH, PAHs, and heavy metal chromatography testing"],
        ["Core Objective", "Identify Recognized Environmental Conditions (RECs) and historical releases", "Confirm presence, concentration, and spatial extent of contamination plume"],
        ["Legal Protection Conferred", "Establishes CERCLA Landowner Liability Protection (Bona Fide Prospective Purchaser)", "Quantifies environmental remediation liability and clean-up cost exposure"],
        ["Standard Project Timeline", "10 to 15 Business Days", "3 to 5 Weeks (contingent upon laboratory assay turnaround)"],
      ],
    },
    serviceLink: {
      label: "Environmental Risk Assessment",
      href: "/services/environmental-risk-assessment",
    },
  },
  {
    id: "phase-ii-esa",
    term: "Phase II Environmental Site Assessment",
    acronym: "Phase II ESA",
    category: "Environmental Due Diligence",
    shortDefinition:
      "A Phase II Environmental Site Assessment (ESA) involves intrusive subsurface sampling of soil, soil vapor, and groundwater to confirm or delineate chemical contamination identified in a Phase I ESA. Geo Petroleum performs direct-push Geoprobe coring and laboratory chromatography under ASTM E1903 standards.",
    fullDetails:
      "When a Phase I ESA flags historical fuel tank leaks, dry-cleaning solvent plumes, or industrial chemical dumping, a Phase II ESA quantifies contamination levels against Texas Risk Reduction Program (TRRP) Tier 1 Protective Concentration Limits (PCLs). Findings establish whether active corrective remediation or institutional controls (deed notices, municipal setting designations) are required by the TCEQ.",
    standards: ["ASTM E1903-19", "TCEQ TRRP Title 30 TAC Chapter 350", "EPA SW-846"],
    relatedTerms: ["Phase I ESA", "Recognized Environmental Condition (REC)"],
    serviceLink: {
      label: "Subsurface Testing & Assessment",
      href: "/services/environmental-risk-assessment",
    },
  },
  {
    id: "rec",
    term: "Recognized Environmental Condition",
    acronym: "REC",
    category: "Environmental Due Diligence",
    shortDefinition:
      "A Recognized Environmental Condition (REC) is the presence or likely presence of hazardous substances or petroleum products in subsurface soil, groundwater, or surface water due to a release. The term is defined under ASTM E1527-21 to indicate potential environmental liabilities impacting commercial property value.",
    fullDetails:
      "Environmental professionals categorize conditions into RECs, Controlled RECs (CRECs—where contamination has been addressed to regulatory limits with continuing institutional controls), and Historical RECs (HRECs—past releases remediated to unrestricted residential standards). Identifying an active REC generally requires immediate soil and groundwater Phase II delineation.",
    standards: ["ASTM E1527-21", "EPA AAI Standards"],
    relatedTerms: ["Phase I ESA", "Phase II ESA"],
    serviceLink: {
      label: "Environmental Risk Assessment",
      href: "/services/environmental-risk-assessment",
    },
  },
  {
    id: "stage-i-vapor-recovery",
    term: "Stage I Vapor Recovery",
    acronym: "Stage I VR",
    category: "Regulations & Compliance",
    shortDefinition:
      "Stage I Vapor Recovery is a closed-loop system capturing gasoline vapors displaced from underground fuel storage tanks during bulk fuel transport deliveries and venting them back into the delivery tanker truck. In Texas, annual pressure decay testing is mandatory to prevent VOC and benzene atmospheric emissions.",
    fullDetails:
      "Stage I systems utilize specialized poppeted vapor adaptors, dry-break caps, and pressure/vacuum (P/V) vent valves set to open at specific ounce-per-square-inch thresholds. Annual certified testing measures pressure decay over 5-minute intervals and evaluates dynamic backpressure under TCEQ Title 30 TAC Chapter 115 regulations to protect regional ozone air quality.",
    standards: ["TCEQ Title 30 TAC Chapter 115", "EPA Method 27", "CARB TP-201.1", "PEI RP300"],
    relatedTerms: ["Stage II Vapor Recovery", "TCEQ Title 30 TAC Chapter 334"],
    serviceLink: {
      label: "Vapor Recovery Compliance Testing",
      href: "/services/environmental-compliance-solutions",
    },
  },
  {
    id: "stage-ii-vapor-recovery",
    term: "Stage II Vapor Recovery & Decommissioning",
    acronym: "Stage II VR",
    category: "Regulations & Compliance",
    shortDefinition:
      "Stage II Vapor Recovery captures fuel vapors displaced from motor vehicle fuel tanks during retail dispensing at the pump. Across Texas, Stage II equipment is widely decommissioned in favor of Onboard Refueling Vapor Recovery (ORVR) systems built directly into modern passenger vehicles.",
    fullDetails:
      "Decommissioning Stage II systems requires strict adherence to TCEQ Title 30 TAC §115.241 guidelines and PEI RP500. Certified technicians isolate suction vapor piping beneath dispensers, cap underground vapor recovery lines, replace coaxial dispenser hoses with standard conventional hoses, and execute hydrostatic pressure decay testing before filing formal closure documents with the TCEQ.",
    standards: ["TCEQ Title 30 TAC §115.241", "PEI RP500", "EPA Clean Air Act §202(a)(6)"],
    relatedTerms: ["Stage I Vapor Recovery", "TCEQ Title 30 TAC Chapter 334"],
    serviceLink: {
      label: "Decommissioning & Compliance",
      href: "/services/environmental-compliance-solutions",
    },
  },
  {
    id: "atg",
    term: "Automatic Tank Gauge",
    acronym: "ATG",
    category: "Regulations & Compliance",
    shortDefinition:
      "An Automatic Tank Gauge (ATG) is an automated digital console and magnetostrictive tank probe system continuously measuring fuel volume, water ingress, product temperature, and tank interstitial integrity. ATGs execute automated 0.2 gallon-per-hour monthly leak tests or 0.1 GPH annual precision tightness diagnostics.",
    fullDetails:
      "Under EPA and TCEQ regulations, ATGs serve as the primary automated release detection system for retail and commercial fuel operations. Modern consoles (e.g., Veeder-Root TLS-450PLUS, Franklin Fueling INCON) interface with electronic line leak detectors (ELLDs) and liquid sump sensors to immediately shut down submersible turbine pumps (STPs) upon detecting unauthorized liquid accumulation or pressure loss.",
    standards: ["TCEQ Title 30 TAC §334.50", "EPA 40 CFR §280.43", "PEI RP100"],
    relatedTerms: ["Underground Storage Tank (UST)", "Hydrostatic Sump & Spill Bucket Testing"],
    serviceLink: {
      label: "ATG Calibration & Service",
      href: "/services/environmental-compliance-solutions",
    },
  },
  {
    id: "nov",
    term: "Notice of Violation",
    acronym: "NOV",
    category: "Regulations & Compliance",
    shortDefinition:
      "A Notice of Violation (NOV) is a formal administrative enforcement finding issued by the TCEQ or EPA notifying a tank owner of non-compliance with environmental statutes. Common triggers include missing ATG monthly leak logs, failed cathodic protection tests, unregistered storage tanks, or uncertified operators.",
    fullDetails:
      "Receiving an NOV initiates a strict 30-to-60 day regulatory compliance window. If non-compliance is not cured and documented through formal remediation responses, the TCEQ escalates the enforcement to a Notice of Enforcement (NOE), administrative monetary penalties exceeding $10,000 per violation day, or revocation of the station's petroleum delivery certificate.",
    standards: ["Texas Water Code §7.051", "TCEQ Penalty Policy", "EPA Enforcement Guidance"],
    relatedTerms: ["TCEQ Title 30 TAC Chapter 334"],
    serviceLink: {
      label: "NOV Mitigation Services",
      href: "/services/environmental-compliance-solutions",
    },
  },
  {
    id: "hydrostatic-testing",
    term: "Hydrostatic Sump & Spill Bucket Testing",
    acronym: "Hydrostatic Testing",
    category: "Regulations & Compliance",
    shortDefinition:
      "Hydrostatic testing is a regulated diagnostic procedure where tank containment sumps and spill catchment buckets are submerged in liquid and monitored over time to verify liquid-tight structural integrity. The EPA and TCEQ mandate triennial (every 3 years) testing for non-double-walled vacuum monitored containment.",
    fullDetails:
      "Cracked spill buckets or degraded containment sumps beneath dispensers allow spilled fuel to leach directly into subsurface soils and water tables. Geo Petroleum certified technicians perform precision liquid-level sensor tests using PEI RP1200 protocols, documenting pass/fail results with photographic verification and submitting digital proof directly into TCEQ compliance databases.",
    standards: ["EPA 40 CFR §280.35", "TCEQ Title 30 TAC §334.48", "PEI RP1200"],
    relatedTerms: ["Underground Storage Tank (UST)", "Automatic Tank Gauge (ATG)"],
    serviceLink: {
      label: "Testing & Certification",
      href: "/services/environmental-compliance-solutions",
    },
  },
  {
    id: "cathodic-protection",
    term: "Cathodic Protection (Impressed Current vs. Sacrificial)",
    acronym: "Cathodic Protection (CP)",
    category: "Storage Tanks (UST & AST)",
    shortDefinition:
      "Cathodic Protection (CP) is an electrochemical corrosion mitigation technology preventing rust on underground steel tanks and piping by making the metal act as a cathode. Galvanic systems use sacrificial zinc or magnesium anodes, while Impressed Current Cathodic Protection (ICCP) uses an external rectified DC power source.",
    fullDetails:
      "Under TCEQ TAC §334.49, sacrificial anode systems must undergo diagnostic survey by a NACE-certified tester every 3 years (minimum -850 mV structure-to-soil potential). Impressed current systems require operational rectifier meter logging every 60 days and certified annual system functional testing to ensure the electrical circuit actively prevents galvanic soil pitting.",
    standards: ["NACE SP0285", "TCEQ Title 30 TAC §334.49", "EPA 40 CFR §280.31", "PEI RP100"],
    relatedTerms: ["Underground Storage Tank (UST)"],
    serviceLink: {
      label: "Compliance & Testing",
      href: "/services/environmental-compliance-solutions",
    },
  },
  {
    id: "acm-canopy",
    term: "Aluminum Composite Material (Canopy Fascia)",
    acronym: "ACM Fascia",
    category: "Canopy & Forecourt",
    shortDefinition:
      "Aluminum Composite Material (ACM) is an engineered exterior cladding panel consisting of two high-strength aluminum sheets thermally bonded to a fire-retardant polyethylene core. In fuel station canopies, ACM provides lightweight, UV-impervious, and hurricane-rated fascia cladding that resists chipping, warping, and oil staining.",
    fullDetails:
      "Geo Petroleum's canopy division fabricates and installs custom ACM panels coated with Kynar 500® / PVDF architectural finishes. The panels carry Class A fire ratings, resist coastal Texas salt spray and humid atmospheric corrosion, and provide crisp architectural reveals and illuminated brand fascia channels that enhance gas station nighttime curb appeal.",
    standards: ["ASTM E84 (Class A)", "AAMA 2605", "IBC Chapter 14", "NFPA 285"],
    relatedTerms: ["LED Canopy Retrofit"],
    serviceLink: {
      label: "Canopy Imaging Solutions",
      href: "/services/canopy-imaging-solutions",
    },
  },
  {
    id: "led-canopy-retrofit",
    term: "Commercial LED Canopy Retrofit",
    acronym: "LED Retrofit",
    category: "Canopy & Forecourt",
    shortDefinition:
      "A commercial LED canopy retrofit replaces legacy 320W–400W metal halide fixtures with ultra-efficient, flush-mount, IP65-rated LED luminaires. Modern LED retrofits reduce gas station exterior electric power demand by up to 65% while delivering uniform 30+ foot-candle forecourt ground illumination.",
    fullDetails:
      "Upgrading forecourt lighting eliminates ballast burnout cycles, reduces maintenance ladder truck dispatches, and eliminates insect-attracting UV wavelengths. The flush-mount ceiling integration eliminates water and dirt pooling on canopy under-decking while delivering high Color Rendering Index (CRI > 70) light that significantly improves customer security and convenience store retail conversion rates.",
    standards: ["IESNA RP-33-99", "DLC Premium Certified", "UL 1598", "IP65 Rating"],
    relatedTerms: ["Aluminum Composite Material (ACM)"],
    serviceLink: {
      label: "Forecourt Lighting Upgrades",
      href: "/services/canopy-imaging-solutions",
    },
  },
];
