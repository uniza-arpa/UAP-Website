"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type SectionKey =
  | "default"
  | "bot"
  | "syndicate"
  | "academic-council"
  | "finance"
  | "selection"
  | "disciplinary"
  | "complain"
  | "grievance"
  | "administration";

interface NavGroup {
  groupTitle: string;
  items: { key: Exclude<SectionKey, "default">; label: string }[];
}

const navGroups: NavGroup[] = [
  {
    groupTitle: "Governing Body",
    items: [{ key: "bot", label: "Board of Trustees" }],
  },
  {
    groupTitle: "University Committees",
    items: [
      { key: "syndicate", label: "Member of Syndicate" },
      { key: "academic-council", label: "Member of Academic Council" },
      { key: "finance", label: "Finance Committee" },
      { key: "selection", label: "Selection Board" },
      { key: "disciplinary", label: "Disciplinary Committee" },
      { key: "complain", label: "Complain Committee" },
      { key: "grievance", label: "Grievance Redressal Committee" },
    ],
  },
  {
    groupTitle: "Administration",
    items: [{ key: "administration", label: "Administration Directory" }],
  },
];

interface BotMember {
  name: string;
  botRole: string;
  professionalRole: string;
  photo?: string;
}

const botMembers: BotMember[] = [
  {
    name: "Architect Mahbuba Haque",
    botRole: "Chairperson, Board of Trustees",
    professionalRole: "Principal Architect & Managing Director · Dhaka, Bangladesh",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Mr. Qayum Reza Chowdhury",
    botRole: "Senior Vice Chairperson",
    professionalRole: "Chairman, Dhaka Bank PLC · Bangladesh",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Mr. Alhaj Abdul Malek Mollah",
    botRole: "Vice Chairperson",
    professionalRole: "Managing Director, Mollah Group · Bangladesh",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Mr. Monzoor Ahmed Chowdhury",
    botRole: "Treasurer",
    professionalRole: "Director, Apex Enterprises Ltd. · Bangladesh",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Mr. K. M. Akhtaruzzaman",
    botRole: "Member, Board of Trustees",
    professionalRole: "Chairman, Akhtar Group · Bangladesh",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Ms. Tasneem Chowdhury",
    botRole: "Member, Board of Trustees",
    professionalRole: "Educationist & Philanthropist · United Kingdom",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=320&q=80",
  },
];

interface CommitteeMember {
  name: string;
  committeeRole: string;
  affiliation: string;
}

const committeesData: Record<
  Exclude<SectionKey, "default" | "bot" | "administration">,
  { title: string; subtitle: string; members: CommitteeMember[] }
