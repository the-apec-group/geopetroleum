"use client";

import React, { useState, useRef, useEffect } from "react";
import { track } from "@vercel/analytics";
import { ChevronDown, Send, Upload } from "lucide-react";
import { CLIENT_JS_TOKEN } from "@/lib/spamFilter";

const COOLDOWN_MS = 30_000;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i;

const POSITION_OPTIONS = [
  "Petroleum Service Technician",
  "Environmental Compliance Specialist",
  "Canopy Fabrication & Installation Crew",
  "Tank Manufacturing Welder / Fitter",
  "Project Estimator / Coordinator",
  "General Application",
];

const CareersForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    positionInterest: "",
    message: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [focused, setFocused] = useState<{ [key: string]: boolean }>({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      const isAllowedType =
        ALLOWED_MIME_TYPES.includes(selected.type) ||
        ALLOWED_EXTENSIONS.test(selected.name);

      if (!isAllowedType) {
        setError("Invalid file format. Please upload a PDF, DOC, or DOCX file.");
        e.target.value = "";
        setFile(null);
        return;
      }

      if (selected.size > MAX_FILE_SIZE_BYTES) {
        setError("Resume file size must be 5 MB or less.");
        e.target.value = "";
        setFile(null);
        return;
      }

      setFile(selected);
    }
  };

  const isActive = (name: string) =>
    focused[name] || !!formData[name as keyof typeof formData];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitted(false);
    setError("");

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
      setError("Please wait 30 seconds before submitting another application.");
      setSubmitting(false);
      return;
    }

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) data.append(key, value);
      });
      if (honeypot) data.append("_gotcha", honeypot);
      if (decoyWebsite) data.append("website", decoyWebsite);
      data.append("_elapsedMs", String(now - mountedAtRef.current));
      data.append("_jsToken", CLIENT_JS_TOKEN);
      if (file) data.append("resume", file);

      const response = await fetch("/api/careers", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: data,
      });

      if (!response.ok) {
        const errorData = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        throw new Error(
          errorData.error ||
            "Submission failed. Please verify your inputs and file size.",
        );
      }

      track("career_application_submitted", {
        position: formData.positionInterest || "General",
        hasResume: Boolean(file),
      });
      setLastSubmittedAt(Date.now());
      setSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        positionInterest: "",
        message: "",
      });
      setFile(null);
      setFocused({});
      formElement.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again later.",
      );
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

  return (
    <div id="CareersForm" className="w-full">
      <div className="relative border border-[#d8d8d8] bg-white p-8 sm:p-10">
        <div className="absolute -top-px -left-px w-5 h-5 bg-primary" />
        <div className="absolute -top-px -right-px w-5 h-5 bg-primary" />
        <div className="absolute -bottom-px -left-px w-5 h-5 bg-primary" />
        <div className="absolute -bottom-px -right-px w-5 h-5 bg-primary" />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-primary" />

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-px w-6 bg-primary" />
            <span
              className="text-[10px] font-bold tracking-[0.22em] uppercase text-primary"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Join Our Team
            </span>
          </div>
          <h3
            className="text-xl sm:text-2xl font-black text-[#1a1a1a]"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Submit Your Application
          </h3>
        </div>

        {/* Status messages */}
        {submitted && (
          <div
            role="alert"
            aria-live="polite"
            className="mb-6 p-4 border-l-4 border-primary bg-primary/5 text-[#1a1a1a] text-sm font-medium"
          >
            ✓ Thank you! Your application has been received by our Houston
            recruiting team.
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

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
          encType="multipart/form-data"
        >
          {/* Anti-spam Honeypots (off-screen rather than display:none so headless bots don't skip them) */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden opacity-0 pointer-events-none"
          >
            <label htmlFor="careers-gotcha">Leave this field blank</label>
            <input
              id="careers-gotcha"
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
            />
            <label htmlFor="careers-website">Portfolio or Website URL</label>
            <input
              id="careers-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {fields.map(
              ({ name, label, type, required, maxLength, autoComplete }) => (
                <div key={name} className="relative">
                  <label
                    htmlFor={`careers-${name}`}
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
                    id={`careers-${name}`}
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

            <div className="relative">
              <label
                htmlFor="careers-positionInterest"
                className={`absolute left-4 pointer-events-none transition-all duration-200 font-medium z-10
                ${
                  isActive("positionInterest")
                    ? "-top-2.5 text-[11px] bg-white px-1 text-primary font-bold"
                    : "-top-2.5 text-[11px] bg-white px-1 text-[#595959] font-bold"
                }`}
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Role of Interest
              </label>
              <select
                id="careers-positionInterest"
                name="positionInterest"
                value={formData.positionInterest}
                onFocus={() => handleFocus("positionInterest")}
                onBlur={() => handleBlur("positionInterest")}
                onChange={handleChange}
                className={`w-full appearance-none px-4 pr-10 py-3.5 text-sm bg-[#f9f9f7] border transition-colors duration-200 focus:outline-none focus:bg-white
                ${
                  formData.positionInterest
                    ? "text-[#1a1a1a]"
                    : "text-[#595959]"
                }
                ${
                  isActive("positionInterest")
                    ? "border-primary bg-white"
                    : "border-[#e0e0e0] hover:border-[#c0c0c0]"
                }`}
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              >
                <option value="">Select open role (optional)...</option>
                {POSITION_OPTIONS.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#595959] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Resume upload */}
          <div>
            <p
              id="resume-upload-label"
              className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#595959] mb-2"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Upload Resume (PDF, DOC, DOCX — Max 5 MB)
            </p>
            <label
              htmlFor="careers-resume"
              className={`flex items-center gap-4 px-5 py-4 border cursor-pointer transition-all duration-200
                ${
                  file
                    ? "border-primary bg-primary/5"
                    : "border-[#e0e0e0] bg-[#f9f9f7] hover:border-primary"
                }`}
            >
              <span className="w-8 h-8 flex items-center justify-center bg-primary/10 border border-primary/20 text-primary shrink-0">
                <Upload className="w-4 h-4" />
              </span>
              <span
                className="text-sm text-[#555] truncate"
                style={{ fontFamily: "var(--font-body), sans-serif" }}
              >
                {file ? file.name : "Click to select a file..."}
              </span>
              <input
                id="careers-resume"
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                aria-labelledby="resume-upload-label"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Message */}
          <div className="relative">
            <label
              htmlFor="careers-message"
              className={`absolute left-4 pointer-events-none transition-all duration-200 font-medium z-10
                ${
                  isActive("message")
                    ? "-top-2.5 text-[11px] bg-white px-1 text-primary font-bold"
                    : "top-3.5 text-sm text-[#595959]"
                }`}
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Why would you like to join Geo Petroleum? *
            </label>
            <textarea
              id="careers-message"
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
              {submitting ? "Submitting..." : "Submit Application"}
              <Send className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CareersForm;
