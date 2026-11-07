import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Review the Terms of Use governing access to and use of the Geo Petroleum website and digital services.",
  alternates: {
    canonical: "https://www.geopetroleum.com/terms-of-use",
  },
  openGraph: {
    title: "Terms of Use | Geo Petroleum",
    description:
      "Review the Terms of Use governing access to and use of the Geo Petroleum website and digital services.",
    url: "https://www.geopetroleum.com/terms-of-use",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use | Geo Petroleum",
    description:
      "Review the Terms of Use governing access to and use of the Geo Petroleum website and digital services.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsOfUsePage() {
  return (
    <>
      <BreadcrumbSchema
        id="terms-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          {
            name: "Terms of Use",
            item: "https://www.geopetroleum.com/terms-of-use",
          },
        ]}
      />
      <main id="main-content" className="bg-[#f5f4f0] min-h-screen pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="bg-white border border-[#e0e0e0] p-8 sm:p-12 shadow-sm">
            <h1
              className="text-3xl sm:text-4xl font-black text-[#1a1a1a] mb-4"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Terms of Use
            </h1>
            <p className="text-sm text-[#595959] mb-8">
              Last Updated: January 1, 2026
            </p>

            <div
              className="space-y-6 text-[#444] text-base leading-relaxed"
              style={{ fontFamily: "var(--font-body), sans-serif" }}
            >
              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  1. Acceptance of Terms
                </h2>
                <p>
                  By accessing and using the Geo Petroleum website
                  (geopetroleum.com), you agree to comply with and be bound by
                  these Terms of Use. If you do not agree to these terms, please
                  discontinue use of the site immediately.
                </p>
              </section>

              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  2. Informational Purposes Only
                </h2>
                <p>
                  The materials, service descriptions, and regulatory overview
                  content on this website are provided for general informational
                  purposes. They do not constitute formal engineering, legal, or
                  environmental regulatory certification without a signed
                  commercial service agreement with Geo Petroleum.
                </p>
              </section>

              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  3. Intellectual Property
                </h2>
                <p>
                  All content on this site—including text, graphics, logos,
                  project photography, videos, and custom visual designs—is the
                  property of Geo Petroleum or its licensors and is protected by
                  United States copyright and trademark laws.
                </p>
              </section>

              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  4. User Submissions
                </h2>
                <p>
                  When submitting inquiries or job applications through our
                  website, you agree to provide accurate, current, and truthful
                  information. You may not use automated bots, scrapers, or
                  malicious payloads against our form endpoints.
                </p>
              </section>

              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  5. Limitation of Liability
                </h2>
                <p>
                  Geo Petroleum shall not be liable for any direct, indirect,
                  incidental, or consequential damages resulting from the use or
                  inability to use this website or reliance on any information
                  provided herein.
                </p>
              </section>

              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  6. Governing Law
                </h2>
                <p>
                  These Terms of Use are governed by and construed in accordance
                  with the laws of the State of Texas, with exclusive venue in
                  Harris County, Texas.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
