import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import CookieConsent from "@/components/cookieConsent";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.geopetroleum.com"),
  title: {
    default: "Geo Petroleum | Environmental & Petroleum Solutions",
    template: "%s | Geo Petroleum",
  },
  description: "Houston-based petroleum and environmental company offering risk assessment, compliance, canopy imaging, and fuel tank manufacturing across Texas and the Southeast.",
  openGraph: {
    title: "Geo Petroleum",
    description: "Your one-stop shop for environmental operations and petroleum services.",
    url: "https://www.geopetroleum.com",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geo Petroleum",
    description: "Your one-stop shop for environmental operations and petroleum services.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable} antialiased`}>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
