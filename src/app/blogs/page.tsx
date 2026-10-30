import { Metadata } from "next";
import Hero_Blogs from "./sections/hero_blogs";
import Intro_Blogs from "./sections/intro_blogs";
import Topics_Blogs from "./sections/topics_blogs";
import Audience_Blogs from "./sections/audience_blogs";
import FAQ_Blogs from "./sections/faq_blogs";
import BlogGrid from "./sections/blog_grid";
import CTASection from "@/components/cta";
import BlogsSchema from "@/components/schema/BlogsSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Insights & Updates on Environmental & Petroleum Solutions",
  description:
    "Explore the Geo Petroleum Blog for expert articles on environmental compliance, tank manufacturing, canopy imaging, and fuel system innovations across Houston and Texas.",
  keywords: [
    "Geo Petroleum Blog",
    "Petroleum Industry Insights",
    "Environmental Compliance Articles",
    "Fuel Tank Maintenance Tips",
    "Canopy Design Ideas",
    "TCEQ Compliance Updates",
    "EPA Regulations Texas",
    "Petroleum Services Houston TX",
  ],
  alternates: {
    canonical: "https://www.geopetroleum.com/blogs",
  },
  openGraph: {
    title:
      "Insights & Updates on Environmental & Petroleum Solutions | Geo Petroleum",
    description:
      "Explore the Geo Petroleum Blog for expert articles on environmental compliance, tank manufacturing, canopy imaging, and fuel system innovations across Houston and Texas.",
    url: "https://www.geopetroleum.com/blogs",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Insights & Updates on Environmental & Petroleum Solutions | Geo Petroleum",
    description:
      "Expert articles on TCEQ environmental compliance, tank manufacturing, canopy imaging, and fuel system maintenance in Texas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function BlogsPage() {
  return (
    <>
      <BlogsSchema />
      <BreadcrumbSchema
        id="blogs-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          { name: "Blog", item: "https://www.geopetroleum.com/blogs" },
        ]}
      />

      <main id="main-content" className="flex flex-col">
        <Hero_Blogs />
        <BlogGrid />
        <Intro_Blogs />
        <Topics_Blogs />
        <Audience_Blogs />
        <FAQ_Blogs />
        <CTASection />
      </main>
    </>
  );
}
