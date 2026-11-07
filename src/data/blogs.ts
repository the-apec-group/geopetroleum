export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Trusted static HTML string (sanitized on render)
  date: string;
  author: string;
  authorRole?: string;
  authorLinkedIn?: string;
  category: string;
  image: string;
  relatedServiceHref?: string;
  relatedServiceLabel?: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "2026-tceq-compliance-guide",
    title: "The 2026 Guide to TCEQ & EPA Compliance for Fuel Retailers",
    excerpt:
      "Navigating the latest environmental regulations doesn't have to be a headache. Learn the key compliance updates every fuel retailer needs to know.",
    content: `
      <h2>The Shifting Landscape of Fuel Regulation</h2>
      <p>Staying compliant with the Texas Commission on Environmental Quality (TCEQ) and the Environmental Protection Agency (EPA) is the bedrock of any successful fuel retail operation. In 2026, we are seeing tighter regulations surrounding vapor recovery systems, underground storage tank (UST) monitoring, and digital record-keeping.</p>
      
      <p>For decades, many facility operators relied on paper logs and physical binders to prove compliance during unexpected inspections. However, as environmental oversight becomes more stringent, the shift toward digitized, real-time reporting is no longer just a recommendation—it's quickly becoming a mandate. Operators who fail to adapt to these new compliance frameworks are exposing their businesses to massive fines and potential forced shutdowns.</p>
      
      <h3>Key Updates for 2026</h3>
      <p>This year introduces stricter penalties for lapsed inspections. Facilities must now ensure that their monthly walkthrough inspections are not just completed, but digitally logged in real-time. Paper logs are rapidly becoming a thing of the past.</p>
      
      <ul>
        <li><strong>Enhanced Release Detection:</strong> Your Automatic Tank Gauge (ATG) systems—such as <strong>Veeder-Root TLS-450PLUS / TLS-350</strong> or <strong>Franklin Fueling INCON</strong> consoles—must pass the new 0.1 GPH threshold tests with zero false alarms. Regulators are cracking down on older consoles and malfunctioning magnetostrictive probes that produce inconclusive readings.</li>
        <li><strong>Spill Prevention &amp; Containment:</strong> Under <strong>PEI RP1200</strong> testing protocols, catch basins and <strong>OPW spill containment buckets</strong> require hydrostatic liquid testing every 3 years. Any hairline fracture that permits liquid seepage constitutes an immediate failure requiring bucket replacement.</li>
        <li><strong>Stage I Vapor Recovery:</strong> Pressure decay testing requirements under <strong>TCEQ Title 30 TAC Chapter 115</strong> are becoming more rigorous. If your site utilizes Stage I vapor recovery, annual testing of vapor adapters, poppet valves, and pressure-vacuum (PV) vent caps is critical to ensure zero fugitive volatile organic compounds (VOCs) escape into the atmosphere.</li>
      </ul>

      <h3>The True Cost of Non-Compliance</h3>
      <p>It's easy to look at compliance as a burden or an unnecessary expense. But the reality is that the cost of non-compliance far outweighs the cost of regular maintenance and audits. A single Notice of Violation (NOV) from the TCEQ can result in fines ranging from a few thousand dollars up to $25,000 per day, per violation, depending on the severity of the infraction.</p>

      <p>Beyond the financial penalties, non-compliance damages your brand's reputation and can cause significant operational downtime. If the EPA determines that a site poses an immediate threat to the environment, they have the authority to halt fuel deliveries entirely, completely crippling your primary revenue stream.</p>

      <h3>How Geo Petroleum Can Help</h3>
      <p>At Geo Petroleum, we highly recommend scheduling a comprehensive <a href="/services/environmental-compliance-solutions" class="text-primary hover:underline font-semibold">TCEQ compliance audit</a> <em>before</em> your annual inspection. Preventive maintenance is always cheaper than a fine. Our team of certified technicians can conduct thorough mock-inspections, test your ATG systems, verify your spill buckets, and ensure that your documentation is perfectly organized.</p>
      
      <p>Don't wait for an inspector to point out your flaws. Take control of your compliance strategy today to protect your assets, your community, and your bottom line. Contact us for rapid <a href="/services/environmental-risk-assessment" class="text-primary hover:underline font-semibold">environmental risk assessments</a>.</p>
    `,
    date: "August 10, 2026",
    author: "Geo Petroleum Compliance Team",
    authorRole: "Certified Environmental Consultant",
    authorLinkedIn: "https://www.linkedin.com/company/geopetroleum",
    category: "Compliance",
    image: "/images/blogs/compliance.webp",
    relatedServiceHref: "/services/environmental-compliance-solutions",
    relatedServiceLabel: "Explore TCEQ & EPA Compliance Solutions",
  },
  {
    id: "4",
    slug: "phase-1-vs-phase-2-esa-texas-fuel-sites",
    title:
      "Phase I vs. Phase II Environmental Site Assessments (ASTM E1527-21) for Texas Fuel Sites",
    excerpt:
      "Buying, refinancing, or redeveloping a gas station or industrial parcel in Texas? Understand how Phase I and Phase II ESAs protect commercial buyers and lenders from legacy contamination liability.",
    content: `
      <h2>Why Fuel Properties Require Specialized Environmental Due Diligence</h2>
      <p>Commercial fueling stations, bulk petroleum terminals, fleet depots, and former auto service facilities carry elevated subsurface risk compared to standard retail real estate. Decades of underground storage tank (UST) operations, product piping transfers, and dispenser island spills can leave behind latent hydrocarbon plumes long after old tanks have been upgraded or removed.</p>

      <p>Before closing on a property acquisition, SBA 504/7(a) loan, construction refinance, or brownfield redevelopment in Texas, commercial lenders and buyers rely on phased <strong>Environmental Site Assessments (ESAs)</strong> to satisfy the EPA's <strong>All Appropriate Inquiries (AAI)</strong> rule (40 CFR Part 312) and secure CERCLA Innocent Landowner liability protection.</p>

      <h3>Phase I ESA (ASTM E1527-21): Non-Intrusive Liability Screening</h3>
      <p>A <strong>Phase I ESA</strong> evaluates historical and current operations without drilling or physical sampling. Under the current <strong>ASTM E1527-21</strong> standard, a qualified Environmental Professional conducts four core components:</p>
      <ul>
        <li><strong>Historical Records Review:</strong> Sanborn fire insurance maps, historical aerial photographs, city directories, and chain-of-title environmental liens back to 1940 or first developed use—critical for spotting unregistered "ghost tanks."</li>
        <li><strong>Regulatory Database Audit:</strong> Federal EPA and state <strong>TCEQ Leaking Petroleum Storage Tank (LPST)</strong> registries, UST registration logs, dry cleaner remediation databases, and vapor encroachment screening within statutory search radii.</li>
        <li><strong>Site Reconnaissance:</strong> Visual inspection of fill ports, observation wells, vent risers, oil-water separators, stained concrete, stressed vegetation, and adjacent up-gradient properties.</li>
        <li><strong>Interviews &amp; Classification:</strong> Structured interviews with current owners, site managers, and municipal officials to classify findings into <strong>Recognized Environmental Conditions (RECs)</strong>, <strong>Controlled RECs (CRECs)</strong>, or <strong>Historical RECs (HRECs)</strong>.</li>
      </ul>

      <h3>When Does a Phase I Trigger a Phase II ESA (ASTM E1903)?</h3>
      <p>For active or historical gas stations in Houston and across Texas, a Phase I ESA frequently identifies at least one REC—such as legacy single-wall piping, an undocumented tank pit, or a historical release lacking modern TCEQ closure documentation. A REC does not automatically kill a deal; rather, it signals the need for quantitative verification through a <strong>Phase II ESA</strong>.</p>

      <ul>
        <li><strong>Direct-Push Geoprobe® Soil Borings:</strong> Advancing targeted borings around tank holds, product lines, and dispenser islands to screen vadose-zone soils with a photoionization detector (PID).</li>
        <li><strong>Temporary Groundwater Monitoring Wells:</strong> Evaluating shallow perched groundwater—especially critical across Houston's high water table and Gulf Coast clay-sand stratigraphy.</li>
        <li><strong>Sub-Slab Soil Vapor Sampling:</strong> Assessing volatile organic compound (VOC) vapor intrusion risk beneath C-store buildings or proposed commercial structures.</li>
        <li><strong>Accredited Laboratory Analysis:</strong> NELAP-accredited testing for <strong>BTEX</strong> (benzene, toluene, ethylbenzene, xylenes), <strong>MTBE</strong>, polycyclic aromatic hydrocarbons (PAHs), and <strong>Total Petroleum Hydrocarbons (TPH)</strong> under <strong>TCEQ Texas Risk Reduction Program (TRRP, 30 TAC Chapter 350)</strong> protective concentration levels (PCLs).</li>
      </ul>

      <h3>Turning Environmental Data into Deal Certainty</h3>
      <p>When laboratory results fall below TCEQ Residential or Commercial/Industrial Tier 1 PCLs, buyers and lenders gain documented confidence to close. When exceedances are discovered, quantified plume boundaries allow buyers to negotiate escrow holdbacks, price adjustments, or enroll eligible sites into regulatory corrective action programs before assuming title.</p>

      <p>Need rapid turnaround for an upcoming closing date? Geo Petroleum's Houston due diligence specialists deliver lender-ready <a href="/services/environmental-risk-assessment" class="text-primary hover:underline font-semibold">Phase I and Phase II Environmental Risk Assessments</a> engineered specifically for Texas petroleum and industrial assets.</p>
    `,
    date: "August 3, 2026",
    author: "Environmental Due Diligence Division",
    authorRole: "Senior Environmental Risk Assessor",
    authorLinkedIn: "https://www.linkedin.com/company/geopetroleum",
    category: "Risk Assessment",
    image: "/images/services/ERA/Phase_1.webp",
    relatedServiceHref: "/services/environmental-risk-assessment",
    relatedServiceLabel: "Schedule a Phase I or Phase II ESA",
  },
  {
    id: "2",
    slug: "modern-gas-station-canopy-design",
    title: "Lighting the Way: Modern Gas Station Canopy Design",
    excerpt:
      "How LED lighting, sleek architectural lines, and bold branding can increase your forecourt traffic by up to 30%.",
    content: `
      <h2>First Impressions Matter</h2>
      <p>Your canopy is your billboard. In a highly competitive retail fuel market, a well-lit, modern canopy is the difference between a driver pulling in or driving right past to your competitor. The modern consumer makes split-second decisions based on visual appeal, safety, and brand perception.</p>
      
      <p>Historically, gas station canopies were purely functional—designed solely to keep rain off customers while they pumped gas. Today, the canopy is an integral part of the retail experience. It sets the tone for the entire site and serves as a beacon for drivers navigating dark highways or busy urban intersections.</p>
      
      <h3>The Power of LED Upgrades</h3>
      <p>Upgrading to high-efficiency LED lighting doesn't just cut your energy bill in half—it dramatically improves safety and visibility. A brightly lit forecourt feels safer at night, directly correlating to increased nighttime sales inside the C-store.</p>

      <p>Furthermore, traditional metal halide fixtures degrade quickly over time, turning yellow and dim. LED fixtures provide a crisp, white light that makes your pumps, branding, and facility look clean and modern. The return on investment (ROI) for an LED upgrade is typically realized in less than two years through energy savings alone.</p>

      <h3>Branding &amp; Aesthetics</h3>
      <p>Modern canopies are moving away from flat, boring designs. We are seeing a rise in innovative architectural elements that capture attention and reinforce brand trust:</p>
      <ul>
        <li><strong>High-Efficiency LED Flush Mounts:</strong> Eliminating the 'bug-catcher' look of old drop-down lights. Flush mounts provide a sleek, aerodynamic look that appeals to modern aesthetics while drastically reducing maintenance overhead.</li>
        <li><strong>Custom ACM Panel Integration:</strong> Aluminum Composite Material (ACM) gives the canopy a crisp, premium finish. These materials are incredibly durable, resistant to fading from UV exposure, and provide a sharp canvas for your primary brand colors.</li>
        <li><strong>Unified Brand Messaging:</strong> Ensuring your canopy colors perfectly match your pump decals and store signage creates a cohesive, trustworthy environment for drivers pulling off the highway.</li>
      </ul>
      
      <h3>Material Choices and Durability</h3>
      <p>The materials used in modern canopy construction have also evolved. Aluminum composite materials (ACM) are replacing traditional steel or painted wood fascias. ACM is incredibly durable, resistant to fading from UV exposure, and can be molded into curved, aerodynamic shapes that give your site a futuristic edge.</p>
      
      <p>Investing in your canopy design is investing in your brand's curb appeal. Speak with our design experts at Geo Petroleum about our <a href="/services/canopy-imaging-solutions" class="text-primary hover:underline font-semibold">turnkey canopy imaging solutions</a> to visualize your next upgrade and turn your forecourt into a destination.</p>
    `,
    date: "July 28, 2026",
    author: "Design & Construction Division",
    authorRole: "Lead Architectural Engineer",
    authorLinkedIn: "https://www.linkedin.com/company/geopetroleum",
    category: "Design",
    image: "/images/blogs/canopy.webp",
    relatedServiceHref: "/services/canopy-imaging-solutions",
    relatedServiceLabel: "Explore Canopy Imaging & LED Retrofits",
  },
  {
    id: "5",
    slug: "ul-142-vs-ul-2085-fuel-storage-tanks-texas",
    title:
      "UL-142 vs. UL-2085 Fireguard® Aboveground Fuel Storage Tanks: A Texas Operator's Guide",
    excerpt:
      "Planning a fleet depot, generator fuel supply, or bulk fuel installation? Compare UL-142, UL-2085 thermally insulated tanks, fire setbacks, and SPCC rules.",
    content: `
      <h2>Choosing the Right Aboveground Storage Tank (AST) Architecture</h2>
      <p>For commercial fleets, municipal public works yards, industrial backup power facilities, and bulk petroleum distributors across Texas, <strong>Aboveground Storage Tanks (ASTs)</strong> eliminate excavation expense and simplify visual leak inspection compared to buried systems. However, selecting the wrong UL listing for your municipal fire jurisdiction can stall permitting or force costly site redesigns.</p>

      <p>Together with our sister tank manufacturing division, <strong>Metal Products USA</strong>, Geo Petroleum engineers, fabricates, and installs steel storage vessels built to Underwriters Laboratories and Steel Tank Institute (STI) specifications. Understanding the engineering difference between <strong>UL-142</strong> and <strong>UL-2085</strong> is the first step in scoping a compliant fuel system.</p>

      <h3>UL-142 Steel Aboveground Tanks: Cost-Effective Secondary Containment</h3>
      <p><strong>UL-142</strong> governs shop-fabricated steel aboveground tanks for flammable and combustible liquids (diesel, gasoline, aviation fuel, lubricants, and DEF outer housings). Available in cylindrical or rectangular footprints, double-wall UL-142 tanks provide built-in 110% interstitial secondary containment without requiring large concrete containment dikes.</p>
      <ul>
        <li><strong>Best Suited For:</strong> Spacious industrial yards, agricultural and rural fuel depots, and diesel generator belly/sub-base applications with ample property-line setbacks.</li>
        <li><strong>Fire Code Consideration:</strong> Standard bare-steel UL-142 tanks lack thermal insulation. Under <strong>NFPA 30 / NFPA 30A</strong> and the International Fire Code (IFC), local fire marshals require wider separation distances from buildings, dispensers, and public ways.</li>
        <li><strong>STI Flameshield® Option:</strong> Where Enhanced Southwest Research Institute (SwRI 97-04) fire-exposure performance is requested without concrete/insulation weight, double-wall Flameshield® assemblies bridge the gap.</li>
      </ul>

      <h3>UL-2085 Protected Tanks (STI Fireguard®): Maximum Setback Reduction</h3>
      <p>When installing gasoline or diesel storage on constrained urban parcels in Houston, Dallas-Fort Worth, Austin, or San Antonio, fire code setback distances often dictate tank selection. <strong>UL-2085</strong> "Protected" ASTs—exemplified by <strong>STI Fireguard®</strong> construction—encapsulate a primary steel tank inside lightweight monolithic thermal insulation and an outer steel secondary containment shell.</p>
      <ul>
        <li><strong>2-Hour 2,000°F Pool-Fire Rating:</strong> Tested to keep internal product temperatures well below auto-ignition thresholds during intense external fire exposure, plus ballistic and vehicle-impact resistance.</li>
        <li><strong>Reduced Setback Footprints:</strong> Most Texas AHJs (Authorities Having Jurisdiction) reduce required building and property-line separation distances by up to 50% or more for UL-2085 protected tanks compared to bare-steel UL-142 vessels.</li>
        <li><strong>Turnkey Fleet Skid Integration:</strong> Easily configured as multi-compartment gasoline/diesel skids complete with submersible or suction pumps, high-hose retrievers, overfill prevention valves, and digital ATG telemetry.</li>
      </ul>

      <h3>Don't Overlook SPCC &amp; TCEQ Registration Thresholds</h3>
      <p>Any facility with an aggregate aboveground oil/fuel storage capacity exceeding <strong>1,320 U.S. gallons</strong> (counting containers 55 gallons and larger) that could reasonably discharge to navigable waters must maintain a federal <strong>Spill Prevention, Control, and Countermeasure (SPCC) Plan</strong> under <strong>EPA 40 CFR Part 112</strong>. In addition, certain petroleum product ASTs exceeding 1,100 gallons in Texas require registration and fee compliance under <strong>TCEQ Title 30 TAC Chapter 334 Subchapter F</strong>.</p>

      <p>From custom Houston steel fabrication to foundation engineering, dispenser hookup, and SPCC certification, Geo Petroleum delivers single-source accountability. <a href="/contact" class="text-primary hover:underline font-semibold">Request a custom UL-142 or UL-2085 tank quote</a> or explore our <a href="/glossary" class="text-primary hover:underline font-semibold">Petroleum Compliance Glossary</a> for detailed technical specifications.</p>
    `,
    date: "July 21, 2026",
    author: "Tank Engineering & Fabrication Team",
    authorRole: "Lead Petroleum Systems Engineer",
    authorLinkedIn: "https://www.linkedin.com/company/geopetroleum",
    category: "Tank Manufacturing",
    image: "/images/home/intro_home.webp",
    relatedServiceHref: "/services",
    relatedServiceLabel: "Explore Turnkey Tank & Fuel System Services",
  },
  {
    id: "3",
    slug: "preventive-maintenance-fuel-dispensers",
    title: "Top 5 Preventive Maintenance Checks for Fuel Dispensers",
    excerpt:
      "Keep your pumps flowing and your customers happy. These 5 simple maintenance checks prevent costly downtime.",
    content: `
      <h2>Downtime is Lost Revenue</h2>
      <p>When a fuel dispenser goes down—whether a <strong>Wayne Ovation®</strong>, <strong>Wayne Helix™</strong>, or <strong>Gilbarco Encore® 700 S</strong>—you lose more than just a sale; you lose customer trust. Implementing a rigorous preventive maintenance schedule is the secret to uninterrupted operations. In today's fast-paced retail environment, customers have zero tolerance for out-of-order signs, slow flow rates, or malfunctioning card readers.</p>
      
      <p>A proactive approach to maintenance ensures that small issues are caught before they snowball into catastrophic failures. Below are the top five checks every station owner should incorporate into their monthly routine.</p>
      
      <h3>1. Filter Changes</h3>
      <p>Clogged fuel filters lead to slow flow rates. Customers hate slow pumps and will actively avoid stations known for them. Change your particulate and water-sensing spin-on filters (such as PetroClear® or Cim-Tek®) based on throughput (gallons pumped), not just time. If a pump starts dispensing slower than 10 gallons per minute, it's time for an immediate filter replacement.</p>

      <h3>2. Hose, Breakaway, and Nozzle Inspections</h3>
      <p>Your forecourt hoses and nozzles endure incredible mechanical wear and tear, being dragged across concrete and pulled at extreme angles daily. Daily visual inspections should verify that <strong>OPW 11A / 11B automatic shut-off nozzles</strong>, whip hoses, and safety breakaway valves are free of hairline cracks, weep hole seepage, or outer casing tears. A damaged breakaway can trigger an uncontrolled product release during a customer drive-off.</p>

      <h3>3. Meter Calibration &amp; Precision Proving</h3>
      <p>Over-dispensing costs you money; under-dispensing incurs massive civil fines and license suspension from the <strong>Texas Department of Agriculture (TDA) Weights &amp; Measures Division</strong>. Mechanical wear inside Wayne and Gilbarco hydraulic positive displacement meters causes drift over time. Have your meters professionally calibrated and serially proved annually by a certified technician using volumetric test measures.</p>
      
      <h3>4. Point of Sale (POS) &amp; EMV Forecourt Connectivity</h3>
      <p>Keep your dispenser payment terminals clean and ensure network connections to your <strong>Verifone Commander™</strong> or <strong>Gilbarco Passport®</strong> forecourt site controller are stable. Slow payment processing and intermittent card read errors are primary friction points for motorists. Regularly inspect outdoor EMV hybrid chip readers for tampering or skimmer overlays, and use approved technical cleaning cards to keep electronic contacts free of conductive grit.</p>

      <h3>5. Vapor Recovery &amp; Containment Sump Checks</h3>
      <p>Ensure vapor recovery boots are intact and the system is pulling a vacuum. A torn vapor boot not only vents harmful VOCs into the forecourt air but can also trigger pressure decay alarms on your <strong>Veeder-Root TLS-450PLUS</strong> console. Simultaneously, verify that under-dispenser containment (UDC) sumps and <strong>OPW Fibrelite sumps</strong> are dry and free of pooled fuel or storm runoff.</p>
      
      <h3>Partnering for Certified Forecourt Support</h3>
      <p>Managing ongoing compliance across multiple sites and equipment generations is challenging for independent c-store operators and retail chains. Geo Petroleum's certified technicians provide full warranty service, meter calibrations, and preventative maintenance across major equipment manufacturers including <strong>Wayne (Dover Fueling Solutions)</strong>, <strong>OPW</strong>, <strong>Franklin Fueling Systems (FE Petro)</strong>, <strong>Veeder-Root</strong>, and <strong>Verifone</strong>. Explore our <a href="/services/environmental-compliance-solutions" class="text-primary hover:underline font-semibold">turnkey compliance solutions</a> or call 844-GEO-4040 for emergency dispatch.</p>
    `,
    date: "July 15, 2026",
    author: "Geo Petroleum Service Team",
    authorRole: "Senior UST Technician",
    authorLinkedIn: "https://www.linkedin.com/company/geopetroleum",
    category: "Maintenance",
    image: "/images/blogs/safety.webp",
    relatedServiceHref: "/services/environmental-compliance-solutions",
    relatedServiceLabel: "Schedule Preventive Dispenser & UST Service",
  },
];
