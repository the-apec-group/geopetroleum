import SchemaMarkup from "./SchemaMarkup";

export default function FTMSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://www.geopetroleum.com#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com/services/fuel-tank-manufacturing",
        telephone: "+1-844-436-4040",
        email: "info@geopetroleum.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
        description:
          "Custom UL-142, UL-2085 (STI Fireguard®), STI Flameshield®, and STI-P3® fuel storage tanks manufactured in Houston by our sister division Metal Products USA and turnkey installed to EPA and TCEQ standards by Geo Petroleum.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "5050 N Sam Houston Pkwy W, Suite #300",
          addressLocality: "Houston",
          addressRegion: "TX",
          postalCode: "77086",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 29.9381,
          longitude: -95.5186,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
            description: "24/7 Emergency Spill Response & Fuel Leak Mitigation",
          },
        ],
        areaServed: [
          { "@type": "Place", name: "Houston" },
          { "@type": "Place", name: "Texas" },
          { "@type": "Place", name: "Southeast USA" },
        ],
        parentOrganization: {
          "@type": "Organization",
          name: "The APEC Group",
          url: "https://www.theapecgroup.com",
        },
        subOrganization: {
          "@type": "Organization",
          name: "Metal Products USA",
          url: "https://www.metalproductsusa.com/",
        },
        memberOf: [
          {
            "@type": "Organization",
            name: "Petroleum Equipment Institute (PEI)",
            sameAs: "https://pei.org/",
          },
          {
            "@type": "Organization",
            name: "Texas Food & Fuel Association",
            sameAs: "https://www.tffa.com/",
          },
          {
            "@type": "Organization",
            name: "Greater Houston Retailers Cooperative Association (GHRA)",
            sameAs: "https://www.ghraonline.com/",
          },
        ],
        knowsAbout: [
          "UL 142 Steel Aboveground Storage Tanks",
          "UL 2085 Protected Aboveground Tanks",
          "STI Fireguard® Insulated Tanks",
          "STI Flameshield® Double-Wall Tanks",
          "STI-P3® Cathodically Protected Underground Storage Tanks",
          "NFPA 30 & NFPA 30A Flammable Liquids Code",
          "TCEQ Title 30 TAC Chapter 334 Tank Registration & Installation",
          "EPA 40 CFR Part 112 SPCC Containment",
          "PEI RP100 & PEI RP200 Tank Installation Standards",
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          dateModified: "2026-08-14T00:00:00Z",
          "@id":
            "https://www.geopetroleum.com/services/fuel-tank-manufacturing",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.geopetroleum.com#fuelTankManufacturingService",
        serviceType: "Fuel Tank Manufacturing & Turnkey Installation",
        provider: {
          "@id": "https://www.geopetroleum.com#localbusiness",
        },
        areaServed: [
          { "@type": "Place", name: "Houston" },
          { "@type": "Place", name: "Texas" },
          { "@type": "Place", name: "Southeast USA" },
        ],
        description:
          "Single-source fabrication and PEI-compliant installation of UL-142, UL-2085 Fireguard®, Flameshield®, and STI-P3® aboveground and underground fuel storage tanks from 300 to 50,000 gallons.",
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://www.geopetroleum.com/services/fuel-tank-manufacturing#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the difference between a UL-142 tank and a UL-2085 Fireguard® tank?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "UL-142 certifies atmospheric single-wall and double-wall steel aboveground tanks without thermal insulation, typically requiring full NFPA 30 property-line setbacks or exterior concrete dikes. UL-2085 STI Fireguard® tanks incorporate lightweight porous concrete insulation between double steel walls, passing a 2-hour 2,000°F furnace fire test, .30-06 ballistic resistance, and 12,000-lb vehicle impact testing — allowing up to 50% smaller property setbacks without exterior concrete dikes.",
            },
          },
          {
            "@type": "Question",
            name: "Who manufactures Geo Petroleum's fuel storage tanks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "All custom steel storage tanks are fabricated in Houston, Texas by our sister division Metal Products USA under The APEC Group umbrella, while Geo Petroleum's PEI-certified crews manage site engineering, rigging, piping, ATG integration, and TCEQ/EPA regulatory registration. This factory-to-forecourt integration eliminates third-party broker markups and scheduling delays.",
            },
          },
          {
            "@type": "Question",
            name: "What tank capacities and custom configurations can you build?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We fabricate cylindrical and rectangular steel storage vessels ranging from 300 gallons to 50,000 gallons in single-wall, double-wall, and multi-compartment configurations (such as split diesel/DEF or regular/super unleaded compartments). Custom factory packages include structural steel skids, saddles, OSHA stairs and catwalks, submersible pump risers, internal epoxy linings for jet fuel or biodiesel, and pre-plumbed dispensing cabinets.",
            },
          },
          {
            "@type": "Question",
            name: "Do you handle TCEQ tank registration, permitting, and SPCC plans in Texas?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Geo Petroleum manages the entire Texas regulatory lifecycle — including local Fire Marshal (AHJ) plan submittals, TCEQ Title 30 TAC Chapter 334 construction notifications and UST/AST registrations, Professional Engineer (P.E.)-certified EPA 40 CFR Part 112 SPCC plans for facilities exceeding 1,320 gallons of aboveground storage, and startup hydrostatic/tightness testing.",
            },
          },
          {
            "@type": "Question",
            name: "Do you manufacture and install both Underground (UST) and Aboveground (AST) tanks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. In addition to UL-142, UL-2085 Fireguard®, and STI Flameshield® aboveground tanks, we supply and install UL-58 / STI-P3® cathodically protected steel and composite double-wall Underground Storage Tanks (USTs) in full compliance with PEI RP100, PEI RP200, and TCEQ Chapter 334 secondary containment standards.",
            },
          },
          {
            "@type": "Question",
            name: "Which industries and facilities use your fuel storage tank systems?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We engineer and install fuel storage systems for retail gas stations and travel centers, commercial trucking and municipal fleet depots, hospital and data center mission-critical backup generators, aviation FBOs, construction and agricultural yards, and petrochemical industrial facilities across Houston, Texas, and the Southeast United States.",
            },
          },
        ],
      },
    ],
  };

  return <SchemaMarkup id="ftm-schema" data={schema} />;
}
