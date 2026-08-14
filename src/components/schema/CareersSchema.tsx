
import SchemaMarkup from "./SchemaMarkup";

export default function CareersSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "dateModified": "2026-08-14T00:00:00Z",
        "@id": "https://www.geopetroleum.com/careers#webpage",
        url: "https://www.geopetroleum.com/careers",
        name: "Environmental Compliance Jobs | Careers at Geo Petroleum",
        description:
          "Explore environmental compliance and petroleum careers at Geo Petroleum in Houston, TX. We provide paid OSHA 40, HAZWOPER, and UST training to build your future in the environmental services industry.",
        isPartOf: { "@id": "https://www.geopetroleum.com#website" },
        mainEntityOfPage: {
          "@type": "WebPage",
          "dateModified": "2026-08-14T00:00:00Z",
          "@id": "https://www.geopetroleum.com/careers",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://www.geopetroleum.com#organization",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
      },
    ],
  };

  return <SchemaMarkup id="careers-schema" data={schema} />;
}
