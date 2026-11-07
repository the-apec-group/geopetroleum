"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export interface TestimonialItem {
  name: string;
  company: string;
  location: string;
  text: string;
}

interface TestimonialCarouselProps {
  testimonials: TestimonialItem[];
  cardBg?: "white" | "alabaster";
}

const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({
  testimonials,
  cardBg = "white",
}) => {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focusedInside, setFocusedInside] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const paused =
    hovered || focusedInside || Boolean(prefersReducedMotion) || testimonials.length <= 1;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, testimonials.length]);

  const prev = () =>
    setIndex((p) => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((p) => (p + 1) % testimonials.length);

  const current = testimonials[index] ?? testimonials[0];
  if (!current) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="max-w-3xl mx-auto"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocusedInside(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocusedInside(false);
        }
      }}
    >
      {/* Industrial framed panel */}
      <div
        className={`relative border border-[#d8d8d8] p-1 shadow-sm ${
          cardBg === "alabaster" ? "bg-[#fafaf8]" : "bg-white"
        }`}
      >
        <div className="absolute -top-px -left-px w-5 h-5 bg-primary" />
        <div className="absolute -top-px -right-px w-5 h-5 bg-primary" />
        <div className="absolute -bottom-px -left-px w-5 h-5 bg-primary" />
        <div className="absolute -bottom-px -right-px w-5 h-5 bg-primary" />
        <div className="h-[3px] w-full bg-primary" />

        <div className="px-8 sm:px-12 pt-10 pb-8" aria-live="polite">
          {/* Quote icon */}
          <div className="w-11 h-11 flex items-center justify-center bg-primary mb-8">
            <Quote className="w-5 h-5 text-white" strokeWidth={1.9} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <blockquote
                className="text-lg sm:text-xl text-[#2d2d2d] leading-relaxed mb-8 italic"
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              >
                &ldquo;{current.text}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-px h-8 bg-primary" />
                <div>
                  <p
                    className="text-[12px] font-black uppercase tracking-[0.15em] text-[#1a1a1a]"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {current.name}
                  </p>
                  <p
                    className="text-[11px] uppercase tracking-[0.15em] text-primary font-bold mt-0.5"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {current.company} · {current.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Panel footer — accessible counter + progress + 44x44 controls */}
        <div className="border-t border-[#e5e5e5] px-6 sm:px-12 py-3.5 flex flex-wrap items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-3">
            <span
              className="text-[11px] font-bold text-[#595959] tracking-widest"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              {String(index + 1).padStart(2, "0")}/
              {String(testimonials.length).padStart(2, "0")}
            </span>
            <div
              className="w-24 h-[2px] bg-[#e0e0e0] overflow-hidden"
              aria-hidden="true"
            >
              {!paused && (
                <motion.div
                  key={index}
                  className="h-full bg-primary"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5.5, ease: "linear" }}
                />
              )}
            </div>
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#595959]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              {paused ? "Paused" : "Auto"}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 flex items-center justify-center border border-[#cfcfcf]
                         text-[#444] hover:border-primary hover:text-primary
                         focus-visible:outline-2 focus-visible:outline-primary
                         transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center">
              {testimonials.map((item, i) => (
                <button
                  key={`${item.name}-${i}`}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1} from ${item.name}`}
                  aria-current={i === index ? "true" : undefined}
                  className="min-w-11 min-h-11 flex items-center justify-center cursor-pointer group focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span
                    className={`block transition-all duration-300 ${
                      i === index
                        ? "w-6 h-2 bg-primary"
                        : "w-2.5 h-2.5 bg-[#8a8a8a] group-hover:bg-[#444]"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 flex items-center justify-center border border-[#cfcfcf]
                         text-[#444] hover:border-primary hover:text-primary
                         focus-visible:outline-2 focus-visible:outline-primary
                         transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;

