import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Geo Petroleum collects, uses, and protects your information across our services, contact forms, and career portals.",
  alternates: {
    canonical: "https://www.geopetroleum.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Geo Petroleum",
    description:
      "Learn how Geo Petroleum collects, uses, and protects your information across our services, contact forms, and career portals.",
    url: "https://www.geopetroleum.com/privacy-policy",
    siteName: "Geo Petroleum",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Geo Petroleum",
    description:
      "Learn how Geo Petroleum collects, uses, and protects your information across our services, contact forms, and career portals.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <BreadcrumbSchema
        id="privacy-breadcrumb"
        items={[
          { name: "Home", item: "https://www.geopetroleum.com" },
          {
            name: "Privacy Policy",
            item: "https://www.geopetroleum.com/privacy-policy",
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
              Privacy Policy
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
                  1. Introduction
                </h2>
                <p>
                  Geo Petroleum (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;)
                  respects your privacy and is committed to protecting the
                  personal and business information you share with us through
                  our website (geopetroleum.com). This Privacy Policy outlines
                  how we collect, process, retain, and safeguard your data.
                </p>
              </section>

              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  2. Information We Collect
                </h2>
                <p>
                  We collect information that you voluntarily provide to us when
                  requesting consultations, submitting contact inquiries, or
                  applying for career opportunities:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>
                    <strong>Contact &amp; Lead Data:</strong> Full name, company
                    name, business email address, telephone number, and project
                    details.
                  </li>
                  <li>
                    <strong>Recruitment &amp; Career Data:</strong> Full name,
                    email address, phone number, professional background, and
                    attached resume/CV documents.
                  </li>
                  <li>
                    <strong>Analytical &amp; Telemetry Data:</strong> Anonymized
                    browser metrics, page view durations, and interaction events
                    collected via Google Analytics and Vercel Analytics (subject
                    to your cookie consent preferences).
                  </li>
                </ul>
              </section>

              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  3. How We Use &amp; Process Your Information
                </h2>
                <p>
                  Your information is strictly utilized for legitimate B2B
                  commercial and operational purposes, including responding to
                  service inquiries, preparing project estimates, evaluating job
                  applications, and improving website performance. Form
                  submissions and recruitment attachments are securely routed
                  through our third-party form processor (Formspree, Inc.) in
                  accordance with industry-standard encryption protocols.
                </p>
              </section>

              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  4. Cookies &amp; Tracking Technologies
                </h2>
                <p>
                  We use analytical cookies to understand how visitors interact
                  with our website. Non-essential analytics scripts (such as
                  Google Analytics) are only initialized upon your explicit
                  consent via our cookie banner. You may withdraw or modify your
                  consent at any time by clearing your browser&apos;s local
                  storage for this domain.
                </p>
              </section>

              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  5. Data Sharing &amp; Retention
                </h2>
                <p>
                  Geo Petroleum does not sell, rent, or trade your personal or
                  corporate information to third-party marketers. Data is
                  retained only as long as necessary to fulfill commercial
                  engagements, evaluate employment candidacy, or comply with
                  applicable Texas and federal regulatory obligations.
                </p>
              </section>

              <section>
                <h2
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  6. Contact Us
                </h2>
                <p>
                  For questions regarding this Privacy Policy or to request
                  access to or deletion of your personal data, please contact us
                  at:
                </p>
                <p className="mt-2 font-semibold text-[#1a1a1a]">
                  Geo Petroleum
                  <br />
                  5050 N Sam Houston Pkwy W, Suite #300
                  <br />
                  Houston, TX 77086
                  <br />
                  Phone: 844-GEO-4040
                  <br />
                  Email: info@geopetroleum.com
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
