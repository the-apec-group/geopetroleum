import { OG_CONTENT_TYPE, OG_SIZE, renderGeoOgCard } from "@/lib/ogCard";
import { BLOG_POSTS } from "@/data/blogs";

export const alt = "Geo Petroleum Technical Article";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return renderGeoOgCard({
      eyebrow: "Geo Petroleum Insights",
      titleLine1: "TECHNICAL ARTICLE",
      titleHighlight: "PETROLEUM & COMPLIANCE",
      subtitle:
        "Regulatory compliance, environmental risk assessment, tank manufacturing, and forecourt engineering insights.",
    });
  }

  const words = post.title.split(" ");
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(" ");
  const line2 = words.slice(mid).join(" ");

  return renderGeoOgCard({
    eyebrow: `${post.category} • ${post.date}`,
    titleLine1: line1,
    titleHighlight: line2 || "Geo Petroleum",
    subtitle: post.excerpt,
    metaBadge: `${post.author.toUpperCase()} • HOUSTON, TX`,
  });
}

