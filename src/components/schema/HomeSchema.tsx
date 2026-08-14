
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
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.geopetroleum.com#localbusiness",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com",
        telephone: "844-GEO-4040",
        email: "info@geopetroleum.com",
        description:
          "Houston-based petroleum and environmental company offering risk assessment, compliance, canopy imaging, and fuel tank manufacturing across Texas and the Southeast.",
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
              text: "Geo Petroleum partners with commercial fuel retailers, independent distributors, heavy fleet operators, municipalities, and large-scale industrial facilities across Houston, Texas, and the greater Southeast region.",
            },
          },
          {
            "@type": "Question",
            name: "What are the core environmental and petroleum services provided by Geo Petroleum?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We provide end-to-end turnkey solutions, including TCEQ/EPA environmental compliance testing, fuel system installations, preventative maintenance, risk assessments, and modern gas station canopy design.",
            },
          },
          {
            "@type": "Question",
            name: "How does Geo Petroleum ensure compliance with TCEQ and EPA regulations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our certified technicians conduct rigorous hydrostatic testing, Stage I/II vapor recovery checks, and ATG monitor validations. We handle all compliance paperwork and digital reporting to ensure you avoid notices of violation (NOVs) and costly fines.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer preventative maintenance for fuel dispensers and UST systems?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We offer customized, scheduled maintenance programs for Underground Storage Tanks (USTs) and fuel dispensers, including filter changes, meter calibration, and emergency spill response to eliminate costly operational downtime.",
            },
          },
          {
            "@type": "Question",
            name: "Can Geo Petroleum upgrade our existing gas station canopy and lighting?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Absolutely. Our design division specializes in canopy imaging, high-efficiency flush-mount LED upgrades, and custom Aluminum Composite Material (ACM) panel integration to enhance your brand's curb appeal and nighttime safety.",
            },
          },
          {
            "@type": "Question",
            name: "Are your environmental technicians available for emergency spill response?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, our hazardous material and environmental response teams are available 24/7 to mitigate spills, repair active leaks, and coordinate immediate remediation efforts to protect your site and the surrounding environment.",
            },
          }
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