> = {
  syndicate: {
    title: "Member of Syndicate",
    subtitle: "Principal executive statutory body of University of Asia Pacific.",
    members: [
      {
        name: "Prof. Dr. Md. Sultan Mahmud",
        committeeRole: "Chairperson (Ex-Officio)",
        affiliation: "Acting Vice Chancellor, University of Asia Pacific",
      },
      {
        name: "Architect Mahbuba Haque",
        committeeRole: "Member (BOT Nominee)",
        affiliation: "Chairperson, Board of Trustees, UAP",
      },
      {
        name: "Mr. Qayum Reza Chowdhury",
        committeeRole: "Member (BOT Nominee)",
        affiliation: "Chairman, Dhaka Bank PLC",
      },
      {
        name: "Dr. Md. Shahriar Hossain",
        committeeRole: "Member (Govt. Nominee)",
        affiliation: "Joint Secretary, Ministry of Education, Bangladesh",
      },
      {
        name: "Prof. Dr. Shamsul Alam",
        committeeRole: "Member (UGC Nominee)",
        affiliation: "University Grants Commission of Bangladesh",
      },
      {
        name: "Prof. Dr. Abu Sayeed M. Ahmed",
        committeeRole: "Member (Dean Representative)",
        affiliation: "Dean, School of Environmental Science & Design, UAP",
      },
      {
        name: "Brig. Gen. (Retd.) A. K. M. Nazrul Islam",
        committeeRole: "Member Secretary",
        affiliation: "Registrar, University of Asia Pacific",
      },
    ],
  },
  "academic-council": {
    title: "Member of Academic Council",
    subtitle: "Governs academic standards, curricula, and research integrity.",
    members: [
      {
        name: "Prof. Dr. Md. Sultan Mahmud",
        committeeRole: "Chairperson (Ex-Officio)",
        affiliation: "Acting Vice Chancellor, University of Asia Pacific",
      },
      {
        name: "Prof. Dr. Abu Sayeed M. Ahmed",
        committeeRole: "Member",
        affiliation: "Dean, School of Environmental Science & Design, UAP",
      },
      {
        name: "Prof. Dr. G. R. Ahmed Jamal",
        committeeRole: "Member",
        affiliation: "Dean, School of Engineering, UAP",
      },
      {
        name: "Departmental Heads (CSE, CE, EEE, Arch, Pharm, DBA, Law, Eng)",
        committeeRole: "Members (Ex-Officio)",
        affiliation: "University of Asia Pacific",
      },
      {
        name: "Brig. Gen. (Retd.) A. K. M. Nazrul Islam",
        committeeRole: "Member Secretary",
        affiliation: "Registrar, University of Asia Pacific",
      },
    ],
  },
  finance: {
    title: "Finance Committee",
    subtitle: "Oversees institutional budgeting, tuition policy, and financial governance.",
    members: [
      {
        name: "Mr. Monzoor Ahmed Chowdhury",
        committeeRole: "Chairperson",
        affiliation: "Treasurer, Board of Trustees, UAP",
      },
      {
        name: "Mr. Qayum Reza Chowdhury",
        committeeRole: "Member",
        affiliation: "Senior Vice Chairperson, Board of Trustees, UAP",
      },
      {
        name: "Prof. Dr. Md. Sultan Mahmud",
        committeeRole: "Member",
        affiliation: "Acting Vice Chancellor, University of Asia Pacific",
      },
      {
        name: "Mr. Tariqul Islam",
        committeeRole: "Member Secretary",
        affiliation: "Director, Finance & Accounts Section, UAP",
      },
    ],
  },
  selection: {
    title: "Selection Board",
    subtitle: "Evaluates and recommends faculty and senior academic appointments.",
    members: [
      {
        name: "Prof. Dr. Md. Sultan Mahmud",
        committeeRole: "Chairperson",
        affiliation: "Acting Vice Chancellor, University of Asia Pacific",
      },
      {
        name: "Prof. Dr. G. R. Ahmed Jamal",
        committeeRole: "Member",
        affiliation: "Dean, School of Engineering, UAP",
      },
      {
        name: "External Subject Experts",
        committeeRole: "Members (Nominated)",
        affiliation: "Leading Public Universities of Bangladesh",
      },
      {
        name: "Brig. Gen. (Retd.) A. K. M. Nazrul Islam",
        committeeRole: "Member Secretary",
        affiliation: "Registrar, University of Asia Pacific",
      },
    ],
  },
  disciplinary: {
    title: "Disciplinary Committee",
    subtitle: "Upholds campus code of conduct and student disciplinary standards.",
    members: [
      {
        name: "Prof. Dr. Md. Sultan Mahmud",
        committeeRole: "Chairperson",
        affiliation: "Acting Vice Chancellor, University of Asia Pacific",
      },
      {
        name: "Dr. A. S. M. Mohsin",
        committeeRole: "Member",
        affiliation: "Director, Directorate of Students' Welfare (DSW), UAP",
      },
      {
        name: "Dr. Md. Rashedul Islam",
        committeeRole: "Member",
        affiliation: "Proctor, University of Asia Pacific",
      },
      {
        name: "Brig. Gen. (Retd.) A. K. M. Nazrul Islam",
        committeeRole: "Member Secretary",
        affiliation: "Registrar, University of Asia Pacific",
      },
    ],
  },
  complain: {
    title: "Complain Committee",
    subtitle: "Dedicated committee ensuring a safe, respectful, and inclusive campus.",
    members: [
      {
        name: "Prof. Dr. Nasreen Sultana",
        committeeRole: "Chairperson",
        affiliation: "Department of Pharmacy, University of Asia Pacific",
      },
      {
        name: "Ms. Farhana Rahman",
        committeeRole: "Member",
        affiliation: "Department of Law & Human Rights, UAP",
      },
      {
        name: "Adv. Shamima Begum",
        committeeRole: "External Member",
        affiliation: "Bangladesh Supreme Court Bar Association",
      },
    ],
  },
  grievance: {
    title: "Grievance Redressal Committee",
    subtitle: "Addresses academic and administrative grievances transparently.",
    members: [
      {
        name: "Prof. Dr. Abu Sayeed M. Ahmed",
        committeeRole: "Chairperson",
        affiliation: "Dean, School of Environmental Science & Design, UAP",
      },
      {
        name: "Mr. Md. Aminul Haque",
        committeeRole: "Member",
        affiliation: "Controller of Examinations, University of Asia Pacific",
      },
      {
        name: "Brig. Gen. (Retd.) A. K. M. Nazrul Islam",
        committeeRole: "Member Secretary",
        affiliation: "Registrar, University of Asia Pacific",
      },
    ],
  },
};

