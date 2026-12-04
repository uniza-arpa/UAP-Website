"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type NoticeCategory = "Academic" | "Admission" | "Events";
type NoticeTab = "All Notices" | NoticeCategory;

interface NoticeRecord {
  id: number;
  title: string;
  department: string;
  day: string;
  month: string;
  year: string;
  category: NoticeCategory;
  fileUrl: string;
  fileSize: string;
  isImportant?: boolean;
  isRecent?: boolean;
}

const allNotices: NoticeRecord[] = [
  {
    id: 1,
    title: "Schedule of Fall 2026 Semester Final Examinations & Central Seat Plan",
    department: "Office of the Controller of Examinations",
    day: "13",
    month: "DEC",
    year: "2026",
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
    category: "Events",
    fileUrl: "/demo-notice.pdf",
    fileSize: "380 KB",
  },
];

const tabs: NoticeTab[] = ["All Notices", "Academic", "Admission", "Events"];

const categoryBadgeStyle: Record<NoticeCategory, string> = {
  Academic: "bg-[#EBF3FC] text-[#02428D] border-blue-100",
  Admission: "bg-[#FCEEF7] text-[#BC2087] border-pink-100",
  Events: "bg-slate-100 text-[#0A1E3A] border-slate-200",
};

export default function NoticesPage() {
  const [activeTab, setActiveTab] = useState<NoticeTab>("All Notices");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNotices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allNotices.filter((notice) => {
      const matchesTab = activeTab === "All Notices" || notice.category === activeTab;
      const matchesQuery =
        !query ||
        notice.title.toLowerCase().includes(query) ||
        notice.department.toLowerCase().includes(query);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, searchQuery]);

  const getTabCount = (tab: NoticeTab) =>
    tab === "All Notices"
      ? allNotices.length
      : allNotices.filter((n) => n.category === tab).length;

  return (
    <div className="flex flex-col min-h-screen bg-[#F1F5FA]">
      <Navbar />

      <main className="flex-1 py-10 md:py-16">
        <div className="site-container">
          {/* Breadcrumb & Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
              <Link href="/" className="hover:text-[#02428D] transition-colors no-underline">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#02428D]">Notice Board</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-2.5 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
              <span>●</span> Official Announcements
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-[#0A1E3A] font-heading tracking-tight mb-2">
              UAP Notice Board
            </h1>
            <p className="text-sm md:text-base text-slate-600 max-w-2xl leading-relaxed">
              Official circulars, examination schedules, admission announcements, and campus event
              notices from University of Asia Pacific.
            </p>
          </div>

          {/* Prominent Search Bar & Category Tabs */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-xs mb-6 space-y-4">
            {/* Search Input */}
            <div className="relative">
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
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notices by title or issuing office..."
                aria-label="Search notices by title or issuing office"
                className="w-full pl-11 pr-10 py-3 text-sm rounded-2xl bg-[#F8FAFC] border border-slate-200 text-[#0A1E3A] placeholder:text-slate-400 focus:outline-none focus:border-[#02428D] focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Category Tabs */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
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

              <span className="text-xs font-medium text-slate-500">
                Showing {filteredNotices.length} {filteredNotices.length === 1 ? "notice" : "notices"}
              </span>
            </div>
          </div>

          {/* Structured Notice Ledger List */}
          {filteredNotices.length > 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden divide-y divide-slate-100">
              {filteredNotices.map((notice) => (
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
