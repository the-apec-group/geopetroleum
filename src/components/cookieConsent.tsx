"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const CONSENT_EVENT = "geo-cookie-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot(): string | null {
  try {
    return localStorage.getItem("cookie_consent");
  } catch {
    return null;
  }
}

function getServerSnapshot(): string {
  return "ssr";
}

export default function CookieConsent() {
  const storedConsent = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (storedConsent === "ssr") return null;

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "true");
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  const handleDecline = () => {
    localStorage.setItem("cookie_consent", "false");
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <>
      {storedConsent === "true" && (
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
        </>
      )}

      <AnimatePresence>
        {storedConsent === null && (
          <motion.div
            role="region"
            aria-label="Cookie consent preferences"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-[100] bg-white border-t border-[#e0e0e0] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] p-6 md:p-8"
          >
            <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1 max-w-4xl">
                <h2
                  className="text-[13px] font-bold tracking-[0.14em] uppercase text-primary mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Cookie Consent
                </h2>
                <p
                  className="text-sm text-[#555] leading-relaxed"
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                >
                  We use cookies and third-party analytics to improve your
                  experience on our website. By clicking &quot;Accept All&quot;,
                  you consent to the use of these tracking technologies as
                  outlined in our{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-primary font-semibold hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
                <button
                  type="button"
                  onClick={handleDecline}
                  className="flex-1 md:flex-none px-6 py-3 border border-[#ccc] text-[12px] font-bold tracking-widest uppercase text-[#555] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={handleAccept}
                  className="flex-1 md:flex-none px-6 py-3 bg-primary text-white text-[12px] font-bold tracking-widest uppercase hover:bg-[#008f45] transition-colors cursor-pointer"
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
