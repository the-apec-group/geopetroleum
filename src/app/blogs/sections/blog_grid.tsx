"use client";

import { motion } from "framer-motion";
import { BLOG_POSTS } from "@/data/blogs";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, User } from "lucide-react";

const BlogGrid = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Subtle Background Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#00a651 1px, transparent 1px), linear-gradient(90deg, #00a651 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span
                className="text-[11px] font-bold tracking-[0.25em] uppercase text-primary"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Latest Articles
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-[#1a1a1a]!"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Industry Insights & Updates
            </h2>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {BLOG_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col h-full bg-white border border-[#eaeaea] hover:border-primary hover:shadow-[0_8px_30px_rgba(0,166,81,0.08)] transition-all duration-500"
            >
              <Link
                href={`/blogs/${post.slug}`}
                className="relative block h-[260px] overflow-hidden"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div
                  className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {post.category}
                </div>
              </Link>

              <div className="flex flex-col grow p-6 sm:p-8">
                <div
                  className="flex items-center gap-4 text-[12px] text-[#888] mb-4"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> {post.author}
                  </span>
                </div>

                <Link href={`/blogs/${post.slug}`}>
                  <h3
                    className="text-xl sm:text-2xl font-bold text-[#1a1a1a] group-hover:text-primary transition-colors duration-300 leading-[1.3] mb-4"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {post.title}
                  </h3>
                </Link>

                <p
                  className="text-[#666] text-sm leading-relaxed mb-8 grow"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  {post.excerpt}
                </p>

                <Link
                  href={`/blogs/${post.slug}`}
                  className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#1a1a1a] group-hover:text-primary transition-colors duration-300 w-fit"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Read Article
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogGrid;
