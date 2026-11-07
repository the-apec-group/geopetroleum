import SchemaMarkup from "./SchemaMarkup";

const HomeSchema = () => {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://www.geopetroleum.com/#organization",
      name: "Geo Petroleum",
      url: "https://www.geopetroleum.com/",
      parentOrganization: {
        "@type": "Organization",
        name: "The APEC Group",
        url: "https://www.theapecgroup.com",
      },
      logo: {
        "@type": "ImageObject",
        url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
      },
      description:
        "Geo Petroleum is a trusted provider of environmental and petroleum services in Houston, TX — offering fuel system installation, tank manufacturing, canopy imaging, and environmental compliance solutions across Texas and the Southeast.",
      foundingDate: "1990",
      sameAs: [
        "https://www.linkedin.com/company/geopetroleum",
        "https://www.theapecgroup.com",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+1-844-436-4040",
          contactType: "customer service",
          email: "info@geopetroleum.com",
          areaServed: "US-TX",
          availableLanguage: ["English"],
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "5050 N Sam Houston Pkwy W, Suite #300",
        addressLocality: "Houston",
        addressRegion: "TX",
        postalCode: "77086",
        addressCountry: "US",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://www.geopetroleum.com/#localbusiness",
      name: "Geo Petroleum",
      image:
        "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
      url: "https://www.geopetroleum.com/",
      telephone: "+1-844-436-4040",
      email: "info@geopetroleum.com",
      priceRange: "$$",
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
      openingHours: "Mo-Fr 08:00-17:00",
      areaServed: {
        "@type": "Place",
        name: "Texas and the Southeast United States",
      },
      sameAs: [
        "https://www.linkedin.com/company/geopetroleum",
        "https://www.theapecgroup.com",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://www.geopetroleum.com/#services",
      serviceType: [
        "Environmental Risk Assessment",
        "Environmental Compliance Solutions",
        "Canopy Imaging Solutions",
        "Fuel Tank Manufacturing",
      ],
      provider: {
        "@id": "https://www.geopetroleum.com/#organization",
      },
      areaServed: {
        "@type": "State",
        name: "Texas",
      },
      description:
        "Comprehensive petroleum and environmental solutions including environmental risk assessments, compliance management, canopy imaging, and custom fuel tank manufacturing.",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://www.geopetroleum.com/#faq",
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
    },
  ];

  return <SchemaMarkup id="home-schema" data={schema} />;
};

export default HomeSchema;
