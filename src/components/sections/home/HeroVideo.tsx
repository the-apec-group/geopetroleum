"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export default function HeroVideo() {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay blocked by browser power-saver policy; poster remains visible
      });
    }
  }, [prefersReducedMotion]);

  return (
    <video
      ref={videoRef}
      autoPlay={!prefersReducedMotion}
      loop
      muted
      playsInline
      preload="metadata"
      poster="/images/home/GeoOneStopShop-poster.webp"
      aria-label="Geo Petroleum one-stop-shop animation showcasing fuel station canopies, storage tanks, compliance testing, and environmental assessments"
      className="w-full h-full object-contain block aspect-square bg-white"
    >
      <source src="/images/home/GeoOneStopShop.mp4" type="video/mp4" />
    </video>
  );
}

