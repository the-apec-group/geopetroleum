
import SchemaMarkup from "./SchemaMarkup";

export default function ServicesSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://www.geopetroleum.com#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com/services",
        telephone: "+1-844-436-4040",
        email: "info@geopetroleum.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
        description:
          "Geo Petroleum provides complete environmental operations and petroleum engineering services including consulting, compliance management, canopy imaging, and UL fuel tank manufacturing. Based in Houston, TX, serving Texas and the Southeast.",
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
        areaServed: [
          { "@type": "Place", name: "Houston" },
          { "@type": "Place", name: "Texas" },
          { "@type": "Place", name: "Southeast USA" },
        ],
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
        parentOrganization: {
          "@type": "Organization",
          name: "The APEC Group",
          url: "https://www.theapecgroup.com",
        },
        subOrganization: {
          "@type": "Organization",
          name: "Metal Products USA",
          url: "https://www.metalproductsusa.com",
        },
        serviceType: "Environmental Operations and Petroleum Services",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Geo Petroleum Industrial Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Environmental Risk Assessment",
                description:
                  "Phase I and Phase II Environmental Site Assessments (ESAs) in Texas to identify Recognized Environmental Conditions (RECs) and meet EPA All Appropriate Inquiries (AAI) standards.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Environmental Compliance Solutions",
                description:
                  "Comprehensive TCEQ and EPA compliance reporting, Stage I/II vapor recovery testing, hydrostatic testing, and NOV mitigation for underground storage tanks (USTs).",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Canopy Imaging Solutions",
                description:
                  "End-to-end commercial canopy solutions including LED flush mount upgrades, custom ACM paneling, fascia branding, and structural installations for Texas fuel retailers.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Fuel Tank Manufacturing & Installation",
                description:
                  "Custom fuel storage tanks manufactured by division Metal Products USA and installed to EPA & TCEQ standards by Geo Petroleum and The APEC Group. Fabrication of UL 142, UL 2085, Fireguard®, and Flameshield® tanks.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "24/7 Emergency Spill Response & Remediation",
                description:
                  "Rapid hazardous material leak mitigation, containment sump repairs, contaminated soil excavation, and regulatory reporting.",
              },
            },
          ],
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "dateModified": "2026-08-14T00:00:00Z",
          "@id": "https://www.geopetroleum.com/services",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.geopetroleum.com/services#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is involved in a Phase I Environmental Site Assessment (ESA)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A Phase I Environmental Site Assessment (ESA) conducted by Geo Petroleum investigates historical property records, aerial photography, regulatory databases, and physical site conditions to identify Recognized Environmental Conditions (RECs). This standardized investigation satisfies EPA All Appropriate Inquiries (AAI) and ASTM E1527 standards, protecting purchasers and commercial lenders from legacy environmental liability.",
            },
          },
          {
            "@type": "Question",
            name: "How often do fuel retailers need to conduct Stage I and Stage II Vapor Recovery testing in Texas?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "TCEQ regulations mandate that Texas fuel retailers perform Stage I vapor recovery testing—including pressure decay and dynamic backpressure checks—on an annual basis. For facilities retaining active Stage II recovery or completing decommissioning, Geo Petroleum performs certified validation testing to ensure full compliance with Texas Title 30 TAC Chapter 115 air quality standards.",
            },
          },
          {
            "@type": "Question",
            name: "What are the compliance requirements for Underground Storage Tanks (USTs)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Underground Storage Tank (UST) compliance under TCEQ Title 30 TAC Chapter 334 requires 30-day walkthrough inspections, annual automatic tank gauge (ATG) functionality calibrations, line leak detector testing, and triennial hydrostatic sump and spill bucket testing. Geo Petroleum provides certified full-cycle monitoring, recordkeeping, and testing to prevent tank system failures and administrative enforcement actions.",
            },
          },
          {
            "@type": "Question",
            name: "Does Geo Petroleum manufacture UL-listed Aboveground Storage Tanks (ASTs)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum engineers and fabricates custom aboveground storage tanks (ASTs) adhering strictly to Underwriters Laboratories UL 142, UL 2085 2-hour fire-rated (Fireguard®), and Flameshield® standards. Our Houston manufacturing facility produces single-wall and double-wall steel storage vessels equipped with emergency venting, interstitial monitoring, and turn-key fuel dispenser skid assemblies.",
            },
          },
          {
            "@type": "Question",
            name: "Why should a gas station upgrade to flush-mount LED canopy lighting?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Commercial gas stations upgrading to flush-mount LED canopy fixtures reduce forecourt electrical power demand by up to 65% while delivering uniform, glare-free luminaire coverage exceeding 30 foot-candles. Geo Petroleum’s IP65-rated LED retrofits eliminate ongoing ballasting maintenance, seal canopy decking against moisture and insect infiltration, and enhance driver safety.",
            },
          },
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          "dateModified": "2026-08-14T00:00:00Z",
          "@id": "https://www.geopetroleum.com/services",
        },
      },
    ],
  };

  return <SchemaMarkup id="services-schema" data={schema} />;
}
