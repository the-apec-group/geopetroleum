"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import { NAV_ITEMS, COMPANY_CONTACT } from "@/components/constants";
import { ChevronDown, Menu, X, Phone } from "lucide-react";

const Header: React.FC = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [desktopSubOpen, setDesktopSubOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const dropdownRef = useRef<HTMLDivElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setOpenSubMenu(null);
    setDesktopSubOpen(null);
  }

  const toggleSubMenu = (label: string) =>
    setOpenSubMenu(openSubMenu === label ? null : label);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDesktopSubOpen(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${
          scrolled
            ? "bg-white border-b border-[#e0e0e0] shadow-[0_2px_20px_rgba(0,0,0,0.07)]"
            : "bg-white/95 backdrop-blur-md border-b border-[#ebebeb]"
        }`}
    >
      {/* ── Top utility bar — collapses on scroll ── */}
      <div
        className={`bg-[#1a1a1a] text-white overflow-hidden transition-all duration-300 ${
          scrolled ? "max-h-0 py-0" : "max-h-10 py-2"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          <span
            className="text-[11px] text-[#b5b5b5] tracking-widest uppercase hidden sm:block"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Trusted Environmental &amp; Petroleum Solutions — Houston, TX
          </span>
          <div className="flex items-center gap-6 ml-auto">
            <a
              href={COMPANY_CONTACT.phoneHref}
              onClick={() => track("phone_click", { location: "header_utility" })}
              className="flex items-center gap-2 text-[11px] font-bold text-primary hover:text-white transition-colors duration-200 tracking-wider"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              <Phone className="w-3 h-3" />
              {COMPANY_CONTACT.phoneDisplay}
            </a>
            <span className="text-[#666] text-xs hidden sm:block">|</span>
            <a
              href={COMPANY_CONTACT.emailHref}
              onClick={() => track("email_click", { location: "header_utility" })}
              className="text-[11px] text-[#b5b5b5] hover:text-white transition-colors duration-200 hidden sm:block"
              style={{ fontFamily: "var(--font-body), sans-serif" }}
            >
              {COMPANY_CONTACT.email}
            </a>
          </div>
        </div>
      </div>

      {/* ── Main nav bar ── */}
      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Green left accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary" />

        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="shrink-0 flex items-center">
            <Image
              src="/logos/components/header/Geo-Petroleum.webp"
              alt="Geo Petroleum"
              width={200}
              height={70}
              priority
              style={{ height: "auto" }}
              className={`w-auto transition-all duration-300 ${
                scrolled ? "max-h-10" : "max-h-13"
              }`}
            />
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);

              return item.subItems ? (
                /* Dropdown item */
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDesktopSubOpen(item.label)}
                  onMouseLeave={() => setDesktopSubOpen(null)}
                  onFocus={() => setDesktopSubOpen(item.label)}
                  onBlur={(e) => {
                    if (
                      !e.currentTarget.contains(e.relatedTarget as Node | null)
                    ) {
                      setDesktopSubOpen(null);
                    }
                  }}
                >
                  <div
                    className={`relative flex items-center px-3 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors duration-200
                      ${
                        active
                          ? "text-primary"
                          : "text-[#1a1a1a] hover:text-primary"
                      }`}
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setDesktopSubOpen(null)}
                      className="px-1.5 py-1"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={desktopSubOpen === item.label}
                      aria-haspopup="true"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDesktopSubOpen(
                          desktopSubOpen === item.label ? null : item.label,
                        );
                      }}
                      className="p-1 ml-0.5 hover:text-primary focus:outline-none cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          desktopSubOpen === item.label
                            ? "rotate-180 text-primary"
                            : ""
                        }`}
                      />
                    </button>
                    {active && (
                      <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-primary" />
                    )}
                  </div>

                  {/* Dropdown panel */}
                  <div
                    role="menu"
                    className={`absolute left-0 top-full pt-2 w-72 z-50 transition-all duration-200 ${
                      desktopSubOpen === item.label
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-1 pointer-events-none"
                    }`}
                  >
                    <div className="relative bg-white border border-[#d8d8d8] shadow-[0_8px_30px_rgba(0,0,0,0.1)]">
                      {/* Top green bar */}
                      <div className="h-[3px] w-full bg-primary" />
                      {/* Corner notches */}
                      <div className="absolute -bottom-px -left-px w-3 h-3 bg-primary" />
                      <div className="absolute -bottom-px -right-px w-3 h-3 bg-primary" />

                      {item.subItems.map((sub, i) => {
                        const subActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            role="menuitem"
                            onClick={() => setDesktopSubOpen(null)}
                            target={
                              sub.href.startsWith("http") ? "_blank" : "_self"
                            }
                            rel={
                              sub.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className={`flex items-center justify-between gap-3 px-5 py-3.5 text-xs font-semibold
                                       border-b border-[#f5f5f5] last:border-b-0
                                       transition-colors duration-150 group/sub
                                       ${
                                         subActive
                                           ? "bg-primary/5 text-primary"
                                           : "text-[#333] hover:bg-[#f9fdf9] hover:text-primary"
                                       }`}
                            style={{
                              fontFamily: "var(--font-montserrat), sans-serif",
                            }}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] font-black text-primary opacity-60 group-hover/sub:opacity-100 transition-opacity">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              {sub.label}
                            </div>
                            <span className="text-[#767676] group-hover/sub:text-primary group-hover/sub:translate-x-0.5 transition-all text-xs">
                              →
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                /* Regular nav item */
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative px-4 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors duration-200
                    ${
                      active
                        ? "text-primary"
                        : "text-[#1a1a1a] hover:text-primary"
                    }`}
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/contact"
              onClick={() => track("cta_quote_click", { location: "header_desktop" })}
              className="inline-flex items-center gap-2.5 px-5 py-2.5
                         bg-primary text-white text-xs font-bold uppercase tracking-widest
                         hover:bg-[#008f45] transition-colors duration-200"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Get a Quote
              <span className="text-sm leading-none">→</span>
            </Link>
          </div>

          {/* Mobile menu button (44x44px minimum touch target) */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden w-11 h-11 flex items-center justify-center border border-[#e0e0e0]
                       text-[#1a1a1a] hover:border-primary hover:text-primary transition-colors duration-200 cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <div
        id="mobile-navigation-drawer"
        className={`lg:hidden bg-white border-t border-[#ebebeb] overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="h-[2px] w-full bg-primary" />

        <nav
          aria-label="Mobile Navigation"
          className="max-w-[1440px] mx-auto px-6 py-4 divide-y divide-[#f5f5f5]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);

            return item.subItems ? (
              <div key={item.label}>
                {/* Parent row */}
                <div className="flex items-center justify-between py-3.5">
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`text-xs font-bold uppercase tracking-widest transition-colors duration-200 ${
                      active ? "text-primary" : "text-[#1a1a1a]"
                    }`}
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSubMenu(item.label)}
                    aria-label={`Toggle ${item.label} submenu`}
                    aria-expanded={openSubMenu === item.label}
                    className="w-11 h-11 flex items-center justify-center text-[#595959] hover:text-primary transition-colors cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openSubMenu === item.label
                          ? "rotate-180 text-primary"
                          : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Sub-items */}
                <div
                  className={`overflow-hidden transition-all duration-250 ${
                    openSubMenu === item.label
                      ? "max-h-64 pb-3 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="border-l-2 border-primary pl-4 space-y-1">
                    {item.subItems.map((sub, i) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setMenuOpen(false)}
                        target={
                          sub.href.startsWith("http") ? "_blank" : "_self"
                        }
                        rel={
                          sub.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className={`flex items-center gap-2.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                          pathname === sub.href
                            ? "text-primary"
                            : "text-[#555] hover:text-primary"
                        }`}
                        style={{
                          fontFamily: "var(--font-montserrat), sans-serif",
                        }}
                      >
                        <span className="text-[10px] font-black text-primary opacity-60">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block py-3.5 text-xs font-bold uppercase tracking-widest transition-colors duration-200 ${
                  active
                    ? "text-primary"
                    : "text-[#1a1a1a] hover:text-primary"
                }`}
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Mobile CTA */}
          <div className="pt-4 pb-2 flex flex-col sm:flex-row gap-3">
            <a
              href={COMPANY_CONTACT.phoneHref}
              onClick={() => track("phone_click", { location: "header_mobile" })}
              className="flex items-center justify-center gap-2 py-3 px-5 border border-primary
                         text-primary text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              <Phone className="w-3.5 h-3.5" />
              {COMPANY_CONTACT.phoneDisplay}
            </a>
            <Link
              href="/contact"
              onClick={() => {
                track("cta_quote_click", { location: "header_mobile" });
                setMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 py-3 px-5
                         bg-primary text-white text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Get a Quote →
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
