"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type NoticeCategory = "Academic" | "Admission" | "Events";
type NoticeTab = "All Notices" | NoticeCategory;
type Semester = "Fall 2026" | "Fall 2025" | "Spring 2025";

interface NoticeRecord {
  id: number;
  title: string;
  department: string;
  day: string;
  month: string;
  year: string;
  semester: Semester;
  category: NoticeCategory;
  fileUrl: string;
  fileSize: string;
  isImportant?: boolean;
  isRecent?: boolean;
}

const ITEMS_PER_PAGE = 10;

const allNotices: NoticeRecord[] = [
  // Current Semester: Fall 2026 (15 notices -> 2 pages at 10 per page)
  {
    id: 1,
    title: "Schedule of Fall 2026 Semester Final Examinations & Central Seat Plan",
    department: "Office of the Controller of Examinations",
    day: "13",
    month: "DEC",
    year: "2026",
    semester: "Fall 2026",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "245 KB",
    isImportant: true,
    isRecent: true,
  },
  {
    id: 2,
    title: "Admission Open for Spring 2027: Undergraduate & Graduate Programs",
    department: "Admission Office & International Relations",
    day: "11",
    month: "DEC",
    year: "2026",
    semester: "Fall 2026",
    category: "Admission",
    fileUrl: "/demo-notice.pdf",
    fileSize: "410 KB",
    isImportant: true,
    isRecent: true,
  },
  {
    id: 3,
    title: "Revised Class Schedule during the Holy Month of Ramadan & Winter Recess",
    department: "Office of the Registrar",
    day: "08",
    month: "DEC",
    year: "2026",
    semester: "Fall 2026",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "180 KB",
    isRecent: true,
  },
  {
    id: 4,
    title: "Payment of Semester Tuition Fees & Tuition Fee Waiver Application Deadline",
    department: "Finance & Accounts Section",
    day: "05",
    month: "DEC",
    year: "2026",
    semester: "Fall 2026",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "320 KB",
    isImportant: true,
  },
  {
    id: 5,
    title: "Call for Papers: 4th International Conference on Advances in Computing (ICACI 2027)",
    department: "Department of Computer Science & Engineering",
    day: "01",
    month: "DEC",
    year: "2026",
    semester: "Fall 2026",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "550 KB",
  },
  {
    id: 6,
    title: "Registration Open for UAP Annual Inter-Department Sports Tournament 2026–27",
    department: "Directorate of Students' Welfare (DSW)",
    day: "28",
    month: "NOV",
    year: "2026",
    semester: "Fall 2026",
    category: "Events",
    fileUrl: "/demo-notice.pdf",
    fileSize: "195 KB",
  },
  {
    id: 7,
    title: "Vice Chancellor's Meritorious Scholarship & Financial Aid Applications Spring 2027",
    department: "Office of Student Affairs & Scholarships",
    day: "24",
    month: "NOV",
    year: "2026",
    semester: "Fall 2026",
    category: "Admission",
    fileUrl: "/demo-notice.pdf",
    fileSize: "210 KB",
  },
  {
    id: 8,
    title: "Grand Finale of YC Bangladesh Presents AdBlitz Season 9 by IMC",
    department: "School of Business & Ingenious Marketing Club",
    day: "20",
    month: "NOV",
    year: "2026",
    semester: "Fall 2026",
    category: "Events",
    fileUrl: "/demo-notice.pdf",
    fileSize: "380 KB",
  },
  {
    id: 9,
    title: "Course Add/Drop & Late Registration Guidelines for Fall 2026",
    department: "Office of the Registrar",
    day: "16",
    month: "NOV",
    year: "2026",
    semester: "Fall 2026",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "165 KB",
  },
  {
    id: 10,
    title: "Mid-Term Examination Admit Card Collection via UCAM Student Portal",
    department: "Office of the Controller of Examinations",
    day: "12",
    month: "NOV",
    year: "2026",
    semester: "Fall 2026",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "140 KB",
  },
  {
    id: 11,
    title: "Admission Test Result & Viva Schedule for Fall 2026 (2nd Intake)",
    department: "Admission Office",
    day: "08",
    month: "NOV",
    year: "2026",
    semester: "Fall 2026",
    category: "Admission",
    fileUrl: "/demo-notice.pdf",
    fileSize: "290 KB",
  },
  {
    id: 12,
    title: "Seminar on AI in Sustainable Civil & Structural Engineering",
    department: "Department of Civil Engineering",
    day: "04",
    month: "NOV",
    year: "2026",
    semester: "Fall 2026",
    category: "Events",
    fileUrl: "/demo-notice.pdf",
    fileSize: "225 KB",
  },
  {
    id: 13,
    title: "Thesis & Capstone Project Proposal Submission Deadline (Fall 2026)",
    department: "School of Engineering",
    day: "30",
    month: "OCT",
    year: "2026",
    semester: "Fall 2026",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "175 KB",
  },
  {
    id: 14,
    title: "Orientation Program for Newly Admitted Fall 2026 Undergraduate Students",
    department: "Directorate of Students' Welfare (DSW)",
    day: "25",
    month: "OCT",
    year: "2026",
    semester: "Fall 2026",
    category: "Events",
    fileUrl: "/demo-notice.pdf",
    fileSize: "310 KB",
  },
  {
    id: 15,
    title: "International Student Admission & Credit Transfer Guidelines (Spring 2027)",
    department: "Admission Office & International Relations",
    day: "20",
    month: "OCT",
    year: "2026",
    semester: "Fall 2026",
    category: "Admission",
    fileUrl: "/demo-notice.pdf",
    fileSize: "260 KB",
  },

  // Archive: Fall 2025
  {
    id: 101,
    title: "Fall 2025 Semester Final Examination Routine & Seat Plan",
    department: "Office of the Controller of Examinations",
    day: "14",
    month: "DEC",
    year: "2025",
    semester: "Fall 2025",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "230 KB",
  },
  {
    id: 102,
    title: "11th Convocation 2025 Registration & Gown Collection Notice",
    department: "Office of the Registrar",
    day: "03",
    month: "DEC",
    year: "2025",
    semester: "Fall 2025",
    category: "Events",
    fileUrl: "/demo-notice.pdf",
    fileSize: "340 KB",
  },
  {
    id: 103,
    title: "Spring 2026 Undergraduate & Graduate Admission Circular",
    department: "Admission Office",
    day: "19",
    month: "NOV",
    year: "2025",
    semester: "Fall 2025",
    category: "Admission",
    fileUrl: "/demo-notice.pdf",
    fileSize: "390 KB",
  },

  // Archive: Spring 2025
  {
    id: 201,
    title: "Spring 2025 Semester Final Examination & Grade Submission Schedule",
    department: "Office of the Controller of Examinations",
    day: "18",
    month: "MAY",
    year: "2025",
    semester: "Spring 2025",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "215 KB",
  },
  {
    id: 202,
    title: "Celebrating Bengali New Year (Pohela Boishakh 1432) at UAP Campus",
    department: "Directorate of Students' Welfare (DSW)",
    day: "10",
    month: "APR",
    year: "2025",
    semester: "Spring 2025",
    category: "Events",
    fileUrl: "/demo-notice.pdf",
    fileSize: "190 KB",
  },
  {
    id: 203,
    title: "Fall 2025 Admission Test & Merit Scholarship Application Notice",
    department: "Admission Office",
    day: "22",
    month: "MAR",
    year: "2025",
    semester: "Spring 2025",
    category: "Admission",
    fileUrl: "/demo-notice.pdf",
    fileSize: "350 KB",
  },
];

