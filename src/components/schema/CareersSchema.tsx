import SchemaMarkup from "./SchemaMarkup";

const CareersSchema = () => {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.geopetroleum.com/careers#webpage",
      url: "https://www.geopetroleum.com/careers",
      name: "Careers at Geo Petroleum",
      description:
        "Explore rewarding careers in the petroleum and environmental services industry with Geo Petroleum in Houston, TX. View current job openings, employee benefits, and application details.",
      mainEntity: {
        "@type": "Organization",
        "@id": "https://www.geopetroleum.com/#organization",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com/",
        parentOrganization: {
          "@type": "Organization",
          name: "The APEC Group",
          url: "https://www.theapecgroup.com",
        },
        logo: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
        sameAs: [
          "https://www.linkedin.com/company/geopetroleum",
          "https://www.theapecgroup.com",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "844-GEO-4040",
          contactType: "HR & Recruitment",
          email: "info@geopetroleum.com",
          areaServed: "US-TX",
          availableLanguage: "English",
        },
        department: [
          {
            "@type": "Organization",
            name: "Environmental Compliance Department",
            description:
              "Handles regulatory testing, inspection, and compliance solutions across Texas.",
          },
          {
            "@type": "Organization",
            name: "Canopy Imaging & Construction Division",
            description:
              "Specializes in canopy design, fabrication, and installation for retail fuel stations.",
          },
          {
            "@type": "Organization",
            name: "Tank Manufacturing Division",
            description:
              "Designs and builds custom fuel storage tanks with high durability and safety standards.",
          },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://www.geopetroleum.com/careers#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do I need prior petroleum industry experience?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not always. While we actively hire experienced engineers and environmental consultants, we provide comprehensive on-the-job training for entry-level manufacturing, service, and site compliance roles.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide safety and compliance training (e.g., OSHA, HAZWOPER)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — every field employee receives rigorous safety and environmental compliance training, including OSHA 40 and industry-specific certifications to ensure safe operations.",
          },
        },
        {
          "@type": "Question",
          name: "Where are Geo Petroleum's active jobs and projects located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our corporate headquarters and primary manufacturing facilities are located in Houston, TX, with active field operations spanning across Texas and the Southeast U.S.",
          },
        },
        {
          "@type": "Question",
          name: "What types of petroleum and environmental jobs are available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We regularly hire for a wide range of positions, including environmental compliance specialists, UST/AST installation technicians, canopy fabricators, field operations managers, and logistics coordinators.",
          },
        },
      ],
    },
  ];

  return <SchemaMarkup id="careers-schema" data={schema} />;
};

export default CareersSchema;
