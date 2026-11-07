import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CookieConsent from "@/components/cookieConsent";
import MotionProvider from "@/components/motion/MotionProvider";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.geopetroleum.com"),
  title: {
    default: "Geo Petroleum | Environmental & Petroleum Solutions in Houston, TX",
    template: "%s | Geo Petroleum",
  },
  description:
    "Geo Petroleum delivers environmental risk assessments, TCEQ compliance solutions, UL-certified fuel tank manufacturing, and custom gas station canopy imaging across Houston, Texas, and the Southeast.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    other: [
      {
        rel: "android-chrome",
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
      },
      {
        rel: "android-chrome",
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.geopetroleum.com",
    siteName: "Geo Petroleum",
    title: "Geo Petroleum | Environmental & Petroleum Solutions in Houston, TX",
    description:
      "Turnkey environmental compliance, Phase I & II ESAs, custom fuel tank fabrication, and commercial gas station canopy imaging across Texas and the Southeast.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geo Petroleum | Environmental & Petroleum Solutions in Houston, TX",
    description:
      "Turnkey environmental compliance, Phase I & II ESAs, custom fuel tank fabrication, and commercial gas station canopy imaging across Texas and the Southeast.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${openSans.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Context Summary"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="LLM Full Knowledge Corpus"
        />
        <link
          rel="alternate"
          type="application/json"
          href="/api/llm"
          title="Structured AI Knowledge API"
        />
        <link
          rel="service-desc"
          type="application/json"
          href="/openapi.json"
          title="OpenAPI 3.1 Specification"
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-3 focus:bg-primary focus:text-white focus:font-bold focus:text-xs focus:uppercase focus:tracking-widest focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Header />
          <div className="grow">{children}</div>
          <Footer />
          <CookieConsent />
        </MotionProvider>
        {process.env.NODE_ENV === "production" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
