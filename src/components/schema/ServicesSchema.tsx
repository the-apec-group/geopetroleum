
import SchemaMarkup from "./SchemaMarkup";

export default function ServicesSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://www.geopetroleum.com#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com/services",
        telephone: "844-GEO-4040",
        email: "info@geopetroleum.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
        description:
          "Geo Petroleum provides complete environmental operations and petroleum services including consulting, compliance management, canopy imaging, and fuel tank manufacturing. Based in Houston, TX, serving Texas and the Southeast.",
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
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "17:00",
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
        serviceType: "Environmental Operations and Petroleum Services",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Geo Petroleum Services",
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
                name: "Fuel Tanks Manufacturing",
                description:
                  "Custom fabrication and installation of API, AWWA, and UL 142/2085 certified aboveground (AST) and underground (UST) steel fuel storage tanks.",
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
    ],
  };

  return <SchemaMarkup id="services-schema" data={schema} />;
}
