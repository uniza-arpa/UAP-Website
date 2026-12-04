"use client";

import Link from "next/link";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

const footerColumns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Quick Links",
    links: [
      { label: "About UAP", href: "/about" },
      { label: "Explore UAP", href: "/#explore" },
      { label: "Accreditations", href: "/#accreditations" },
      { label: "Guidelines & Resources", href: "/#resources" },
      { label: "News & Events", href: "/news" },
    ],
  },
  {
    heading: "Academics",
    links: [
      { label: "Academic Programs", href: "/programs" },
      { label: "Schools & Departments", href: "/schools" },
      { label: "Research & Innovation", href: "/research" },
      { label: "Academic Calendar", href: "/demo-notice.pdf", external: true },
    ],
  },
  {
    heading: "Admissions & Aid",
    links: [
      { label: "Admissions & How to Apply", href: "/admissions" },
      { label: "Admission Requirements", href: "/admissions#requirements" },
      { label: "Tuition & Fees", href: "/admissions#fees" },
      { label: "Scholarships & Financial Aid", href: "/scholarships" },
    ],
  },
  {
    heading: "Campus & Portals",
    links: [
      { label: "Student Life", href: "/student-life" },
      { label: "Notice Board", href: "/notices" },
      { label: "Student & Faculty Portal", href: "https://ucam.uap-bd.edu", external: true },
      { label: "UAP Central Library", href: "https://library.uap-bd.edu", external: true },
    ],
  },
];

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#07162C] text-white">
      <div className="site-container py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8 lg:gap-10">
          {/* Brand Column with official logo & contact details */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-4 no-underline group">
              <div className="relative w-12 h-12 shrink-0 flex items-center justify-center bg-white rounded-xl p-1 shadow-sm">
                <img
                  src="/uap-logo-transparent.png"
                  alt="University of Asia Pacific Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-white font-bold text-base leading-tight font-heading group-hover:text-blue-200 transition-colors">
                  University of Asia Pacific
                </div>
                <div className="text-xs mt-0.5 text-slate-400">
                  Knowledge Committed to Excellence · Est. 1996
                </div>
              </div>
            </Link>

            <p className="text-xs md:text-sm leading-relaxed mb-5 text-slate-400 max-w-sm">
              Committed to excellence in education, research and community service since 1996.
              Shaping tomorrow&apos;s ethical leaders and innovative problem-solvers today.
            </p>

            {/* Contact Info */}
            <div className="space-y-2.5 text-xs md:text-sm mb-6 text-slate-300">
              <div className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-[#BC2087] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>74/A, Green Road, Dhaka-1215, Bangladesh</span>
              </div>
              <a
                href="tel:+88029660670"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors no-underline"
              >
                <svg className="w-4 h-4 text-[#BC2087] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+880-2-9660670, 9660730</span>
              </a>
              <a
                href="mailto:info@uap-bd.edu"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors no-underline"
              >
                <svg className="w-4 h-4 text-[#BC2087] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@uap-bd.edu</span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white/8 text-slate-300 border border-white/12 hover:bg-[#BC2087] hover:text-white hover:border-[#BC2087] transition-all no-underline"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-white font-bold text-sm mb-3.5 pb-2 border-b border-white/10 font-heading">
                {col.heading}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-slate-400 hover:text-white transition-colors block no-underline"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-xs text-slate-400 hover:text-white transition-colors block no-underline"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10">
        <div className="site-container py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>© {new Date().getFullYear()} University of Asia Pacific. All rights reserved.</div>
          <div className="flex gap-5">
            <Link href="/" className="text-slate-400 hover:text-white transition-colors no-underline">
              Home
            </Link>
            <Link href="/admissions" className="text-slate-400 hover:text-white transition-colors no-underline">
              Admissions
            </Link>
            <a href="mailto:info@uap-bd.edu" className="text-slate-400 hover:text-white transition-colors no-underline">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
