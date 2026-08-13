
import SchemaMarkup from "./SchemaMarkup";

export default function CISSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "name": "Geo Petroleum",
        "url": "https://www.geopetroleum.com/services/canopy-imaging-solutions",
        "telephone": "844-GEO-4040",
        "description":
          "Fuel station canopy solutions including custom design, fabrication, branding, LED lighting, and installation. Serving Houston, TX, and the Southeast region.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "40 Lyerly Street",
          "addressLocality": "Houston",
          "addressRegion": "TX",
          "postalCode": "77022",
          "addressCountry": "US"
        },
        "areaServed": [
          { "@type": "Place", "name": "Houston" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Southeast USA" }
        ]
      },
      {
        "@type": "Service",
        "serviceType": "Fuel Station Canopy Imaging Solutions",
        "provider": {
          "@type": "LocalBusiness",
          "name": "Geo Petroleum"
        },
        "areaServed": [
          { "@type": "Place", "name": "Houston" },
          { "@type": "Place", "name": "Texas" },
          { "@type": "Place", "name": "Southeast USA" }
        ],
        "description":
          "Full-service fuel station canopy solutions including design, fabrication, LED lighting, installation, and refurbishment for gas stations and petroleum sites."
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Do you handle both design and installation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Geo Petroleum handles both design and installation. Our in-house team manages every step, from concept and custom canopy design to fabrication and on-site installation."
            }
          },
          {
            "@type": "Question",
            "name": "Can you refurbish or update an existing canopy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Absolutely. Geo Petroleum can refurbish, rebrand, modernize, or retrofit your current canopy with new fascia, framing, or lighting systems."
            }
          },
          {
            "@type": "Question",
            "name": "Where do you offer canopy imaging services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We proudly serve Houston, TX, and surrounding regions across Texas and the Southeast with our canopy imaging services."
            }
          },
          {
            "@type": "Question",
            "name": "Are your materials weather- and UV-resistant?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes — all materials used by Geo Petroleum are engineered to withstand Texas sun, wind, and storms while retaining their vibrant colors over time."
            }
          },
          {
            "@type": "Question",
            "name": "Can you integrate lighting or digital signage?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes — we specialize in LED canopy lighting, energy-efficient systems, and digital display integration that attract more customers to your station."
            }
          }
        ]
      }
    ]
  };

  return <SchemaMarkup id="cis-schema" data={schema} />;
}