const tabs: NoticeTab[] = ["All Notices", "Academic", "Admission", "Events"];
const archiveSemesters: ("All Previous" | "Fall 2025" | "Spring 2025")[] = [
  "All Previous",
  "Fall 2025",
  "Spring 2025",
];

const categoryBadgeStyle: Record<NoticeCategory, string> = {
  Academic: "bg-[#EBF3FC] text-[#02428D] border-blue-100",
  Admission: "bg-[#FCEEF7] text-[#BC2087] border-pink-100",
  Events: "bg-slate-100 text-[#0A1E3A] border-slate-200",
};

function SemesterDropdown({
  value,
  options,
  onChange,
}: {
  value: "All Previous" | "Fall 2025" | "Spring 2025";
  options: ("All Previous" | "Fall 2025" | "Spring 2025")[];
  onChange: (val: "All Previous" | "Fall 2025" | "Spring 2025") => void;
}) {
  const [open, setOpen] = useState(false);
  const [semQuery, setSemQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const filteredSemesters = options.filter((opt) =>
    opt.toLowerCase().includes(semQuery.trim().toLowerCase())
  );

  return (
    <div ref={ref} className="relative w-full sm:w-52 shrink-0">
      <button
        type="button"
        aria-label="Filter by semester"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full px-4 py-2 text-xs sm:text-sm rounded-full bg-[#F8FAFC] border flex items-center justify-between gap-2.5 transition-all cursor-pointer ${
          open ? "border-[#02428D] bg-white" : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <span className="truncate font-semibold text-[#0A1E3A]">
          {value === "All Previous" ? "All Semesters" : value}
        </span>
        <svg
          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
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
        <div className="absolute left-0 right-0 top-full mt-1.5 z-40 rounded-2xl bg-white shadow-[0_16px_40px_rgba(10,30,58,0.14)] border border-slate-100 p-2">
          <input
            type="text"
            value={semQuery}
            onChange={(e) => setSemQuery(e.target.value)}
            placeholder="Search semester..."
            aria-label="Search semester"
            className="w-full px-3 py-1.5 mb-1.5 text-xs rounded-xl bg-[#F8FAFC] border border-slate-200 text-[#0A1E3A] placeholder:text-slate-400 focus:outline-none focus:border-[#02428D]"
          />
          <div className="max-h-48 overflow-y-auto space-y-0.5">
            {filteredSemesters.length > 0 ? (
              filteredSemesters.map((opt) => {
                const isSelected = value === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                      setSemQuery("");
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#EBF3FC] text-[#02428D]"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#02428D]"
                    }`}
                  >
                    {opt === "All Previous" ? "All Semesters" : opt}
                  </button>
                );
              })
            ) : (
              <div className="px-3 py-2 text-xs text-slate-400">No semester found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function NoticesPage() {
  const [isArchiveMode, setIsArchiveMode] = useState(false);
  const [archiveSemester, setArchiveSemester] = useState<
    "All Previous" | "Fall 2025" | "Spring 2025"
  >("All Previous");
  const [semesterSort, setSemesterSort] = useState<"newest" | "oldest">("newest");
  const [activeTab, setActiveTab] = useState<NoticeTab>("All Notices");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const semesterScopedNotices = useMemo(() => {
    if (!isArchiveMode) {
      return allNotices.filter((n) => n.semester === "Fall 2026");
    }
    const previous = allNotices.filter((n) => n.semester !== "Fall 2026");
    const filteredBySem =
      archiveSemester === "All Previous"
        ? previous
        : previous.filter((n) => n.semester === archiveSemester);

    return [...filteredBySem].sort((a, b) => {
      const order = { "Fall 2025": 2, "Spring 2025": 1, "Fall 2026": 3 };
      return semesterSort === "newest"
        ? order[b.semester] - order[a.semester]
        : order[a.semester] - order[b.semester];
    });
  }, [isArchiveMode, archiveSemester, semesterSort]);

  const filteredNotices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return semesterScopedNotices.filter((notice) => {
      const matchesTab = activeTab === "All Notices" || notice.category === activeTab;
      const matchesQuery =
        !query ||
        notice.title.toLowerCase().includes(query) ||
        notice.department.toLowerCase().includes(query);
      return matchesTab && matchesQuery;
    });
  }, [semesterScopedNotices, activeTab, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredNotices.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedNotices = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredNotices.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredNotices, safePage]);

  const getTabCount = (tab: NoticeTab) =>
    tab === "All Notices"
      ? semesterScopedNotices.length
      : semesterScopedNotices.filter((n) => n.category === tab).length;

  const handleToggleArchive = () => {
    setIsArchiveMode((prev) => !prev);
    setActiveTab("All Notices");
    setSearchQuery("");
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F1F5FA]">
      <Navbar />

      <main className="flex-1 py-10 md:py-16">
        <div className="site-container">
          {/* Breadcrumb, Header & Archive Toggle Button */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
                <Link href="/" className="hover:text-[#02428D] transition-colors no-underline">
                  Home
                </Link>
                <span>/</span>
                <span className="text-[#02428D]">
                  {isArchiveMode ? "Notice Archive" : "Notice Board"}
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-2.5 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
                <span>●</span> {isArchiveMode ? "Previous Semesters" : "Fall 2026 Semester"}
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-[#0A1E3A] font-heading tracking-tight mb-2">
                {isArchiveMode ? "Notice Archive" : "UAP Notice Board"}
              </h1>
              <p className="text-sm md:text-base text-slate-600 max-w-2xl leading-relaxed">
                {isArchiveMode
                  ? "Browse official circulars and notices from previous academic semesters."
                  : "Official circulars, examination schedules, admission announcements, and campus event notices for the current semester."}
              </p>
            </div>

            <button
              type="button"
              onClick={handleToggleArchive}
              className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition-all shrink-0 self-start sm:self-end cursor-pointer border ${
                isArchiveMode
                  ? "bg-[#0A1E3A] text-white border-[#0A1E3A] hover:brightness-110"
                  : "bg-white text-[#02428D] border-slate-200 hover:border-[#BC2087] hover:text-[#BC2087] shadow-xs"
              }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                />
              </svg>
              <span>{isArchiveMode ? "← Current Semester" : "Notice Archive"}</span>
            </button>
          </div>

          {/* Horizontal Controls Bar: Tabs on the Left, Semester Dropdown (Archive) + Search Bar on the Right */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-xs mb-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            {/* Left: Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 xl:pb-0 scrollbar-none">
              {tabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setCurrentPage(1);
                    }}
                    className={`inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#0A1E3A] text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    <span>{tab}</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        isActive ? "bg-white/20 text-white" : "bg-white text-slate-600"
                      }`}
                    >
                      {getTabCount(tab)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Semester Dropdown (in Archive Mode) + Search Input */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              {isArchiveMode && (
                <SemesterDropdown
                  value={archiveSemester}
                  options={archiveSemesters}
                  onChange={(sem) => {
                    setArchiveSemester(sem);
                    setCurrentPage(1);
                  }}
                />
              )}

              <div className="relative w-full sm:w-72 shrink-0">
              <svg
                className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search notices by title or office..."
                aria-label="Search notices by title or office"
                className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm rounded-full bg-[#F8FAFC] border border-slate-200 text-[#0A1E3A] placeholder:text-slate-400 focus:outline-none focus:border-[#02428D] focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
              </div>
            </div>
          </div>

          {/* Structured Notice Ledger List (10 per page) */}
          {paginatedNotices.length > 0 ? (
            <>
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden divide-y divide-slate-100">
                {paginatedNotices.map((notice) => (
                  <div
                    key={notice.id}
                    className={`px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-[#F8FAFC] ${
                      notice.isImportant ? "border-l-4 border-l-[#BC2087] bg-[#FCEEF7]/15" : ""
                    }`}
                  >
                    <div className="flex items-start gap-4 min-w-0 flex-1">
                      {/* Date Stamp */}
                      <div
                        className={`w-13 h-13 rounded-2xl flex flex-col items-center justify-center shrink-0 border ${
                          notice.isImportant
                            ? "bg-[#FCEEF7] border-pink-100 text-[#BC2087]"
                            : "bg-[#EBF3FC] border-blue-100 text-[#02428D]"
                        }`}
                      >
                        <span className="text-base font-extrabold leading-none font-heading">
                          {notice.day}
                        </span>
                        <span className="text-[10px] font-bold tracking-wider uppercase mt-0.5">
                          {notice.month}
                        </span>
                      </div>

                      {/* Notice Details */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                              categoryBadgeStyle[notice.category]
                            }`}
                          >
                            {notice.category}
                          </span>
                          {isArchiveMode && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                              {notice.semester}
                            </span>
                          )}
                          {notice.isImportant && (
                            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#BC2087] text-white">
                              Important
                            </span>
                          )}
                          {notice.isRecent && !notice.isImportant && (
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                              New
                            </span>
                          )}
                        </div>

                        <h2 className="text-sm sm:text-base font-bold text-[#0A1E3A] leading-snug mb-1 font-heading">
                          {notice.title}
                        </h2>
                        <p className="text-xs text-slate-500">{notice.department}</p>
                      </div>
                    </div>

                    {/* PDF Action */}
                    <div className="flex items-center sm:flex-col sm:items-end justify-between gap-1.5 shrink-0 pl-17 sm:pl-0">
                      <a
                        href={notice.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#02428D] hover:text-[#BC2087] px-3.5 py-2 rounded-full bg-[#F8FAFC] hover:bg-white border border-slate-200 hover:border-[#BC2087]/40 transition-all no-underline"
                      >
                        <svg className="w-3.5 h-3.5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>PDF File</span>
                      </a>
                      <span className="text-[11px] font-medium text-slate-400">
                        {notice.fileSize} · {notice.day} {notice.month} {notice.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Bar */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-500">
                  Showing {(safePage - 1) * ITEMS_PER_PAGE + 1}–
                  {Math.min(safePage * ITEMS_PER_PAGE, filteredNotices.length)} of{" "}
                  {filteredNotices.length} notices
                </span>

                {totalPages > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safePage === 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="px-3.5 py-2 rounded-full text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:border-[#02428D] hover:text-[#02428D] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
                    >
                      ← Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={`w-9 h-9 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          safePage === page
                            ? "bg-[#0A1E3A] text-white shadow-xs"
                            : "bg-white border border-slate-200 text-slate-600 hover:border-[#02428D] hover:text-[#02428D]"
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      type="button"
                      disabled={safePage === totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className="px-3.5 py-2 rounded-full text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:border-[#02428D] hover:text-[#02428D] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-10 text-center">
              <h3 className="text-base font-bold text-[#0A1E3A] mb-1 font-heading">
                No matching notices found
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-4">
                Try a different keyword or switch back to all notices.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("All Notices");
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="text-xs font-bold text-white px-5 py-2 rounded-full transition-all cursor-pointer hover:brightness-110"
                style={{ background: "#02428D" }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
