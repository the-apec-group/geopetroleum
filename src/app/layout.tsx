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
  title: "GeoPetroleum",
  description: "Your one-stop shop for petroleum solutions with an eco-friendly approach.",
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
