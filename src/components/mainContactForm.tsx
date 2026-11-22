"use client";

import React, { useState, useRef, useEffect } from "react";
import { track } from "@vercel/analytics";
import { ChevronDown, Send } from "lucide-react";
import { CLIENT_JS_TOKEN } from "@/lib/spamFilter";

const COOLDOWN_MS = 30_000;

const SERVICE_OPTIONS = [
  "Environmental Risk Assessment (Phase I / II ESA)",
  "TCEQ / EPA Compliance & Tank Testing",
  "Canopy Imaging & LED Retrofit",
  "Fuel Tank Manufacturing (UL-142 / UL-2085)",
  "Dispenser Maintenance & Calibration",
  "24/7 Emergency Spill / NOV Response",
  "General Inquiry",
];

const MainContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    serviceNeeded: "",
    siteScope: "",
    message: "",
  });

  const [focused, setFocused] = useState<{ [key: string]: boolean }>({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number>(0);
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const handleFocus = (field: string) =>
    setFocused({ ...focused, [field]: true });
  const handleBlur = (field: string) => {
    if (!formData[field as keyof typeof formData]) {
      setFocused({ ...focused, [field]: false });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitted(false);
    setError(null);

    const formElement = e.target as HTMLFormElement;
    const honeypot =
      (formElement.elements.namedItem("_gotcha") as HTMLInputElement | null)
        ?.value ?? "";
    const decoyWebsite =
      (formElement.elements.namedItem("website") as HTMLInputElement | null)
        ?.value ?? "";
    if (honeypot || decoyWebsite) {
      setSubmitting(false);
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedAt < COOLDOWN_MS) {
      setError("Please wait 30 seconds before submitting another message.");
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          _gotcha: honeypot,
          website: decoyWebsite,
          _elapsedMs: now - mountedAtRef.current,
          _jsToken: CLIENT_JS_TOKEN,
        }),
      });

      if (response.ok) {
        track("contact_lead_submitted", {
          service: formData.serviceNeeded || "Unspecified",
        });
        setLastSubmittedAt(Date.now());
        setSubmitted(true);
        setFormData({
          fullName: "",
          companyName: "",
          email: "",
          phone: "",
          serviceNeeded: "",
          siteScope: "",
          message: "",
        });
        setFocused({});
      } else {
        const errPayload = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        setError(
          errPayload.error || "Oops! Something went wrong. Please try again.",
        );
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const fields = [
    {
      name: "fullName",
      label: "Full Name",
      type: "text",
      required: true,
      maxLength: 100,
      autoComplete: "name",
    },
    {
      name: "companyName",
      label: "Company Name",
      type: "text",
      required: true,
      maxLength: 100,
      autoComplete: "organization",
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      required: true,
      maxLength: 150,
      autoComplete: "email",
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "tel",
      required: false,
      maxLength: 30,
      autoComplete: "tel",
    },
  ];

  const isActive = (name: string) =>
    focused[name] || !!formData[name as keyof typeof formData];

  return (
    <div id="MainContactForm" className="w-full">
      <div className="relative border border-[#d8d8d8] bg-white p-8 sm:p-10">
        {/* Corner notches */}
        <div className="absolute -top-px -left-px w-5 h-5 bg-primary" />
        <div className="absolute -top-px -right-px w-5 h-5 bg-primary" />
        <div className="absolute -bottom-px -left-px w-5 h-5 bg-primary" />
        <div className="absolute -bottom-px -right-px w-5 h-5 bg-primary" />
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-primary" />

        {/* Form header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-px w-6 bg-primary" />
            <span
              className="text-[10px] font-bold tracking-[0.22em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Get In Touch
            </span>
          </div>
          <h3
            className="text-xl sm:text-2xl font-black text-[#1a1a1a]"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Request a Project Estimate or Consultation
          </h3>
        </div>

        {/* Status messages */}
        {submitted && (
          <div
            role="alert"
            aria-live="polite"
            className="mb-6 p-4 border-l-4 border-primary bg-primary/5 text-[#1a1a1a] text-sm font-medium"
          >
            ✓ Thank you! Your inquiry has been routed to our Houston engineering
            &amp; compliance team. We respond within one business day.
          </div>
        )}
        {error && (
          <div
            role="alert"
            aria-live="assertive"
            className="mb-6 p-4 border-l-4 border-red-500 bg-red-50 text-red-700 text-sm font-medium"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Anti-spam Honeypots (off-screen rather than display:none so headless bots don't skip them) */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden opacity-0 pointer-events-none"
          >
            <label htmlFor="contact-gotcha">Leave this field blank</label>
            <input
              id="contact-gotcha"
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
            />
            <label htmlFor="contact-website">Company Website URL</label>
            <input
              id="contact-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* 2-col grid for contact identity fields */}
          <div className="grid sm:grid-cols-2 gap-5">
            {fields.map(
              ({ name, label, type, required, maxLength, autoComplete }) => (
                <div key={name} className="relative">
                  <label
                    htmlFor={`contact-${name}`}
                    className={`absolute left-4 pointer-events-none transition-all duration-200 font-medium z-10
                    ${
                      isActive(name)
                        ? "-top-2.5 text-[11px] bg-white px-1 text-primary font-bold"
                        : "top-3.5 text-sm text-[#595959]"
                    }`}
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {label}
                    {required && " *"}
                  </label>
                  <input
                    id={`contact-${name}`}
                    type={type}
                    name={name}
                    value={formData[name as keyof typeof formData]}
                    onFocus={() => handleFocus(name)}
                    onBlur={() => handleBlur(name)}
                    onChange={handleChange}
                    required={required}
                    maxLength={maxLength}
                    autoComplete={autoComplete}
                    className={`w-full px-4 py-3.5 text-sm text-[#1a1a1a] bg-[#f9f9f7] border transition-colors duration-200 focus:outline-none focus:bg-white
                    ${
                      isActive(name)
                        ? "border-primary bg-white"
                        : "border-[#e0e0e0] hover:border-[#c0c0c0]"
                    }`}
                    style={{ fontFamily: "var(--font-body), sans-serif" }}
                  />
                </div>
              ),
            )}
          </div>

          {/* 2-col grid for B2B service & site qualification */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="relative">
              <label
                htmlFor="contact-serviceNeeded"
                className={`absolute left-4 pointer-events-none transition-all duration-200 font-medium z-10
                ${
                  isActive("serviceNeeded")
                    ? "-top-2.5 text-[11px] bg-white px-1 text-primary font-bold"
                    : "-top-2.5 text-[11px] bg-white px-1 text-[#595959] font-bold"
                }`}
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Service Needed *
              </label>
              <select
                id="contact-serviceNeeded"
                name="serviceNeeded"
                value={formData.serviceNeeded}
                onFocus={() => handleFocus("serviceNeeded")}
                onBlur={() => handleBlur("serviceNeeded")}
                onChange={handleChange}
                required
                className={`w-full appearance-none px-4 pr-10 py-3.5 text-sm bg-[#f9f9f7] border transition-colors duration-200 focus:outline-none focus:bg-white
                ${
                  formData.serviceNeeded ? "text-[#1a1a1a]" : "text-[#595959]"
                }
                ${
                  isActive("serviceNeeded")
                    ? "border-primary bg-white"
                    : "border-[#e0e0e0] hover:border-[#c0c0c0]"
                }`}
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              >
                <option value="" disabled>
                  Select primary service...
                </option>
                {SERVICE_OPTIONS.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#595959] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <div className="relative">
              <label
                htmlFor="contact-siteScope"
                className={`absolute left-4 pointer-events-none transition-all duration-200 font-medium z-10
                ${
                  isActive("siteScope")
                    ? "-top-2.5 text-[11px] bg-white px-1 text-primary font-bold"
                    : "top-3.5 text-sm text-[#595959]"
                }`}
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Facility City / # of Sites
              </label>
              <input
                id="contact-siteScope"
                type="text"
                name="siteScope"
                value={formData.siteScope}
                onFocus={() => handleFocus("siteScope")}
                onBlur={() => handleBlur("siteScope")}
                onChange={handleChange}
                maxLength={120}
                autoComplete="address-level2"
                className={`w-full px-4 py-3.5 text-sm text-[#1a1a1a] bg-[#f9f9f7] border transition-colors duration-200 focus:outline-none focus:bg-white
                ${
                  isActive("siteScope")
                    ? "border-primary bg-white"
                    : "border-[#e0e0e0] hover:border-[#c0c0c0]"
                }`}
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              />
            </div>
          </div>

          {/* Message textarea */}
          <div className="relative">
            <label
              htmlFor="contact-message"
              className={`absolute left-4 pointer-events-none transition-all duration-200 font-medium z-10
                ${
                  isActive("message")
                    ? "-top-2.5 text-[11px] bg-white px-1 text-primary font-bold"
                    : "top-3.5 text-sm text-[#595959]"
                }`}
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Project Details or Message *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={formData.message}
              onFocus={() => handleFocus("message")}
              onBlur={() => handleBlur("message")}
              onChange={handleChange}
              required
              maxLength={2000}
              className={`w-full px-4 py-3.5 text-sm text-[#1a1a1a] bg-[#f9f9f7] border transition-colors duration-200 focus:outline-none focus:bg-white resize-none
                ${
                  isActive("message")
                    ? "border-primary bg-white"
                    : "border-[#e0e0e0] hover:border-[#c0c0c0]"
                }`}
              style={{ fontFamily: "var(--font-body), sans-serif" }}
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <span
              className="text-[11px] text-[#595959]"
              style={{ fontFamily: "var(--font-body), sans-serif" }}
            >
              * Required fields
            </span>
            <button
              type="submit"
              disabled={submitting}
              className={`group inline-flex items-center gap-3 px-8 py-4
                         bg-primary text-white font-bold text-xs uppercase tracking-widest
                         transition-all duration-300 cursor-pointer
                         ${
                           submitting
                             ? "opacity-50 cursor-not-allowed"
                             : "hover:bg-[#008f45] hover:gap-4"
                         }`}
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              {submitting ? "Sending..." : "Send Message"}
              <Send className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MainContactForm;
