
import SchemaMarkup from "./SchemaMarkup";

export default function ECSSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://www.geopetroleum.com#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com/services/environmental-compliance-solutions",
        telephone: "+1-844-436-4040",
        email: "info@geopetroleum.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
        description:
          "Environmental compliance solutions for petroleum sites in Houston, TX — including inspections, testing, permitting, and spill prevention. Trusted by fuel retailers and industrial clients across Texas.",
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
          "TCEQ Title 30 TAC Chapter 334",
          "EPA 40 CFR Part 280",
          "Underground Storage Tank (UST) Compliance",
          "Line Leak Detector (ELLD) Annual Testing",
          "PEI RP1200 Sump & Spill Bucket Testing",
          "Stage I Vapor Recovery Pressure Decay",
          "Wayne Fuel Dispensers",
          "Dover Fueling Solutions",
          "OPW Containment Sumps & Nozzles",
          "Franklin Fueling Systems (FE Petro)",
          "Veeder-Root Automatic Tank Gauges (ATG)",
          "Verifone Forecourt POS Controllers",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Geo Petroleum Industrial Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Environmental Compliance Solutions",
                description:
                  "Comprehensive TCEQ Title 30 TAC Chapter 334 and EPA compliance reporting, Stage I/II vapor recovery testing, hydrostatic containment testing, and NOV mitigation for underground storage tanks (USTs).",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Forecourt Equipment Preventative Maintenance & Testing",
                description:
                  "Authorized testing and preventative maintenance for Wayne and Dover fuel dispensers, OPW containment sumps, Franklin Fueling pumps, Veeder-Root ATGs, and Verifone site controllers across Texas.",
              },
            },
          ],
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "dateModified": "2026-08-14T00:00:00Z",
          "@id":
            "https://www.geopetroleum.com/services/environmental-compliance-solutions",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.geopetroleum.com#environmentalComplianceService",
        serviceType: "Environmental Compliance Solutions",
        provider: {
          "@id": "https://www.geopetroleum.com#localbusiness",
        },
        areaServed: [
          { "@type": "Place", name: "Houston" },
          { "@type": "Place", name: "Texas" },
          { "@type": "Place", name: "Southeast USA" },
        ],
        description:
          "Full-service environmental compliance management for petroleum businesses — inspections, testing, documentation, permitting, and remediation.",
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.geopetroleum.com/services/environmental-compliance-solutions#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Who do you serve with your environmental compliance services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum delivers environmental compliance services to commercial fuel retailers, convenience store chains, petroleum jobbers, fleet operations, municipal transit authorities, and industrial petrochemical plants throughout Houston and Texas. Our credentialed environmental compliance specialists tailor testing, monitoring, and compliance documentation to meet each facility's unique operational profile.",
            },
          },
          {
            "@type": "Question",
            name: "Can you handle all compliance paperwork and permitting?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum manages complete regulatory paperwork, state operating registrations, spill prevention plans, and annual compliance submissions directly with the Texas Commission on Environmental Quality (TCEQ) and EPA. We prepare, submit, and archive digital documentation to ensure your fueling facility maintains an active, violation-free operating certificate.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide spill prevention and response?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum engineers comprehensive Spill Prevention, Control, and Countermeasure (SPCC) plans, containment inspections, and 24/7 rapid emergency spill remediation services for commercial and industrial fueling operations across Texas. In the event of a release, our HAZMAT response technicians immediately contain petroleum discharges, isolate leaks, and fulfill mandatory state reporting.",
            },
          },
          {
            "@type": "Question",
            name: "Are your services specific to Texas regulations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum specializes in Texas environmental regulations, strictly aligning all field testing and compliance monitoring with TCEQ Title 30 TAC Chapter 334 and Texas Health and Safety Codes. Our deep institutional knowledge of regional TCEQ offices across Houston, Austin, and San Antonio ensures rapid resolution of municipal and state regulatory requirements.",
            },
          },
          {
            "@type": "Question",
            name: "Do you test both underground and aboveground tanks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum certified technicians perform diagnostic testing and integrity evaluations for both Underground Storage Tanks (USTs) and Aboveground Storage Tanks (ASTs) in compliance with EPA, PEI RP100/RP200, and STI SP001 standards. Our diagnostic suite covers hydrostatic spill bucket testing, interstitial vacuum checks, overfill prevention inspections, and cathodic corrosion protection monitoring.",
            },
          },
          {
            "@type": "Question",
            name: "What makes Geo Petroleum different from other environmental companies in Houston, TX?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum is a single-source petroleum contractor in Houston providing turnkey integration across environmental compliance, tank testing, in-house tank manufacturing, and commercial canopy imaging under one organization. Rather than outsourcing repairs, our licensed specialists diagnose violations, fabricate replacement infrastructure, and execute environmental remediation with zero third-party delay.",
            },
          },
        ],
      },
    ],
  };

  return <SchemaMarkup id="ecs-schema" data={schema} />;
}