type AdminSection =
  | "Top Management"
  | "Office of the Vice Chancellor"
  | "Deans of Schools"
  | "Office of the Deans"
  | "Office of the Registrar";

interface AdminStaff {
  name: string;
  designation: string;
  section: AdminSection;
  pabx?: string;
  email: string;
  photo?: string;
}

const adminStaff: AdminStaff[] = [
  {
    name: "Prof. Dr. Md. Sultan Mahmud",
    designation: "Acting Vice Chancellor",
    section: "Top Management",
    pabx: "/101",
    email: "vc@uap-bd.edu",
    photo: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Mr. Monzoor Ahmed Chowdhury",
    designation: "Treasurer",
    section: "Top Management",
    pabx: "/103",
    email: "treasurer@uap-bd.edu",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Faisal Mohammad Masud",
    designation: "PS to VC",
    section: "Office of the Vice Chancellor",
    pabx: "/105",
    email: "pstovc@uap-bd.edu",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Anika Abida",
    designation: "Administrative Officer",
    section: "Office of the Vice Chancellor",
    pabx: "/110",
    email: "anikaabida@uap-bd.edu",
    // Intentionally kept without photo
  },
  {
    name: "Professor Dr. Abu Sayeed M. Ahmed",
    designation: "Dean, School of Environmental Science & Design",
    section: "Deans of Schools",
    pabx: "/807",
    email: "sayeed@uap-bd.edu",
    photo: "https://images.unsplash.com/photo-1537511446984-935f663eb1f4?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Prof. Dr. G. R. Ahmed Jamal",
    designation: "Dean, School of Engineering",
    section: "Deans of Schools",
    pabx: "/501",
    email: "deaneng@uap-bd.edu",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Ms. Nusrat Jahan",
    designation: "Coordination Officer, School of Engineering",
    section: "Office of the Deans",
    pabx: "/505",
    email: "uapadmin@uap-bd.edu",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Brig. Gen. (Retd.) A. K. M. Nazrul Islam",
    designation: "Registrar",
    section: "Office of the Registrar",
    pabx: "/120",
    email: "registrar@uap-bd.edu",
    photo: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=320&q=80",
  },
  {
    name: "Mr. Mahmudul Hasan",
    designation: "Deputy Registrar (Academic)",
    section: "Office of the Registrar",
    pabx: "/124",
    email: "uapadmin@uap-bd.edu",
    // Intentionally kept without photo
  },
];

