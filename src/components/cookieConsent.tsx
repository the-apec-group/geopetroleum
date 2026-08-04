"use client";

import { useState, useEffect } from "react";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function CookieConsent() {
  const [consent, setConsent] = useState<boolean | null>(true); // start as true to avoid hydration mismatch if not mounted, wait, better to use null but it mounts to null and then updates.

  // To prevent hydration mismatch, we only check localStorage on mount.
  // We initialize as undefined, then update state.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedConsent = localStorage.getItem("cookie_consent");
    if (storedConsent === "true") setConsent(true);
    else if (storedConsent === "false") setConsent(false);
    else setConsent(null);
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "true");
    setConsent(true);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie_consent", "false");
    setConsent(false);
  };

  if (!mounted) return null;

  return (
    <>
      {consent === true && (
        <>
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-ZCGH09L741"
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZCGH09L741');
            `}
          </Script>
          {process.env.NODE_ENV === "production" && <Analytics />}
        </>
      )}

      <AnimatePresence>
        {consent === null && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-[100] bg-white border-t border-[#e0e0e0] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] p-6 md:p-8"
          >
            <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1 max-w-4xl">
                <h3 
                  className="text-[13px] font-bold tracking-[0.14em] uppercase text-primary mb-2" 
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Cookie Consent
                </h3>
                <p 
                  className="text-sm text-[#555] leading-relaxed" 
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  We use cookies and third-party analytics to improve your experience on our website. By clicking &quot;Accept All&quot;, you consent to the use of these tracking technologies as outlined in our <Link href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>.
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
                <button
                  onClick={handleDecline}
                  className="flex-1 md:flex-none px-6 py-3 border border-[#ccc] text-[12px] font-bold tracking-widest uppercase text-[#555] hover:bg-[#f5f5f5] transition-colors"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Decline
                </button>
                <button
                  onClick={handleAccept}
                  className="flex-1 md:flex-none px-6 py-3 bg-primary text-white text-[12px] font-bold tracking-widest uppercase hover:bg-[#008f45] transition-colors"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Accept All
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
