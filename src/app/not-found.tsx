"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen flex flex-col justify-center items-center bg-[var(--color-background)] text-[var(--color-text)] px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg"
      >
        <div className="flex justify-center mb-6">
          <div className="bg-[var(--color-accent)]/20 p-4 rounded-full">
            <AlertTriangle className="w-12 h-12 text-[var(--color-accent)]" />
          </div>
        </div>

        <h1 className="font-[family-name:var(--font-montserrat)] text-[var(--color-primary)] font-extrabold text-6xl mb-4">
          404
        </h1>

        <h2 className="font-[family-name:var(--font-montserrat)] text-[var(--color-secondary)] font-bold text-2xl mb-3">
          Page Not Found
        </h2>

        <p className="text-[var(--color-muted)] mb-8 leading-relaxed">
          Sorry, the page you are looking for doesn’t exist or may have been
          moved. Try heading back to the homepage.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[var(--color-primary)] text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-[var(--color-primary)]/90 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>
      </motion.div>
    </main>
  );
}
