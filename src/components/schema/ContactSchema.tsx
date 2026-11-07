
import SchemaMarkup from "./SchemaMarkup";

export default function ContactPageSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://www.geopetroleum.com/contact#contactpage",
    mainEntity: {
      "@type": "Organization",
      "@id": "https://www.geopetroleum.com#organization",
      name: "Geo Petroleum",
      url: "https://www.geopetroleum.com",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+1-844-436-4040",
        contactType: "Customer Service",
        areaServed: ["US-TX", "Southeast USA"],
        availableLanguage: "English",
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
      description:
        "Contact Geo Petroleum for rapid 24/7 environmental spill response, comprehensive TCEQ compliance consulting, and turnkey UST fuel system installations across Texas and the Southeast.",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "dateModified": "2026-08-14T00:00:00Z",
      "@id": "https://www.geopetroleum.com/contact",
    },
  };

  return <SchemaMarkup id="contact-page-schema" data={schema} />;
}
