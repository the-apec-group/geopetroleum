
import SchemaMarkup from "./SchemaMarkup";

export default function ERASchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://www.geopetroleum.com#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com/services/environmental-risk-assessment",
        telephone: "+1-844-436-4040",
        email: "info@geopetroleum.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
        description:
          "Environmental risk assessment services for petroleum and industrial sites in Houston, TX. Soil testing, tank evaluation, and compliance reporting to prevent contamination and ensure safety.",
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
                  "Phase I and Phase II Environmental Site Assessments (ESAs) identifying RECs under EPA All Appropriate Inquiries (AAI) and ASTM E1527 standards.",
              },
            },
          ],
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "dateModified": "2026-08-14T00:00:00Z",
          "@id":
            "https://www.geopetroleum.com/services/environmental-risk-assessment",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.geopetroleum.com#environmentalRiskAssessment",
        serviceType: "Environmental Risk Assessment",
        provider: {
          "@id": "https://www.geopetroleum.com#localbusiness",
        },
        areaServed: [
          { "@type": "Place", name: "Houston" },
          { "@type": "Place", name: "Texas" },
          { "@type": "Place", name: "Southeast USA" },
        ],
        description:
          "Professional environmental risk assessments for petroleum operations — including soil testing, groundwater monitoring, tank integrity evaluation, and corrective action planning.",
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.geopetroleum.com/services/environmental-risk-assessment#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Who do you serve with your environmental risk assessment services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum provides environmental risk assessment services to commercial property developers, financial institutions, fuel distributors, industrial logistics centers, and retail gas station operators throughout Houston, Texas, and the Gulf Coast. We assist stakeholders with comprehensive pre-acquisition environmental due diligence, portfolio underwriting, and municipal brownfield site evaluations.",
            },
          },
          {
            "@type": "Question",
            name: "What’s included in an Environmental Risk Assessment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "An Environmental Risk Assessment performed by Geo Petroleum includes historical land-use title reviews, environmental regulatory database audits, physical site inspections, soil vapor testing, and groundwater quality analyses. We identify Recognized Environmental Conditions (RECs) and quantify potential contamination liabilities to deliver clear, legally defensible recommendations.",
            },
          },
          {
            "@type": "Question",
            name: "Do you handle both aboveground and underground storage tanks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum inspects and evaluates both Underground Storage Tank (UST) and Aboveground Storage Tank (AST) installations for structural integrity, secondary containment adequacy, and corrosion risks. Our licensed team conducts ultrasonic wall thickness measurements, vacuum testing, and leak detection audits conforming with EPA, TCEQ, and Steel Tank Institute (STI) standards.",
            },
          },
          {
            "@type": "Question",
            name: "Can you provide compliance documentation for regulators?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum delivers certified environmental documentation formatted to satisfy the reporting criteria of the Texas Commission on Environmental Quality (TCEQ), EPA Region 6, and local municipal health departments. Our certified environmental reports satisfy statutory All Appropriate Inquiries (AAI) criteria and support CERCLA innocent landowner defense claims.",
            },
          },
          {
            "@type": "Question",
            name: "Do you assist with mitigation if issues are found?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum engineers comprehensive Corrective Action Plans (CAP) and mitigation strategies whenever environmental hazards, contamination plumes, or equipment defects are identified during testing. Our Houston remediation division coordinates soil excavation, vapor recovery extraction, groundwater monitoring, and TCEQ regulatory closure documentation to restore site compliance.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer environmental site assessments for property transactions?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum delivers standardized Phase I and Phase II Environmental Site Assessments (ESAs) tailored specifically for commercial real estate acquisitions, SBA loan financing, and industrial property transfers in Texas. Our rapid turnaround times protect commercial buyers and lenders against multimillion-dollar legacy contamination liabilities under ASTM E1527 standards.",
            },
          },
          {
            "@type": "Question",
            name: "How do your consultants in Houston support clients?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum’s certified environmental consultants in Houston deliver direct boots-on-the-ground regulatory counsel, comprehensive site investigations, and immediate liaison support with TCEQ and municipal enforcement officers. We guide clients through complex environmental regulations, permitting approvals, and risk mitigation strategies to keep commercial development projects on schedule.",
            },
          },
        ],
      },
    ],
  };

  return <SchemaMarkup id="era-schema" data={schema} />;
}
