import SchemaMarkup from "./SchemaMarkup";

const BlogsSchema = () => {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": "https://www.geopetroleum.com/blogs#blog",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.geopetroleum.com/blogs",
      },
      name: "Geo Petroleum Blog",
      description:
        "Insights, updates, and best practices in environmental services, fuel systems, compliance, and canopy solutions from Geo Petroleum in Houston, TX.",
      publisher: {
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
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+1-844-436-4040",
          contactType: "customer service",
          areaServed: "US-TX",
          availableLanguage: "English",
        },
        sameAs: [
          "https://www.linkedin.com/company/geopetroleum",
          "https://www.theapecgroup.com",
        ],
      },
      inLanguage: "en-US",
      about: [
        { "@type": "Thing", name: "Environmental Compliance" },
        { "@type": "Thing", name: "Fuel Tank Manufacturing" },
        { "@type": "Thing", name: "Canopy Imaging Solutions" },
        { "@type": "Thing", name: "Petroleum Services in Texas" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://www.geopetroleum.com/blogs#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How often is the blog updated?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We publish new content regularly, featuring the latest trends, compliance insights, and operational best practices.",
          },
        },
        {
          "@type": "Question",
          name: "Is the content relevant to my region?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — we tailor articles for Houston, Texas, and the Southeast U.S., aligning with both local and national petroleum regulations.",
          },
        },
        {
          "@type": "Question",
          name: "Can I request topics or ask questions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely! Email info@geopetroleum.com — your question or idea may become our next featured post.",
          },
        },
        {
          "@type": "Question",
          name: "Is this content beginner-friendly?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — every article balances technical accuracy with simple explanations for easy understanding, no matter your experience level.",
          },
        },
        {
          "@type": "Question",
          name: "Can I share the blog posts with my team or clients?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Of course! Sharing helps us build a stronger, more safety-conscious petroleum community.",
          },
        },
      ],
    },
  ];

  return <SchemaMarkup id="blogs-schema" data={schema} />;
};

export default BlogsSchema;
