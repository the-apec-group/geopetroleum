
import SchemaMarkup from "./SchemaMarkup";

export default function HomeSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.geopetroleum.com#website",
        url: "https://www.geopetroleum.com",
        name: "Geo Petroleum",
        publisher: { "@id": "https://www.geopetroleum.com#organization" },
        inLanguage: "en-US",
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
        sameAs: [
          "https://www.linkedin.com/company/geopetroleum",
          "https://www.facebook.com/geopetroleum",
        ],
        parentOrganization: {
          "@type": "Organization",
          name: "The APEC Group",
          url: "https://www.theapecgroup.com",
        },
        subOrganization: {
          "@type": "Organization",
          name: "Metal Products USA",
          url: "https://www.metalproductsusa.com",
        },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://www.geopetroleum.com#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com",
        telephone: "844-GEO-4040",
        email: "info@geopetroleum.com",
        description:
          "Houston-based petroleum and environmental engineering company offering risk assessment, TCEQ compliance, canopy imaging, and UL fuel tank manufacturing across Texas and the Southeast.",
        logo: {
          "@type": "ImageObject",
          url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "40 Lyerly Street",
          addressLocality: "Houston",
          addressRegion: "TX",
          postalCode: "77022",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 29.834282,
          longitude: -95.381341,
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
        slogan:
          "One-Stop-Shop for All Your Petroleum & Environmental Solutions",
        foundingDate: "1988",
        sameAs: [
          "https://www.linkedin.com/company/geopetroleum",
          "https://www.facebook.com/geopetroleum",
        ],
        knowsAbout: [
          "TCEQ Title 30 TAC Chapter 334",
          "EPA 40 CFR Part 280",
          "Underground Storage Tank (UST) Compliance",
          "Aboveground Storage Tank (AST) Installation",
          "UL 2085 Fireguard® Protected Tanks",
          "UL 142 Steel Aboveground Tanks",
          "Wayne Fuel Dispensers",
          "Dover Fueling Solutions",
          "OPW Containment Sumps and Fluid Transfer",
          "Franklin Fueling Systems (FE Petro)",
          "Veeder-Root Automatic Tank Gauges (ATG)",
          "Verifone POS Forecourt Site Controllers",
          "Phase I and Phase II Environmental Site Assessments (ESA)",
          "SPCC Plans under EPA 40 CFR Part 112",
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
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Environmental Compliance Solutions",
                description:
                  "TCEQ Title 30 TAC Chapter 334 UST inspections, annual Stage I/II vapor recovery testing, line leak detection, and NOV mitigation.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Canopy Imaging Solutions",
                description:
                  "Commercial fuel station canopy engineering, ACM paneling, structural LED flush mount upgrades, and fascia branding.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Fuel Tank Manufacturing & Installation",
                description:
                  "Custom UL 142, UL 2085, Fireguard®, and Flameshield® certified aboveground (AST) and underground (UST) fuel storage tank fabrication.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "24/7 Emergency Spill Response & Remediation",
                description:
                  "Rapid hazardous material leak mitigation, containment sump repairs, contaminated soil excavation, and regulatory reporting.",
              },
            },
          ],
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "dateModified": "2026-08-14T00:00:00Z",
          "@id": "https://www.geopetroleum.com",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.geopetroleum.com#petroleumService",
        serviceType: "Petroleum and Environmental Solutions",
        provider: { "@id": "https://www.geopetroleum.com#localbusiness" },
        areaServed: [
          { "@type": "Place", name: "Houston" },
          { "@type": "Place", name: "Texas" },
          { "@type": "Place", name: "Southeast USA" },
        ],
        description:
          "Comprehensive petroleum and environmental services — from risk assessment and compliance management to canopy imaging and tank fabrication.",
        mainEntityOfPage: {
          "@type": "WebPage",
          "dateModified": "2026-08-14T00:00:00Z",
          "@id": "https://www.geopetroleum.com",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.geopetroleum.com#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What types of fuel retail and industrial clients does Geo Petroleum serve in Texas?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum serves commercial fuel retailers, independent c-store operators, bulk petroleum distributors, fleet fueling depots, municipalities, and industrial facilities across Houston, Texas, and the Gulf Coast region. Our turnkey solutions support both private enterprises and public sector infrastructure with dedicated regulatory, engineering, and maintenance expertise.",
            },
          },
          {
            "@type": "Question",
            name: "What are the core environmental and petroleum services provided by Geo Petroleum?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum provides comprehensive petroleum infrastructure and environmental engineering services, including Phase I/II Environmental Site Assessments (ESAs), TCEQ compliance testing, custom UL-certified fuel tank fabrication, and turnkey canopy imaging systems. We oversee projects from initial environmental due diligence through commercial commissioning and ongoing compliance management.",
            },
          },
          {
            "@type": "Question",
            name: "How does Geo Petroleum ensure compliance with TCEQ and EPA regulations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum ensures compliance with Texas Commission on Environmental Quality (TCEQ) standards through certified Stage I/II vapor recovery testing, hydrostatic tank testing, ATG monitor certifications, and direct submission of regulatory documentation. Our certified inspectors resolve compliance gaps proactively to prevent notices of violation (NOVs) and costly municipal fines.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer preventative maintenance for fuel dispensers and UST systems?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum provides structured preventative maintenance programs for underground storage tank (UST) systems and retail fuel dispensers, including precision meter calibration, filter changes, leak detector validation, and cathodic protection monitoring. Scheduled routine service keeps fueling operations continuous, safe, and fully compliant with state and federal fire safety standards.",
            },
          },
          {
            "@type": "Question",
            name: "Can Geo Petroleum upgrade our existing gas station canopy and lighting?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum modernizes commercial gas station canopies through high-efficiency flush-mount LED fixture retrofits, architectural Aluminum Composite Material (ACM) fascia panels, structural repairs, and complete brand reimaging. Our engineered upgrades dramatically reduce commercial utility costs while improving nighttime forecourt visibility, customer safety, and retail sales volume.",
            },
          },
          {
            "@type": "Question",
            name: "Are your environmental technicians available for emergency spill response?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Geo Petroleum deploys 24/7 emergency environmental response teams across Houston and Texas to contain hazardous fuel releases, repair active piping and tank leaks, and execute immediate site mitigation. Our certified technicians rapidly stabilize the spill perimeter, coordinate regulatory notifications, and initiate required soil and groundwater remediation protocols.",
            },
          },
        ],
        mainEntityOfPage: {
          "@type": "WebPage",
          "dateModified": "2026-08-14T00:00:00Z",
          "@id": "https://www.geopetroleum.com",
        },
      },
    ],
  };

  return <SchemaMarkup id="home-schema" data={schema} />;
}
