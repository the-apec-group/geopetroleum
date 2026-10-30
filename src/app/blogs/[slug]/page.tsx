import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blogs";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Tag, Award } from "lucide-react";
import CTASection from "@/components/cta";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const canonicalUrl = `https://www.geopetroleum.com/blogs/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${post.title} | Geo Petroleum`,
      description: post.excerpt,
      url: canonicalUrl,
      siteName: "Geo Petroleum",
      type: "article",
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author],
      images: [
        {
          url: `https://www.geopetroleum.com${post.image}`,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Geo Petroleum`,
      description: post.excerpt,
      images: [`https://www.geopetroleum.com${post.image}`],
    },
  };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.geopetroleum.com/blogs/${post.slug}`,
    },
    headline: post.title,
    description: post.excerpt,
    image: `https://www.geopetroleum.com${post.image}`,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: post.authorRole || "Environmental & Petroleum Specialist",
      url: post.authorLinkedIn || "https://www.linkedin.com/company/geopetroleum",
      worksFor: {
        "@type": "Organization",
        name: "Geo Petroleum",
        url: "https://www.geopetroleum.com",
      },
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://www.geopetroleum.com/#organization",
      name: "Geo Petroleum",
      logo: {
        "@type": "ImageObject",
        url: "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp",
      },
    },
  };

  return (
    <>
      <script
        id={`blog-post-schema-${post.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
      <BreadcrumbSchema
        id={`blog-breadcrumb-${post.slug}`}
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          { name: "Blog", item: "https://www.geopetroleum.com/blogs" },
          {
            name: post.title,
            item: `https://www.geopetroleum.com/blogs/${post.slug}`,
          },
        ]}
      />
      <main id="main-content" className="flex flex-col min-h-screen bg-[#f5f4f0]">
        {/* Blog Hero */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#1a1a1a] text-white overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative max-w-[1000px] mx-auto px-6 sm:px-10 z-10">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-primary hover:text-white text-xs font-bold uppercase tracking-widest mb-8 transition-colors"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              <ArrowLeft className="w-4 h-4" /> Back to All Articles
            </Link>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#b5b5b5] mb-6">
              <span className="flex items-center gap-1.5 bg-primary/20 text-primary px-3 py-1 font-bold uppercase tracking-wider">
                <Tag className="w-3.5 h-3.5" /> {post.category}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> {post.author}
              </span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.15] text-white!"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              {post.title}
            </h1>
          </div>
        </section>

        {/* Blog Content */}
        <section className="relative py-16 lg:py-24 max-w-[1000px] mx-auto px-6 sm:px-10 w-full">
          {/* Featured Image */}
          <div className="relative w-full h-[300px] sm:h-[450px] mb-12 border-4 border-white shadow-lg overflow-hidden bg-white">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 1000px) 100vw, 1000px"
              priority
            />
          </div>

          {/* Article Body */}
          <article
            className="bg-white p-8 sm:p-12 lg:p-16 border border-[#e0e0e0] shadow-sm prose prose-lg max-w-none
              prose-headings:font-bold prose-headings:text-[#1a1a1a]
              prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-10 prose-h2:mb-6 prose-h2:border-l-4 prose-h2:border-primary prose-h2:pl-4
              prose-p:text-[#444] prose-p:leading-relaxed prose-p:mb-6
              prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-6 prose-li:text-[#444] prose-li:mb-2
              prose-strong:text-[#1a1a1a]"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Author Bio Box (E-E-A-T Signal) */}
          <aside className="mt-10 bg-white border border-[#e0e0e0] border-l-4 border-l-primary p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 text-primary font-black text-xl">
                {post.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    <Award className="w-3.5 h-3.5" /> Reviewed &amp; Authored By
                  </span>
                </div>
                <h3
                  className="text-lg font-black text-[#1a1a1a]"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {post.author} —{" "}
                  <span className="font-semibold text-[#555] text-base">
                    {post.authorRole || "Environmental & Petroleum Specialist"}
                  </span>
                </h3>
                <p
                  className="text-sm text-[#555] leading-relaxed pt-1"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  Published by Geo Petroleum’s technical engineering and
                  environmental compliance division in Houston, TX, adhering to
                  TCEQ Title 30 TAC Chapter 334, EPA 40 CFR Part 280, and PEI
                  recommended practices.
                </p>
              </div>
            </div>
          </aside>
        </section>

        <CTASection />
      </main>
    </>
  );
}
