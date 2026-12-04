"use client";

import { useState } from "react";
import Link from "next/link";

type ResourceTab = "All" | "Exams" | "Fees" | "Forms" | "Useful Links";
type ResourceKind = "internal" | "download" | "external";

interface ResourceItem {
  id: string;
  title: string;
  desc: string;
  category: Exclude<ResourceTab, "All">;
  kind: ResourceKind;
  href: string;
  actionLabel: string;
  accent: "blue" | "magenta";
  icon: React.ReactNode;
}

const tabs: ResourceTab[] = ["All", "Exams", "Fees", "Forms", "Useful Links"];

const resources: ResourceItem[] = [
  // Exams
  {
    id: "coe-services",
    title: "Controller of Examinations – Timing & Services",
    desc: "Official office hours and service guidelines for transcripts, certificates, and verification.",
    category: "Exams",
    kind: "internal",
    href: "/#news",
    actionLabel: "View Details",
    accent: "blue",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "academic-calendar",
    title: "Academic Calendar",
    desc: "Key academic dates, semester terms, official holidays and exam timetables.",
    category: "Exams",
    kind: "download",
    href: "/demo-notice.pdf",
    actionLabel: "Download",
    accent: "magenta",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },

  // Fees
  {
    id: "tuition-fees-payment",
    title: "Tuition, Service Fees & Payment Options",
    desc: "Fee structure for tuition and academic services, plus approved banking and online payment options.",
    category: "Fees",
    kind: "download",
    href: "/demo-notice.pdf",
    actionLabel: "Download PDF",
    accent: "blue",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "bank-deposit-slip",
    title: "Bank Deposit Slip",
    desc: "Downloadable bank deposit slip for semester tuition and service fee payments.",
    category: "Fees",
    kind: "download",
    href: "/demo-notice.pdf",
    actionLabel: "Download",
    accent: "magenta",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
  },

  // Forms
  {
    id: "download-forms",
    title: "Download Forms",
    desc: "Official academic, clearance, and administrative application forms.",
    category: "Forms",
    kind: "download",
    href: "/demo-notice.pdf",
    actionLabel: "Download",
    accent: "blue",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: "wes-form-fillup-guidelines",
    title: "WES Form Fillup Guidelines",
    desc: "Step-by-step instructions for World Education Services (WES) form submission.",
    category: "Forms",
    kind: "download",
    href: "/demo-notice.pdf",
    actionLabel: "Download PDF",
    accent: "magenta",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: "student-handbook",
    title: "Student Handbook",
    desc: "Campus code of conduct, academic guidelines and student life regulations.",
    category: "Forms",
    kind: "download",
    href: "/demo-notice.pdf",
    actionLabel: "Download",
    accent: "blue",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },

  // Useful Links
  {
    id: "student-portal",
    title: "Student & Faculty Portal (UCAM)",
    desc: "Unified portal for course registration, exam results, transcripts, and academic records.",
    category: "Useful Links",
    kind: "external",
    href: "https://ucam.uap-bd.edu",
    actionLabel: "Access",
    accent: "blue",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    id: "e-apostille",
    title: "E-Apostille System",
    desc: "Online document authentication and apostille verification portal.",
    category: "Useful Links",
    kind: "external",
    href: "https://apostille.mygov.bd",
    actionLabel: "Access",
    accent: "magenta",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export default function ResourcesSection() {
  const [activeTab, setActiveTab] = useState<ResourceTab>("All");

  const filteredResources =
    activeTab === "All"
      ? resources
      : resources.filter((item) => item.category === activeTab);

  const renderActionIcon = (kind: ResourceKind) => {
    if (kind === "download") {
      return (
        <svg
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.2}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
      );
    }
    if (kind === "external") {
      return (
        <svg
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      );
    }
    return (
      <svg
        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.2}
          d="M14 5l7 7m0 0l-7 7m7-7H3"
        />
      </svg>
    );
  };

  return (
    <section id="resources" className="py-16 md:py-24 bg-white">
      <div className="site-container">
        {/* Header */}
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-2.5 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
            <span>●</span> Quick Access
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0A1E3A] tracking-tight leading-tight mb-2.5 font-heading">
            Useful Guidelines & Resources
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            Essential tools, portals, and student resources curated for easy access.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-slate-100 scrollbar-none">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`text-xs font-semibold px-4 py-2 rounded-full transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[#0A1E3A] text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Resource Cards Grid (Previous Vertical Card Design) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredResources.map((item) => {
            const isBlue = item.accent === "blue";
            const isExternal = item.kind === "external";
            const isDownload = item.kind === "download";

            const cardContent = (
              <>
                <div>
                  <div className="mb-4">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${
                        isBlue
                          ? "bg-[#EBF3FC] text-[#02428D] border-blue-100"
                          : "bg-[#FCEEF7] text-[#BC2087] border-pink-100"
                      }`}
                    >
                      {item.icon}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#0A1E3A] leading-snug mb-1.5 group-hover:text-[#02428D] transition-colors font-heading">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-4 mt-5 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#02428D] group-hover:text-[#BC2087] transition-colors">
                  <span>{item.actionLabel}</span>
                  {renderActionIcon(item.kind)}
                </div>
              </>
            );

            const cardClasses =
              "group rounded-3xl p-6 bg-[#F8FAFC] hover:bg-white border border-slate-200/80 hover:border-slate-300 flex flex-col justify-between no-underline shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1";

            if (isExternal || isDownload) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClasses}
                >
                  {cardContent}
                </a>
              );
            }

            return (
              <Link key={item.id} href={item.href} className={cardClasses}>
                {cardContent}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
