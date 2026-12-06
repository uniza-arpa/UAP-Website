"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";

interface DepartmentContact {
  id: string;
  name: string;
  address: string;
  pabx: string;
  fax?: string;
  emails: string[];
  icon: React.ReactNode;
}

const departments: DepartmentContact[] = [
  {
    id: "administration",
    name: "UAP Administration",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh",
    pabx: "+8802-41010626-9 (Ext: 107, 114)",
    fax: "+8802-41010630",
    emails: ["registrar@uap-bd.edu", "uapadmin@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    id: "admission",
    name: "Admission Office",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh (Ground Floor)",
    pabx: "+8802-41010626-9 (Ext: 102, 104)",
    emails: ["admission@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    id: "architecture",
    name: "Department of Architecture",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh",
    pabx: "+8802-41010626-9 (Ext: 801, 802)",
    emails: ["arch@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    id: "business",
    name: "Department of Business Administration",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh",
    pabx: "+8802-41010626-9 (Ext: 401, 402)",
    emails: ["dba@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "civil",
    name: "Department of Civil Engineering",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh",
    pabx: "+8802-41010626-9 (Ext: 301, 302)",
    emails: ["ce@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
      </svg>
    ),
  },
  {
    id: "cse",
    name: "Department of Computer Science & Engineering",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh",
    pabx: "+8802-41010626-9 (Ext: 501, 502)",
    emails: ["cse@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "eee",
    name: "Department of EEE",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh",
    pabx: "+8802-41010626-9 (Ext: 601, 602)",
    emails: ["eee@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: "law",
    name: "Department of Law & Human Rights",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh",
    pabx: "+8802-41010626-9 (Ext: 701, 702)",
    emails: ["lhr@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
  {
    id: "pharmacy",
    name: "Department of Pharmacy",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh",
    pabx: "+8802-41010626-9 (Ext: 201, 202)",
    emails: ["pharm@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: "english",
    name: "Department of English",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh",
    pabx: "+8802-41010626-9 (Ext: 901, 902)",
    emails: ["english@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    id: "bsh",
    name: "Department of Basic Science & Humanities",
    address: "74/A, Green Road, Dhaka - 1205, Bangladesh",
    pabx: "+8802-41010626-9 (Ext: 910, 911)",
    emails: ["bsh@uap-bd.edu"],
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
];

const keyOffices = [
  { name: "Finance & Accounts", email: "accounts@uap-bd.edu", ext: "Ext: 108" },
  { name: "Controller of Examinations", email: "examctrl@uap-bd.edu", ext: "Ext: 113" },
  { name: "Library", email: "library@uap-bd.edu", ext: "Ext: 952" },
  { name: "Medical Center", email: "dr.jahan@uap-bd.edu", ext: "Ext: 250" },
];

export default function ContactPage() {
  const [openId, setOpenId] = useState<string | null>("administration");

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative flex flex-col min-h-screen bg-[#F1F5FA]">
      {/* Subtle, washed-out campus background image extending behind Navbar (matching UAP Profile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[310px] sm:h-[350px] md:h-[390px] z-0 overflow-hidden bg-white"
      >
        <img
          src="/uap-campus-exterior.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.5) 55%, #F1F5FA 100%)",
          }}
        />
      </div>

      <Navbar />

      <main className="flex-1 relative z-10 pb-16">
        {/* 1. HERO HEADING STRIP */}
        <section className="w-full pt-20 sm:pt-28 md:pt-32 pb-12 md:pb-16">
          <div className="site-container flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
                <Link href="/" className="hover:text-[#02428D] transition-colors no-underline">
                  Home
                </Link>
                <span>/</span>
                <span className="text-[#02428D]">Contact Us</span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-3 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
                <span>●</span> Get in Touch
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-[#0A1E3A] font-heading tracking-tight">
                Contact Us
              </h1>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
              Reach out to University of Asia Pacific&apos;s administration, admissions, academic
              departments, or key campus offices directly.
            </p>
          </div>
        </section>

        <ContactForm />

        {/* 2. TWO-COLUMN CONTENT: Left Sidebar (Main Campus + Key Offices) & Right Accordions */}
        <section>
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* LEFT SIDEBAR: Separate containers for UAP Main Campus & Key Offices (contact info only) */}
              <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
                {/* Container 1: UAP Main Campus */}
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BC2087] shrink-0" />
                    <h2 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                      UAP Main Campus
                    </h2>
                  </div>

                  <div className="space-y-3.5 text-xs text-slate-600">
                    <div className="flex items-start gap-3">
                      <svg className="w-4 h-4 text-[#BC2087] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="leading-relaxed text-[#0A1E3A] font-medium">
                        74/A, Green Road, Dhaka - 1205, Bangladesh
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <svg className="w-4 h-4 text-[#BC2087] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <div className="space-y-0.5">
                        <div>
                          <span className="font-semibold text-[#0A1E3A]">PABX:</span>{" "}
                          <a href="tel:+880241010626" className="hover:text-[#02428D] no-underline text-slate-600">
                            +8802-41010626-9 (Ext: 107, 114)
                          </a>
                        </div>
                        <div>
                          <span className="font-semibold text-[#0A1E3A]">Fax:</span> +8802-41010630
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <svg className="w-4 h-4 text-[#BC2087] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <div className="flex flex-wrap gap-x-2 gap-y-1">
                        <a href="mailto:registrar@uap-bd.edu" className="text-[#02428D] hover:text-[#BC2087] font-semibold no-underline">
                          registrar@uap-bd.edu
                        </a>
                        <span className="text-slate-300">|</span>
                        <a href="mailto:uapadmin@uap-bd.edu" className="text-[#02428D] hover:text-[#BC2087] font-semibold no-underline">
                          uapadmin@uap-bd.edu
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Container 2: Key Offices */}
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BC2087] shrink-0" />
                    <h2 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                      Key Offices
                    </h2>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {keyOffices.map((office) => (
                      <div key={office.name} className="py-3 first:pt-0 last:pb-0">
                        <div className="text-xs font-bold text-[#0A1E3A] mb-0.5">
                          {office.name}
                        </div>
                        <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2">
                          <a
                            href={`mailto:${office.email}`}
                            className="text-[#02428D] hover:text-[#BC2087] font-medium no-underline"
                          >
                            {office.email}
                          </a>
                          <span className="text-slate-300">|</span>
                          <span>{office.ext}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>

              {/* RIGHT COLUMN: Modern Department-Wise Accordions */}
              <div className="lg:col-span-8">
                <div className="pb-3 mb-5 border-b border-slate-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-1 h-5 rounded-full bg-[#BC2087]" />
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0A1E3A] font-heading tracking-tight">
                      Departments & Offices
                    </h2>
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    {departments.length} Units
                  </span>
                </div>

                <div className="space-y-3">
                  {departments.map((dept) => {
                    const isOpen = openId === dept.id;
                    return (
                      <div
                        key={dept.id}
                        className={`rounded-2xl bg-white border transition-all duration-200 overflow-hidden ${
                          isOpen
                            ? "border-[#02428D]/40 shadow-md"
                            : "border-slate-200/80 shadow-xs hover:border-slate-300"
                        }`}
                      >
                        {/* Accordion Trigger */}
                        <button
                          type="button"
                          onClick={() => toggleAccordion(dept.id)}
                          aria-expanded={isOpen}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                isOpen
                                  ? "bg-[#02428D] text-white"
                                  : "bg-[#EBF3FC] text-[#02428D] group-hover:bg-[#02428D] group-hover:text-white"
                              }`}
                            >
                              {dept.icon}
                            </div>
                            <span
                              className={`text-sm sm:text-[15px] font-bold font-heading truncate transition-colors ${
                                isOpen ? "text-[#02428D]" : "text-[#0A1E3A] group-hover:text-[#02428D]"
                              }`}
                            >
                              {dept.name}
                            </span>
                          </div>

                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                              isOpen
                                ? "bg-[#FCEEF7] text-[#BC2087] rotate-180"
                                : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                            }`}
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </span>
                        </button>

                        {/* Expanded Contact Details */}
                        {isOpen && (
                          <div className="px-5 pb-5 pt-1">
                            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/70 p-4 sm:p-5 grid sm:grid-cols-3 gap-4 text-xs">
                              <div>
                                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                                  Location
                                </div>
                                <p className="text-[#0A1E3A] font-medium leading-relaxed">
                                  {dept.address}
                                </p>
                              </div>

                              <div>
                                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                                  Phone & Fax
                                </div>
                                <p className="text-[#0A1E3A] font-medium leading-relaxed">
                                  PABX: {dept.pabx}
                                </p>
                                {dept.fax && (
                                  <p className="text-slate-500 mt-0.5">Fax: {dept.fax}</p>
                                )}
                              </div>

                              <div>
                                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                                  Email
                                </div>
                                <div className="space-y-1">
                                  {dept.emails.map((email) => (
                                    <a
                                      key={email}
                                      href={`mailto:${email}`}
                                      className="block font-semibold text-[#02428D] hover:text-[#BC2087] transition-colors no-underline break-all"
                                    >
                                      {email}
                                    </a>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
