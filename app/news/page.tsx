"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ITEMS_PER_PAGE = 15; // 5 rows × 3 columns on desktop

const allNews = [
  {
    id: 1,
    date: "11 November 2026",
    image: "/uap-news-shastho-shokhi.jpg",
    title: "UAP PROJECT 'SHASTHO SHOKHI' SECURES PLACE AMONG TOP 20 AT BANGLADESH AI BUSINESS SUMMIT 2026",
    category: "AI & Innovation",
  },
  {
    id: 2,
    date: "10 November 2026",
    image: "/uap-news-basketball.jpg",
    title: "UAP FORMS CENTRAL BASKETBALL TEAM FOLLOWING A THREE-DAY SELECTION CAMP",
    category: "Sports & Athletics",
  },
  {
    id: 3,
    date: "10 November 2026",
    image: "/uap-news-adblitz.jpg",
    title: "UAP HOSTED GRAND FINALE OF YC BANGLADESH PRESENTS ADBLITZ SEASON 9, ORGANIZED BY INGENIOUS MARKETING CLUB (IMC)",
    category: "Club & Campus Life",
  },
  {
    id: 4,
    date: "04 November 2026",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80",
    title: "DEPARTMENT OF CIVIL ENGINEERING RECEIVES 6-YEAR BAETE WASHINGTON ACCORD RE-ACCREDITATION",
    category: "Accreditation",
  },
  {
    id: 5,
    date: "28 October 2026",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=700&q=80",
    title: "UAP PHARMACY RESEARCHERS PUBLISH GROUNDBREAKING STUDY IN INTERNATIONAL JOURNAL OF PHARMACEUTICS",
    category: "Research",
  },
  {
    id: 6,
    date: "22 October 2026",
    image: "/uap-hero-convocation-2025.jpg",
    title: "11TH CONVOCATION 2025 CELEBRATES GRADUATING SCHOLARS AND ACADEMIC EXCELLENCE AT UAP",
    category: "Convocation",
  },
  {
    id: 7,
    date: "18 October 2026",
    image: "/uap-hero-icpc-scholarship.jpg",
    title: "ICPC-JAMILUR REZA CHOUDHURY SCHOLARSHIP AWARD CEREMONY HONORS TOP PROGRAMMERS",
    category: "Scholarships",
  },
  {
    id: 8,
    date: "12 October 2026",
    image: "/uap-hero-international-conference.jpg",
    title: "UAP, DU, AND OTH AMBERG-WEIDEN JOINTLY HOST INTERNATIONAL CONFERENCE ON BUSINESS AND TECHNOLOGY",
    category: "Global Conference",
  },
  {
    id: 9,
    date: "05 October 2026",
    image: "/uap-hero-bengali-new-year.jpg",
    title: "CELEBRATING BENGALI NEW YEAR AT UAP WITH CULTURAL PERFORMANCES AND CAMPUS FESTIVITIES",
    category: "Campus Culture",
  },
  {
    id: 10,
    date: "29 September 2026",
    image: "/uap-campus-atrium.jpg",
    title: "UAP HOSTS NATIONAL INTER-UNIVERSITY ARCHITECTURE DESIGN EXHIBITION AT PERMANENT CAMPUS",
    category: "Architecture",
  },
  {
    id: 11,
    date: "21 September 2026",
    image: "/uap-convocation.jpg",
    title: "UAP ALUMNI NETWORK LAUNCHES GLOBAL MENTORSHIP PROGRAM FOR GRADUATING STUDENTS",
    category: "Alumni",
  },
  {
    id: 12,
    date: "15 September 2026",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&q=80",
    title: "DEPARTMENT OF CSE ORGANIZES 24-HOUR NATIONAL HACKATHON ON SMART CITIES AND FINTECH",
    category: "Tech & Innovation",
  },
  {
    id: 13,
    date: "08 September 2026",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=700&q=80",
    title: "UAP ACHIEVES #681–700 POSITION IN QS ASIA UNIVERSITY RANKINGS 2025",
    category: "Rankings",
  },
  {
    id: 14,
    date: "02 September 2026",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=700&q=80",
    title: "16 UAP STUDENTS SELECTED AS INTERNATIONAL DELEGATES AT HOSPITALITY EXPO",
    category: "Student Success",
  },
  {
    id: 15,
    date: "25 August 2026",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=80",
    title: "UAP SCHOOL OF BUSINESS TEAM SECURES RUNNER-UP AT NATIONAL BUSINESS PLAN COMPETITION",
    category: "Business",
  },
  {
    id: 16,
    date: "18 August 2026",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=700&q=80",
    title: "DIRECTORATE OF STUDENTS' WELFARE (DSW) HOSTS TEDxUNIVERSITYOFASIAPACIFIC",
    category: "DSW Event",
  },
  {
    id: 17,
    date: "10 August 2026",
    image: "https://images.unsplash.com/photo-1519766304817-4f37bda74a29?w=700&q=80",
    title: "UAP INTER-DEPARTMENT FOOTBALL TOURNAMENT CONCLUDES WITH THRILLING FINALE",
    category: "Sports & Athletics",
  },
  {
    id: 18,
    date: "03 August 2026",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=700&q=80",
    title: "UAP AWARDS MERIT SCHOLARSHIPS AND TUITION WAIVERS TO TOP PERFORMING SCHOLARS",
    category: "Scholarships",
  },
];

export default function NewsPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(allNews.length / ITEMS_PER_PAGE));
  const paginatedNews = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return allNews.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage]);

  return (
    <div className="flex flex-col min-h-screen bg-[#F1F5FA]">
      <Navbar />
      <main className="flex-1 py-12 md:py-20">
        <div className="site-container">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
              <Link href="/" className="hover:text-[#02428D] transition-colors no-underline">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#02428D]">News & Events</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-3 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
              <span>●</span> Updates & Announcements
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-[#0A1E3A] font-heading tracking-tight mb-4">
              News & Events
            </h1>
            <p className="text-slate-600 max-w-3xl text-sm md:text-base leading-relaxed">
              Stay updated with campus milestones, research breakthroughs, competitions, and
              student events at University of Asia Pacific.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedNews.map((news) => (
              <div
                key={news.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-[210px] w-full overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                    <span>{news.date}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <h2 className="font-bold text-xs sm:text-[13px] leading-relaxed text-[#0A1E3A] uppercase tracking-wide group-hover:text-[#02428D] transition-colors mb-4">
                    {news.title}
                  </h2>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-500">{news.category}</span>
                    <span className="text-xs font-extrabold tracking-wider text-[#BC2087] uppercase">
                      READ MORE →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-medium text-slate-500">
              Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
              {Math.min(currentPage * ITEMS_PER_PAGE, allNews.length)} of {allNews.length} stories
            </span>

            {totalPages > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentPage === 1}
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
                      currentPage === page
                        ? "bg-[#0A1E3A] text-white shadow-xs"
                        : "bg-white border border-slate-200 text-slate-600 hover:border-[#02428D] hover:text-[#02428D]"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3.5 py-2 rounded-full text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:border-[#02428D] hover:text-[#02428D] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
