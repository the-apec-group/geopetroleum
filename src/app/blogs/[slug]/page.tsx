import { BLOG_POSTS } from "@/data/blogs";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import CTASection from "@/components/cta";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);
  if (!post) return { title: "Post Not Found" };
  
  return {
    title: `${post.title} | Geo Petroleum Blogs`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://www.geopetroleum.com/blogs/${post.slug}`,
      type: "article",
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author],
      images: [
        {
          url: `https://www.geopetroleum.com${post.image}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [`https://www.geopetroleum.com${post.image}`],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Calculate read time roughly based on word count
  const wordCount = post.content.split(/\s+/).length;
  const readTime = Math.ceil(wordCount / 200) || 1;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      
      <main className="flex-grow pt-28 pb-20">
        <article className="max-w-[800px] mx-auto px-6 sm:px-10">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": `https://www.geopetroleum.com/blogs/${post.slug}`
                },
                "headline": post.title,
                "description": post.excerpt,
                "image": `https://www.geopetroleum.com${post.image}`,
                "author": {
                  "@type": "Person",
                  "name": post.author,
                  ...(post.authorRole && { "jobTitle": post.authorRole }),
                  ...(post.authorLinkedIn && { "url": post.authorLinkedIn })
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "Geo Petroleum",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://www.geopetroleum.com/logos/components/header/Geo-Petroleum.webp"
                  }
                },
                "datePublished": new Date(post.date).toISOString().split('T')[0],
                "dateModified": new Date(post.date).toISOString().split('T')[0]
              })
            }}
          />

          
          <Link href="/blogs" className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#888] hover:text-primary transition-colors duration-300 mb-10"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
            <ArrowLeft className="w-4 h-4" /> Back to Blogs
          </Link>

          <header className="mb-12">
            <div className="inline-block bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 mb-6"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
              {post.category}
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.15] text-[#1a1a1a]! mb-8"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 py-5 border-y border-[#eaeaea] text-[12px] text-[#666]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
              <div className="flex flex-col gap-1">
                <span className="flex items-center gap-2 font-bold text-[#1a1a1a]"><User className="w-4 h-4" /> {post.author}</span>
                {post.authorRole && <span className="text-[10px] text-[#888] tracking-widest uppercase ml-6">{post.authorRole}</span>}
              </div>
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {readTime} min read</span>
            </div>
          </header>

          <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] mb-14 rounded-sm overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 800px) 100vw, 800px"
            />
          </div>

          <div 
            className="w-full text-[#444]
                       [&>h2]:text-3xl [&>h2]:font-black [&>h2]:text-[#1a1a1a] [&>h2]:mt-12 [&>h2]:mb-6 [&>h2]:font-heading
                       [&>h3]:text-2xl [&>h3]:font-black [&>h3]:text-[#1a1a1a] [&>h3]:mt-8 [&>h3]:mb-4 [&>h3]:font-heading
                       [&>p]:text-lg [&>p]:leading-[1.8] [&>p]:mb-6 [&>p]:text-[#444]
                       [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:text-lg [&>ul]:text-[#444]
                       [&>ul>li]:mb-2 
                       [&_strong]:font-bold [&_strong]:text-[#1a1a1a]
                       [&_em]:italic"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

        </article>
      </main>
      
      <CTASection />
      <Footer />
    </div>
  );
}