const adminSectionsList: AdminSection[] = [
  "Top Management",
  "Office of the Vice Chancellor",
  "Deans of Schools",
  "Office of the Deans",
  "Office of the Registrar",
];

function PersonAvatar({
  photo,
  name,
  size = "md",
}: {
  photo?: string;
  name: string;
  size?: "md" | "lg";
}) {
  const sizeClass = size === "lg" ? "w-24 h-24 sm:w-28 sm:h-28" : "w-16 h-16 sm:w-18 sm:h-18";

  if (photo) {
    return (
      <div
        className={`${sizeClass} rounded-2xl overflow-hidden bg-slate-100 ring-1 ring-slate-200/90 shadow-xs shrink-0`}
      >
        <img src={photo} alt={name} className="w-full h-full object-cover object-top" />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-2xl bg-slate-100 ring-1 ring-slate-200/80 text-slate-400 flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
      </svg>
    </div>
  );
}

function CustomSelect({
  value,
  options,
  placeholder,
  onChange,
  ariaLabel,
}: {
  value: string;
  options: string[];
  placeholder: string;
  onChange: (val: string) => void;
  ariaLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const displayLabel = value === "All" ? placeholder : value;

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full px-4 py-2.5 text-xs sm:text-sm rounded-full bg-[#F8FAFC] border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
          open ? "border-[#02428D] bg-white" : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <span className={`truncate ${value === "All" ? "text-slate-600" : "text-[#0A1E3A] font-semibold"}`}>
          {displayLabel}
        </span>
        <svg
          className={`w-4 h-4 text-slate-400 shrink-0 mr-0.5 transition-transform duration-200 ${
            open ? "rotate-180 text-[#02428D]" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-40 rounded-2xl bg-white shadow-[0_16px_40px_rgba(10,30,58,0.14)] border border-slate-100 p-1.5 max-h-64 overflow-y-auto">
          {options.map((opt) => {
            const isSelected = value === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#EBF3FC] text-[#02428D]"
                    : "text-slate-700 hover:bg-slate-50 hover:text-[#02428D]"
                }`}
              >
                {opt === "All" ? placeholder : opt}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function AuthoritiesPage() {
  const [activeSection, setActiveSection] = useState<SectionKey>("default");

  // Administration-only filter state
  const [searchName, setSearchName] = useState("");
  const [designationFilter, setDesignationFilter] = useState("All");
  const [officeFilter, setOfficeFilter] = useState<"All" | AdminSection>("All");

  const uniqueDesignations = useMemo(
    () => ["All", ...Array.from(new Set(adminStaff.map((s) => s.designation)))],
    []
  );

  const filteredAdminStaff = useMemo(() => {
    const query = searchName.trim().toLowerCase();
    return adminStaff.filter((person) => {
      const matchesName =
        !query ||
        person.name.toLowerCase().includes(query) ||
        person.designation.toLowerCase().includes(query);
      const matchesDesignation =
        designationFilter === "All" || person.designation === designationFilter;
      const matchesOffice = officeFilter === "All" || person.section === officeFilter;
      return matchesName && matchesDesignation && matchesOffice;
    });
  }, [searchName, designationFilter, officeFilter]);

  const groupedAdminStaff = useMemo(() => {
    return adminSectionsList
      .map((sec) => ({
        section: sec,
        members: filteredAdminStaff.filter((m) => m.section === sec),
      }))
      .filter((g) => g.members.length > 0);
  }, [filteredAdminStaff]);

  const handleSelectSection = (key: Exclude<SectionKey, "default">) => {
    setActiveSection((prev) => (prev === key ? "default" : key));
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F1F5FA]">
      <Navbar />

      <main className="flex-1 py-10 md:py-14">
        <div className="site-container">
          {/* Breadcrumb & Header */}
          <div className="mb-9">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
              <Link href="/" className="hover:text-[#02428D] transition-colors no-underline">
                Home
              </Link>
              <span>/</span>
              <Link href="/about" className="hover:text-[#02428D] transition-colors no-underline">
                About Us
              </Link>
              <span>/</span>
              <span className="text-[#02428D]">Authorities</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-2.5 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
              <span>●</span> Leadership & Governance
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-[#0A1E3A] font-heading tracking-tight mb-2">
              University Authorities
            </h1>
            <p className="text-sm md:text-base text-slate-600 max-w-2xl">
              Distinguished leaders, statutory committees, and administrative officers guiding the
              University of Asia Pacific toward excellence.
            </p>
          </div>

          {/* Mobile Horizontal Section Switcher */}
          <div className="lg:hidden mb-6 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveSection("default")}
              className={`text-xs font-semibold px-3.5 py-2 rounded-full shrink-0 transition-all cursor-pointer ${
                activeSection === "default"
                  ? "bg-[#0A1E3A] text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              Top Leadership
            </button>
            {navGroups.flatMap((g) => g.items).map((item) => {
              const isActive = activeSection === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelectSection(item.key)}
                  className={`text-xs font-semibold px-3.5 py-2 rounded-full shrink-0 transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#BC2087] text-white shadow-xs"
                      : "bg-white text-slate-600 border border-slate-200"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Two-Column Layout: Minimal Sticky Sidebar + Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Minimal, Premium Sticky Navigation + Quick Contact */}
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 space-y-5">
              {/* Unified Minimal Navigation Card */}
              <nav
                aria-label="Authorities navigation"
                className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-3.5 divide-y divide-slate-100"
              >
                {navGroups.map((group, groupIdx) => (
                  <div
                    key={group.groupTitle}
                    className={groupIdx === 0 ? "pb-3" : "pt-3.5 pb-3 last:pb-1"}
                  >
                    <div className="px-3 mb-1.5 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#BC2087] shrink-0" />
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                        {group.groupTitle}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      {group.items.map((item) => {
                        const isActive = activeSection === item.key;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => handleSelectSection(item.key)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex items-center justify-between gap-2 cursor-pointer ${
                              isActive
                                ? "bg-[#EBF3FC] text-[#02428D] font-bold"
                                : "text-slate-600 font-semibold hover:bg-slate-50 hover:text-[#0A1E3A]"
                            }`}
                          >
                            <span className="truncate">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>

              {/* Minimal Quick Contact Card (Static Info, NOT a filter) */}
              <div className="bg-[#0A1E3A] text-white rounded-3xl p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-3.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#BC2087]" />
                  <h2 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-300">
                    Quick Contact
                  </h2>
                </div>
                <div className="space-y-2.5 text-xs text-slate-200">
                  <a
                    href="tel:+880241010626"
                    className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors no-underline"
                  >
                    <svg className="w-3.5 h-3.5 text-pink-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>+8802-41010626-9</span>
                  </a>
                  <a
                    href="mailto:uapadmin@uap-bd.edu"
                    className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors no-underline"
                  >
                    <svg className="w-3.5 h-3.5 text-pink-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>uapadmin@uap-bd.edu</span>
                  </a>
                  <div className="flex items-center gap-2.5 text-slate-300">
                    <svg className="w-3.5 h-3.5 text-pink-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Dhaka, Bangladesh</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT COLUMN: Main Content Area */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              {activeSection !== "default" && (
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveSection("default")}
                    className="text-xs font-bold text-[#02428D] hover:text-[#BC2087] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>← Back to Top Leadership</span>
                  </button>
                </div>
              )}

              {/* 1. DEFAULT VIEW: Chancellor, Chairperson & Acting Vice Chancellor (Horizontal Editorial Cards) */}
              {activeSection === "default" && (
                <div className="space-y-5">
                  {/* Chancellor Featured Split Card */}
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center gap-6">
                    <PersonAvatar
                      photo="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=320&q=80"
                      name="Mirza Fakhrul Islam Alamgir"
                      size="lg"
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A1E3A] font-heading tracking-tight">
                        Mirza Fakhrul Islam Alamgir
                      </h2>
                      <p className="text-xs sm:text-sm font-bold text-[#BC2087] mt-1">
                        Chancellor, University of Asia Pacific
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                        Hon&apos;ble President of the People&apos;s Republic of Bangladesh
                      </p>
                    </div>
                  </div>

                  {/* Chairperson & Acting Vice Chancellor */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex items-start gap-4">
                      <PersonAvatar
                        photo="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=320&q=80"
                        name="Architect Mahbuba Haque"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base sm:text-lg font-extrabold text-[#0A1E3A] font-heading leading-snug">
                          Architect Mahbuba Haque
                        </h3>
                        <p className="text-xs font-bold text-[#02428D] mt-1">
                          Chairperson, Board of Trustees
                        </p>
                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                          University of Asia Pacific · Dhaka, Bangladesh
                        </p>
                      </div>
                    </div>

                    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex items-start gap-4">
                      <PersonAvatar
                        photo="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=320&q=80"
                        name="Prof. Dr. Md. Sultan Mahmud"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base sm:text-lg font-extrabold text-[#0A1E3A] font-heading leading-snug">
                          Prof. Dr. Md. Sultan Mahmud
                        </h3>
                        <p className="text-xs font-bold text-[#02428D] mt-1">
                          Acting Vice Chancellor
                        </p>
                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                          University of Asia Pacific · Dhaka, Bangladesh
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. GOVERNING BODY: Board of Trustees Profile Cards */}
              {activeSection === "bot" && (
                <div>
                  <div className="pb-3 mb-5 border-b border-slate-200/80 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-1 h-5 rounded-full bg-[#BC2087]" />
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A1E3A] font-heading tracking-tight">
                        Board of Trustees
                      </h2>
                    </div>
                    <span className="text-xs font-bold text-slate-500">
                      {botMembers.length} Members
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {botMembers.map((member) => (
                      <div
                        key={member.name}
                        className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex items-start gap-4"
                      >
                        <PersonAvatar photo={member.photo} name={member.name} />
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base font-extrabold text-[#0A1E3A] font-heading leading-snug">
                            {member.name}
                          </h3>
                          <p className="text-xs font-bold text-[#BC2087] mt-0.5">
                            {member.botRole}
                          </p>
                          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                            {member.professionalRole}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. UNIVERSITY COMMITTEES: Clean Readable Lists */}
              {activeSection !== "default" &&
                activeSection !== "bot" &&
                activeSection !== "administration" && (
                  <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="p-6 sm:p-7 border-b border-slate-100 flex items-start gap-3">
                      <span className="w-1 h-6 rounded-full bg-[#BC2087] mt-1 shrink-0" />
                      <div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A1E3A] font-heading tracking-tight">
                          {committeesData[activeSection].title}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1">
                          {committeesData[activeSection].subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {committeesData[activeSection].members.map((member, index) => (
                        <div
                          key={`${member.name}-${index}`}
                          className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F8FAFC] transition-colors"
                        >
                          <div className="flex items-start gap-3.5">
                            <span className="w-7 h-7 rounded-full bg-[#EBF3FC] text-[#02428D] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <h3 className="text-sm font-bold text-[#0A1E3A] font-heading">
                                {member.name}
                              </h3>
                              <p className="text-xs text-slate-500 mt-0.5">{member.affiliation}</p>
                            </div>
                          </div>
                          <span className="self-start sm:self-center text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-[#0A1E3A] shrink-0 ml-10 sm:ml-0">
                            {member.committeeRole}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* 4. ADMINISTRATION: Filter Bar + Minimal Section Headings + Horizontal Profile Cards */}
              {activeSection === "administration" && (
                <div className="space-y-7">
                  {/* Administration-Only Filter Bar */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={searchName}
                        onChange={(e) => setSearchName(e.target.value)}
                        placeholder="Search by name..."
                        aria-label="Search administration staff by name"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-full bg-[#F8FAFC] border border-slate-200 text-[#0A1E3A] placeholder:text-slate-400 focus:outline-none focus:border-[#02428D] focus:bg-white transition-all"
                      />
                      <CustomSelect
                        value={designationFilter}
                        options={uniqueDesignations}
                        placeholder="All Designations"
                        onChange={setDesignationFilter}
                        ariaLabel="Filter by designation"
                      />
                      <CustomSelect
                        value={officeFilter}
                        options={["All", ...adminSectionsList]}
                        placeholder="All Offices & Sections"
                        onChange={(val) => setOfficeFilter(val as "All" | AdminSection)}
                        ariaLabel="Filter by section or office"
                      />
                    </div>
                    {(searchName || designationFilter !== "All" || officeFilter !== "All") && (
                      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-medium">
                          Showing {filteredAdminStaff.length}{" "}
                          {filteredAdminStaff.length === 1 ? "person" : "people"}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchName("");
                            setDesignationFilter("All");
                            setOfficeFilter("All");
                          }}
                          className="font-bold text-[#BC2087] hover:text-[#02428D] transition-colors cursor-pointer"
                        >
                          Clear Filters
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Filtered Sections or Empty State */}
                  {groupedAdminStaff.length > 0 ? (
                    groupedAdminStaff.map((group) => (
                      <div key={group.section}>
                        {/* Minimal Editorial Section Heading (No heavy gradient bar) */}
                        <div className="pb-2.5 mb-4 border-b border-slate-200/80 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className="w-1 h-5 rounded-full bg-[#BC2087]" />
                            <h2 className="text-base sm:text-lg font-extrabold text-[#0A1E3A] font-heading tracking-tight">
                              {group.section}
                            </h2>
                          </div>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-slate-500 border border-slate-200/80">
                            {group.members.length}
                          </span>
                        </div>

                        {/* Horizontal Profile Cards: Photo -> Bold Name -> Designation -> Contact Info */}
                        <div className="grid sm:grid-cols-2 gap-4">
                          {group.members.map((person) => (
                            <div
                              key={`${person.section}-${person.name}`}
                              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex items-start gap-4"
                            >
                              <PersonAvatar photo={person.photo} name={person.name} />
                              <div className="min-w-0 flex-1">
                                <h3 className="text-base font-extrabold text-[#0A1E3A] font-heading leading-snug">
                                  {person.name}
                                </h3>
                                <p className="text-xs font-bold text-[#02428D] mt-0.5 leading-snug">
                                  {person.designation}
                                </p>
                                <div className="mt-2.5 pt-2.5 border-t border-slate-100 space-y-1 text-xs text-slate-500">
                                  {person.pabx && (
                                    <div>
                                      <span className="font-semibold text-slate-700">PABX:</span>{" "}
                                      {person.pabx}
                                    </div>
                                  )}
                                  <a
                                    href={`mailto:${person.email}`}
                                    className="block text-slate-600 hover:text-[#BC2087] transition-colors no-underline truncate"
                                  >
                                    {person.email}
                                  </a>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-white rounded-3xl border border-slate-200/80 p-10 text-center">
                      <h3 className="text-base font-bold text-[#0A1E3A] mb-1 font-heading">
                        No matching administration staff found
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mb-4">
                        Try adjusting your name search, designation, or office filter.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchName("");
                          setDesignationFilter("All");
                          setOfficeFilter("All");
                        }}
                        className="text-xs font-bold text-white px-5 py-2 rounded-full transition-all cursor-pointer hover:brightness-110"
                        style={{ background: "#02428D" }}
                      >
                        Reset Filters
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
