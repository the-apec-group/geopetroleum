import { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Geo Petroleum",
  description: "Privacy Policy and Data Collection practices for Geo Petroleum.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="min-h-screen pt-32 pb-24 bg-[#f9f9f7]">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 bg-white shadow-sm border border-[#e0e0e0] p-10 lg:p-16">
          <h1 
            className="text-3xl font-black uppercase tracking-widest text-primary mb-8"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Privacy Policy
          </h1>
          
          <div 
            className="prose prose-sm max-w-none text-[#444] space-y-6"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            <p><strong>Last Updated:</strong> July 2026</p>
            
            <h2 className="text-xl font-bold text-[#222] mt-8 mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>1. Information We Collect</h2>
            <p>Geo Petroleum (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) collects information that you provide directly to us, such as when you fill out a contact form, submit a job application, or communicate with us. This may include your name, email address, phone number, company information, and resume details.</p>
            
            <h2 className="text-xl font-bold text-[#222] mt-8 mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>2. How We Use Information</h2>
            <p>We use the collected information to respond to inquiries, process job applications, provide requested services, and improve our website experience. We do not sell or share your personal data with third-party marketers.</p>

            <h2 className="text-xl font-bold text-[#222] mt-8 mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>3. Analytics and Cookies</h2>
            <p>With your explicit consent, we use Google Analytics and Vercel Analytics to understand how visitors interact with our website. These tools use cookies to collect standard internet log information and visitor behavior in an anonymous form. You can withdraw your consent at any time by clearing your browser cookies.</p>

            <h2 className="text-xl font-bold text-[#222] mt-8 mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>4. Data Security</h2>
            <p>We implement reasonable security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no data transmission over the internet or electronic storage system is 100% secure.</p>

            <h2 className="text-xl font-bold text-[#222] mt-8 mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>5. Contact Us</h2>
            <p>If you have any questions or concerns about this Privacy Policy, please contact us at <strong>info@geopetroleum.com</strong> or call us at <strong>844-GEO-4040</strong>.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
