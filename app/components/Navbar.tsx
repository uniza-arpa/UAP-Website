"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const PRIMARY_BLUE = "#02428D";
const ACCENT_MAGENTA = "#BC2087";

interface NavChild {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

const navItems: NavItem[] = [
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "UAP Profile", href: "/about" },
      { label: "Authorities", href: "/authorities" },
    ],
  },
  {
    label: "Academics",
    href: "/programs",
    children: [
      { label: "Academic Programs", href: "/programs" },
      { label: "Schools & Departments", href: "/schools" },
      { label: "Academic Calendar", href: "/#news" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    children: [
      { label: "Admissions & How to Apply", href: "/admissions" },
      { label: "Admission Requirements", href: "/admissions#requirements" },
      { label: "Tuition Fees & Deadlines", href: "/admissions#fees" },
      { label: "Scholarships & Financial Aid", href: "/scholarships" },
      { label: "Admission Notices", href: "/admissions#notices" },
    ],
  },
  {
    label: "Research",
    href: "/research",
    children: [
      { label: "Research & Innovation", href: "/research" },
      { label: "News & Events", href: "/news" },
    ],
  },
  {
    label: "Campus Life",
    href: "/student-life",
    children: [
      { label: "Student Life", href: "/student-life" },
      { label: "News & Events", href: "/news" },
    ],
  },
  { label: "Notice Board", href: "/notices" },
];

const notices = [
  "🎓 Admissions Open for Spring 2026 Semester · Online Applications Now Accepted",
  "🏛️ 30th Annual General Meeting of UAP Foundation successfully held at Permanent Campus",
  "🏆 UAP CSE Team Clinches Championship at National Inter-University Hackathon 2026",
  "📋 Notice: Mid-Term Examination Routine & Admit Card Collection via Student Portal",
  "🌐 International Symposium on AI in Sustainable Engineering scheduled for next month",
  "৳50+ Crore Merit Scholarships and Financial Waivers for Eligible Candidates",
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHiddenOnBottomSection, setIsHiddenOnBottomSection] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 86);
      const bottomTarget =
        document.getElementById("admissions") || document.querySelector("footer");
      if (bottomTarget) {
        const rect = bottomTarget.getBoundingClientRect();
        setIsHiddenOnBottomSection(rect.top <= 120);
      } else {
        setIsHiddenOnBottomSection(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="w-full relative z-50">
      {/* 1. TOP UTILITY BAR (Mail, Phone, Address | Student Portal, Faculty Portal) */}
      <div className="w-full bg-white/80 border-b border-slate-200/80 backdrop-blur-sm text-xs">
        <div className="site-container py-2 flex flex-wrap items-center justify-between gap-y-2">
          {/* Left: Contact Info */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-slate-600 font-medium">
            <a
              href="mailto:info@uap-bd.edu"
              className="flex items-center gap-1.5 hover:text-[#02428D] transition-colors"
            >
              <svg className="w-3.5 h-3.5 text-[#02428D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>info@uap-bd.edu</span>
            </a>
            <a
              href="tel:+88029660670"
              className="flex items-center gap-1.5 hover:text-[#02428D] transition-colors"
            >
              <svg className="w-3.5 h-3.5 text-[#02428D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+880-2-9660670, 9660730</span>
            </a>
            <span className="hidden lg:flex items-center gap-1.5 text-slate-500">
              <svg className="w-3.5 h-3.5 text-[#BC2087]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>74/A, Green Road, Dhaka-1215</span>
            </span>
          </div>

          {/* Right: Portals & Quick Nav */}
          <div className="flex items-center gap-4 text-slate-600 font-semibold">
            <a
              href="https://ucam.uap-bd.edu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#02428D] transition-colors flex items-center gap-1"
            >
              <span>Student Portal</span>
              <span className="text-[10px] text-slate-400">↗</span>
            </a>
            <span className="text-slate-300">|</span>
            <a
              href="https://ucam.uap-bd.edu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#02428D] transition-colors flex items-center gap-1"
            >
              <span>Faculty Portal</span>
              <span className="text-[10px] text-slate-400">↗</span>
            </a>
            <span className="text-slate-300">|</span>
            <a
              href="https://library.uap-bd.edu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#02428D] transition-colors hidden sm:inline"
            >
              Library
            </a>
          </div>
        </div>
      </div>

      {/* 2. HORIZONTAL SCROLLING ANNOUNCEMENT TICKER */}
      <div className="w-full bg-[#0A1E3A] text-white overflow-hidden border-b border-slate-700/60 py-2">
        <div className="site-container flex items-center">
          {/* Badge */}
          <div className="shrink-0 flex items-center gap-2 pr-4 z-10 bg-[#0A1E3A]">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white shadow-sm"
              style={{ background: ACCENT_MAGENTA }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Latest Updates
            </span>
            <div className="h-4 w-px bg-slate-700 mx-1 hidden sm:block" />
          </div>

          {/* Scrolling Ticker Track */}
          <div className="flex-1 overflow-hidden relative">
            <div className="animate-ticker text-xs md:text-sm font-medium tracking-wide flex items-center gap-12 text-slate-200">
              {notices.map((notice, idx) => (
                <div key={idx} className="flex items-center gap-3 shrink-0 hover:text-white transition-colors cursor-pointer">
                  <span>{notice}</span>
                  <span className="text-slate-500 font-bold">·</span>
                </div>
              ))}
              {/* Duplicate track for seamless infinite marquee loop */}
              {notices.map((notice, idx) => (
                <div key={`dup-${idx}`} className="flex items-center gap-3 shrink-0 hover:text-white transition-colors cursor-pointer">
                  <span>{notice}</span>
                  <span className="text-slate-500 font-bold">·</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. FLOATING CAPSULE NAVIGATION BAR 
          "scrolling down fixes the rounded header with a little space above. and it will have a background blur (not a sharp edge)"
      */}
      {isScrolled && <div className="h-[68px]" aria-hidden="true" />}
      <div
        className={
          isScrolled
            ? `fixed top-0 inset-x-0 z-50 pt-4 pb-6 transition-all duration-300 ${
                isHiddenOnBottomSection
                  ? "opacity-0 -translate-y-6 pointer-events-none"
                  : "opacity-100 translate-y-0"
              }`
            : "relative z-50 pt-2 pb-1 transition-all duration-300"
        }
      >
        {isScrolled && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 backdrop-blur-md bg-[#F1F5FA]/75"
            style={{
              maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
            }}
          />
        )}
        <div className="site-container relative z-10">
          <nav className="w-full rounded-full bg-white/95 backdrop-blur-md shadow-[0_12px_32px_rgba(10,30,58,0.12)] border border-slate-200/90 px-4 md:px-6 py-2 flex items-center justify-between transition-all">
            {/* LOGO: Crest + Bold Typography */}
            <Link href="/" className="flex items-center gap-2.5 group no-underline shrink-0">
              <div className="relative w-10 h-10 md:w-11 md:h-11 shrink-0 flex items-center justify-center p-0.5">
                <img
                  src="/uap-logo-transparent.png"
                  alt="UAP Crest Logo"
                  className="w-full h-full object-contain transition-transform group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[12px] md:text-[14px] font-black tracking-tight leading-none text-[#0A1E3A] font-heading">
                  UNIVERSITY OF
                </span>
                <span className="text-[12px] md:text-[14px] font-black tracking-tight leading-none text-[#0A1E3A] font-heading mt-0.5">
                  ASIA PACIFIC
                </span>
              </div>
            </Link>

            {/* DESKTOP MENU ITEMS */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="px-3 py-2 rounded-full text-[13px] xl:text-[14px] font-semibold text-[#0A1E3A] hover:text-[#02428D] hover:bg-slate-100/70 transition-all flex items-center gap-1 no-underline"
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <svg
                        className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                          openDropdown === item.label ? "rotate-180 text-[#02428D]" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

                  {/* Dropdown Menu with seamless hover bridge */}
                  {item.children && openDropdown === item.label && (
                    <div className="absolute top-full left-0 pt-1.5 z-50">
                      <div className="w-64 rounded-2xl bg-white shadow-[0_16px_40px_rgba(10,30,58,0.15)] border border-slate-100 p-2 animate-fade-in">
                        <div className="py-1">
                          {item.children.map((subItem) => (
                            <Link
                              key={subItem.label}
                              href={subItem.href}
                              className="block px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#02428D] hover:bg-slate-50 transition-colors no-underline"
                              onClick={() => setOpenDropdown(null)}
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* RIGHT ACTION: Pill CTA Button */}
            <div className="flex items-center gap-3">
              <a
                href="mailto:info@uap-bd.edu"
                className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-white px-5 md:px-6 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 no-underline"
                style={{
                  background: `linear-gradient(135deg, ${PRIMARY_BLUE} 0%, #0056b3 100%)`,
                }}
              >
                <span>Contact</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </nav>

          {/* MOBILE DRAWER MENU */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-2 rounded-3xl bg-white shadow-xl border border-slate-200 p-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-slate-100 last:border-0 pb-1">
                  <Link
                    href={item.href}
                    className="block px-3 py-2 text-sm font-bold text-[#0A1E3A] rounded-xl hover:bg-slate-50 no-underline"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pl-4 pb-2 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-3 py-1.5 text-xs text-slate-600 rounded-lg hover:bg-slate-50 no-underline font-medium"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-2">
                <a
                  href="mailto:info@uap-bd.edu"
                  className="block text-center text-sm font-bold text-white py-3 rounded-full no-underline shadow-md"
                  style={{ background: ACCENT_MAGENTA }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Us →
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
