
import SchemaMarkup from "./SchemaMarkup";

export default function ERASchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://www.geopetroleum.com#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com/services/environmental-risk-assessment",
        telephone: "844-GEO-4040",
        email: "info@geopetroleum.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
        description:
          "Environmental risk assessment services for petroleum and industrial sites in Houston, TX. Soil testing, tank evaluation, and compliance reporting to prevent contamination and ensure safety.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "40 Lyerly Street",
          addressLocality: "Houston",
          addressRegion: "TX",
          postalCode: "77022",
          addressCountry: "US",
        },
        areaServed: [
          { "@type": "Place", name: "Houston" },
          { "@type": "Place", name: "Texas" },
          { "@type": "Place", name: "Southeast USA" },
        ],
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
        "@id": "https://www.geopetroleum.com#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Who do you serve with your environmental risk assessment services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum works with gas stations, fuel distributors, fleet operators, industrial sites, and municipalities throughout Houston, Texas, and the Southeast.",
            },
          },
          {
            "@type": "Question",
            name: "What’s included in an Environmental Risk Assessment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our environmental risk assessments include soil sampling, site inspection, tank integrity testing, and comprehensive site reporting to detect and mitigate environmental hazards before they become costly.",
            },
          },
          {
            "@type": "Question",
            name: "Do you handle both aboveground and underground storage tanks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — Geo Petroleum evaluates both USTs (underground) and ASTs (aboveground) for safety, corrosion, and leak prevention, ensuring compliance with EPA and TCEQ standards.",
            },
          },
          {
            "@type": "Question",
            name: "Can you provide compliance documentation for regulators?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Absolutely. Our risk assessment reports meet EPA, TCEQ, and federal documentation standards, satisfying requirements under the Environmental Impact Assessment Act.",
            },
          },
          {
            "@type": "Question",
            name: "Do you assist with mitigation if issues are found?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — if hazards are detected, the Geo Petroleum team develops complete remediation and corrective action plans to restore site safety and environmental compliance.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer environmental site assessments for property transactions?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Geo Petroleum provides Phase I and Phase II Environmental Site Assessments to help buyers, developers, and investors in Texas make informed decisions.",
            },
          },
          {
            "@type": "Question",
            name: "How do your consultants in Houston support clients?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our certified environmental consultants in Houston provide local regulatory expertise, site evaluations, and tailored strategies for long-term environmental safety.",
            },
          }
        ],
      },
    ],
  };

  return <SchemaMarkup id="era-schema" data={schema} />;
}
