
import SchemaMarkup from "./SchemaMarkup";

export default function ECSSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://www.geopetroleum.com#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com/services/environmental-compliance-solutions",
        telephone: "844-GEO-4040",
        email: "info@geopetroleum.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
        description:
          "Environmental compliance solutions for petroleum sites in Houston, TX — including inspections, testing, permitting, and spill prevention. Trusted by fuel retailers and industrial clients across Texas.",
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
        "@id": "https://www.geopetroleum.com#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Who do you serve with your environmental compliance services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum provides environmental compliance services to fuel retailers, distributors, fleet operators, and industrial clients throughout Houston and the Southeast.",
            },
          },
          {
            "@type": "Question",
            name: "Can you handle all compliance paperwork and permitting?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, our experts at Geo Petroleum manage all compliance paperwork, reports, permits, and documentation so your site remains 100% compliant and inspection-ready.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide spill prevention and response?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Absolutely. We develop comprehensive spill prevention systems, emergency response plans, and cleanup strategies to minimize downtime and environmental risk.",
            },
          },
          {
            "@type": "Question",
            name: "Are your services specific to Texas regulations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — our Houston-based team understands EPA, TCEQ, and city-level requirements across Texas, ensuring complete local compliance.",
            },
          },
          {
            "@type": "Question",
            name: "Do you test both underground and aboveground tanks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — Geo Petroleum's certified technicians perform both UST (underground) and AST (aboveground) testing, including leak detection and tank integrity evaluations.",
            },
          },
          {
            "@type": "Question",
            name: "What makes Geo Petroleum different from other environmental companies in Houston, TX?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Unlike most environmental companies in Houston, TX, Geo Petroleum provides end-to-end compliance support — from tank testing to full remediation — under one roof.",
            },
          },
        ],
      },
    ],
  };

  return <SchemaMarkup id="ecs-schema" data={schema} />;
}
