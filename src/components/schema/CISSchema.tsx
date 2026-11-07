
import SchemaMarkup from "./SchemaMarkup";

export default function CISSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://www.geopetroleum.com#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com/services/canopy-imaging-solutions",
        telephone: "+1-844-436-4040",
        email: "info@geopetroleum.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
        description:
          "Fuel station canopy solutions including custom design, fabrication, branding, LED lighting, and installation. Serving Houston, TX, and the Southeast region.",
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
                name: "Canopy Imaging Solutions",
                description:
                  "Commercial fuel station canopy engineering, ACM paneling, structural LED flush mount upgrades, and fascia branding.",
              },
            },
          ],
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          dateModified: "2026-08-14T00:00:00Z",
          "@id":
            "https://www.geopetroleum.com/services/canopy-imaging-solutions",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.geopetroleum.com#canopyImagingService",
        serviceType: "Fuel Station Canopy Imaging Solutions",
        provider: {
          "@id": "https://www.geopetroleum.com#localbusiness",
        },
        areaServed: [
          { "@type": "Place", name: "Houston" },
          { "@type": "Place", name: "Texas" },
          { "@type": "Place", name: "Southeast USA" },
        ],
        description:
          "Full-service fuel station canopy solutions including design, fabrication, LED lighting, installation, and refurbishment for gas stations and petroleum sites.",
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.geopetroleum.com/services/canopy-imaging-solutions#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Do you handle both design and installation?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum provides fully integrated architectural design, precision engineering, custom fabrication, and turnkey on-site installation for commercial gas station canopies across Texas. Our dedicated construction teams manage civil foundations, structural steel framing, electrical rough-ins, and final brand fascia cladding under a single accountable contract.",
            },
          },
          {
            "@type": "Question",
            name: "Can you refurbish or update an existing canopy?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum engineers custom canopy retrofits, structural reinforcement, fascia replacement, and complete brand conversions over existing forecourt structures without requiring total teardowns. We upgrade aging sheet-metal framing with premium architectural ACM composite panels and modern high-output LED lighting to revitalize commercial forecourts cost-effectively.",
            },
          },
          {
            "@type": "Question",
            name: "Where do you offer canopy imaging services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum delivers commercial canopy design, fabrication, and installation services throughout Houston, the State of Texas, and across the Southeast United States. Our mobile installation crews and specialized equipment fleet provide rapid project turnaround for multi-site retail fueling chains and independent service stations.",
            },
          },
          {
            "@type": "Question",
            name: "Are your materials weather- and UV-resistant?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum fabricates canopies utilizing premium fluoropolymer-coated Aluminum Composite Material (ACM) panels engineered to resist intense Texas ultraviolet exposure, coastal salt fog, and 140+ MPH hurricane-force winds. Our structural materials carry Class A fire ratings and warrantied colorfast finishes that prevent chalking, peeling, and corrosion.",
            },
          },
          {
            "@type": "Question",
            name: "Can you integrate lighting or digital signage?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum integrates high-output flush-mount LED canopy luminaires, perimeter LED contour banding, and dynamic digital price signs directly into your forecourt canopy architecture. Our energy-efficient photometric lighting layouts maximize illumination at dispenser bays, eliminate forecourt shadow zones, and lower commercial electric utility overhead.",
            },
          },
        ],
      },
    ]
  };

  return <SchemaMarkup id="cis-schema" data={schema} />;
}
