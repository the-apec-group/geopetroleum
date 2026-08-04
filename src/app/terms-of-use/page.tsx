import { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Terms of Use | Geo Petroleum",
  description: "Terms of Use and conditions for accessing Geo Petroleum services.",
};

export default function TermsOfUsePage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="min-h-screen pt-32 pb-24 bg-[#f9f9f7]">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 bg-white shadow-sm border border-[#e0e0e0] p-10 lg:p-16">
          <h1 
            className="text-3xl font-black uppercase tracking-widest text-primary mb-8"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Terms of Use
          </h1>
          
          <div 
            className="prose prose-sm max-w-none text-[#444] space-y-6"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            <p><strong>Last Updated:</strong> July 2026</p>
            
            <h2 className="text-xl font-bold text-[#222] mt-8 mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>1. Acceptance of Terms</h2>
            <p>By accessing and using the Geo Petroleum website (&quot;Site&quot;), you agree to be bound by these Terms of Use and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>
            
            <h2 className="text-xl font-bold text-[#222] mt-8 mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>2. Intellectual Property Rights</h2>
            <p>All content, features, and functionality on the Site, including text, graphics, logos, and images, are the exclusive property of Geo Petroleum and are protected by intellectual property laws. You may not reproduce, distribute, or modify any materials without prior written consent.</p>

            <h2 className="text-xl font-bold text-[#222] mt-8 mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>3. User Conduct</h2>
            <p>You agree to use the Site only for lawful purposes. You must not use the Site to transmit any unauthorized advertising, promotional materials, spam, or malicious software. Any unauthorized automated scraping or bot activity on our forms is strictly prohibited.</p>

            <h2 className="text-xl font-bold text-[#222] mt-8 mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>4. Disclaimer of Warranties</h2>
            <p>The materials on the Site are provided on an &quot;as is&quot; basis. Geo Petroleum makes no warranties, expressed or implied, and hereby disclaims all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.</p>

            <h2 className="text-xl font-bold text-[#222] mt-8 mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>5. Limitation of Liability</h2>
            <p>In no event shall Geo Petroleum or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the Site.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
