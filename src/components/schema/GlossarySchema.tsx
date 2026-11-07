import SchemaMarkup from "./SchemaMarkup";

export interface GlossaryTermData {
  name: string;
  termCode: string;
  description: string;
  category: string;
}

export default function GlossarySchema({
  terms,
}: {
  terms: GlossaryTermData[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://www.geopetroleum.com/#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com",
        telephone: "+1-844-436-4040",
        email: "info@geopetroleum.com",
        parentOrganization: {
          "@type": "Organization",
          name: "The APEC Group",
          url: "https://www.theapecgroup.com",
        },
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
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
                  "TCEQ Title 30 TAC Chapter 334 UST inspections, annual Stage I/II vapor recovery testing, line leak detection, and NOV mitigation.",
              },
            },
          ],
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://www.geopetroleum.com/glossary",
        url: "https://www.geopetroleum.com/glossary",
        name: "Petroleum Equipment & Environmental Compliance Glossary | Geo Petroleum",
        description:
          "Authoritative technical definitions and regulatory reference guide for fuel storage tanks, UST/AST engineering, TCEQ compliance, and environmental site assessments.",
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://www.geopetroleum.com#website",
          url: "https://www.geopetroleum.com",
          name: "Geo Petroleum",
        },
      },
      {
        "@type": "DefinedTermSet",
        "@id": "https://www.geopetroleum.com/glossary#definedTermSet",
        name: "Petroleum Industry & Environmental Compliance Glossary",
        description:
          "Definitive technical terminology, acronyms, and statutory standards for Texas fuel retail, underground storage tanks, and environmental engineering.",
        hasDefinedTerm: terms.map((term) => ({
          "@type": "DefinedTerm",
          name: term.name,
          termCode: term.termCode,
          description: term.description,
          inDefinedTermSet:
            "https://www.geopetroleum.com/glossary#definedTermSet",
        })),
      },
    ],
  };

  return <SchemaMarkup id="glossary-schema" data={schema} />;
}
