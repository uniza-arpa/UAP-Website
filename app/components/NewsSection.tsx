"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

interface NoticeItem {
  id: number;
  title: string;
  department: string;
  date: string;
  category: "Academic" | "Admission" | "Events";
  fileUrl: string;
  fileSize: string;
}

interface NewsItem {
  id: number;
  date: string;
  image: string;
  title: string;
  link: string;
  category: string;
}

const noticesData: NoticeItem[] = [
  {
    id: 1,
    title: "Schedule of Fall 2026 Semester Final Examinations & Central Seat Plan",
    department: "Office of the Controller of Examinations",
    date: "13 Dec",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "245 KB",
  },
  {
    id: 2,
    title: "Admission Open for Spring 2027: Undergraduate & Graduate Programs",
    department: "Admission Office & International Relations",
    date: "11 Dec",
    category: "Admission",
    fileUrl: "/demo-notice.pdf",
    fileSize: "410 KB",
  },
  {
    id: 3,
    title: "Revised Class Schedule during the Holy Month of Ramadan & Winter Recess",
    department: "Office of the Registrar",
    date: "08 Dec",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "180 KB",
  },
  {
    id: 4,
    title: "Payment of Semester Tuition Fees & Tuition Fee Waiver Application Deadline",
    department: "Finance & Accounts Section",
    date: "05 Dec",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "320 KB",
  },
  {
    id: 5,
    title: "Call for Papers: 4th International Conference on Advances in Computing (ICACI 2027)",
    department: "Department of Computer Science & Engineering",
    date: "01 Dec",
    category: "Academic",
    fileUrl: "/demo-notice.pdf",
    fileSize: "550 KB",
  },
  {
    id: 6,
    title: "Registration Open for UAP Annual Inter-Department Sports Tournament 2026–27",
    department: "Directorate of Students' Welfare (DSW)",
    date: "28 Nov",
    category: "Events",
    fileUrl: "/demo-notice.pdf",
    fileSize: "195 KB",
  },
  {
    id: 7,
    title: "Vice Chancellor's Meritorious Scholarship & Financial Aid Applications Spring 2027",
    department: "Office of Student Affairs & Scholarships",
    date: "24 Nov",
    category: "Admission",
    fileUrl: "/demo-notice.pdf",
    fileSize: "210 KB",
  },
  {
    id: 8,
    title: "Grand Finale of YC Bangladesh Presents AdBlitz Season 9 by IMC",
    department: "School of Business & Ingenious Marketing Club",
    date: "20 Nov",
    category: "Events",
    fileUrl: "/demo-notice.pdf",
    fileSize: "380 KB",
  },
];

const newsData: NewsItem[] = [
  {
    id: 1,
    date: "11 November 2026",
    image: "/uap-news-shastho-shokhi.jpg",
    title: "UAP PROJECT 'SHASTHO SHOKHI' SECURES PLACE AMONG TOP 20 AT BANGLADESH AI BUSINESS SUMMIT 2026",
    link: "#",
    category: "AI & Innovation",
  },
  {
    id: 2,
    date: "10 November 2026",
    image: "/uap-news-basketball.jpg",
    title: "UAP FORMS CENTRAL BASKETBALL TEAM FOLLOWING A THREE-DAY SELECTION CAMP",
    link: "#",
    category: "Sports & Athletics",
  },
  {
    id: 3,
    date: "10 November 2026",
    image: "/uap-news-adblitz.jpg",
    title: "UAP HOSTED GRAND FINALE OF YC BANGLADESH PRESENTS ADBLITZ SEASON 9, ORGANIZED BY INGENIOUS MARKETING CLUB (IMC)",
    link: "#",
    category: "Club & Campus Life",
  },
  {
    id: 4,
    date: "04 November 2026",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80",
    title: "DEPARTMENT OF CIVIL ENGINEERING RECEIVES 6-YEAR BAETE WASHINGTON ACCORD RE-ACCREDITATION",
    link: "#",
    category: "Accreditation",
  },
  {
    id: 5,
    date: "28 October 2026",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=700&q=80",
    title: "UAP PHARMACY RESEARCHERS PUBLISH GROUNDBREAKING STUDY IN INTERNATIONAL JOURNAL OF PHARMACEUTICS",
    link: "#",
    category: "Research",
  },
];

export default function NewsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All notices");
  const newsSliderRef = useRef<HTMLDivElement>(null);
  const newsSectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sliderTrackRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartYRef = useRef<number>(0);
  const dragStartScrollTopRef = useRef<number>(0);

  const [matchedHeight, setMatchedHeight] = useState<number | null>(null);
  const [isNoticeHovered, setIsNoticeHovered] = useState<boolean>(false);
  const [isAutoScrollStopped, setIsAutoScrollStopped] = useState<boolean>(false);
  const [atTop, setAtTop] = useState<boolean>(true);
  const [atBottom, setAtBottom] = useState<boolean>(false);
  const [thumbTop, setThumbTop] = useState<number>(0);
  const [thumbHeight, setThumbHeight] = useState<number>(25);

  // Exactly 4 category tabs requested by the user
  const categories = ["All notices", "Academic", "Admission", "Events"] as const;

  const filteredNotices =
    selectedCategory === "All notices"
      ? noticesData
      : noticesData.filter((item) => item.category === selectedCategory);

  const displayedNotices = isAutoScrollStopped
    ? filteredNotices
    : [...filteredNotices, ...filteredNotices];

  // Helper to recalculate the side slider's thumb position & height and edge fade visibility
  const updateScrollSlider = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollHeight = container.scrollHeight;
    const clientHeight = container.clientHeight;
    const scrollTop = container.scrollTop;

    setAtTop(scrollTop <= 2);
    setAtBottom(scrollHeight <= clientHeight || scrollTop + clientHeight >= scrollHeight - 2);

    if (scrollHeight <= clientHeight) {
      setThumbHeight(100);
      setThumbTop(0);
      return;
    }

    const calculatedThumbHeight = Math.max(16, Math.min(75, (clientHeight / scrollHeight) * 100));
    setThumbHeight(calculatedThumbHeight);

    const maxScroll = scrollHeight - clientHeight;
    const scrollRatio = Math.min(1, Math.max(0, scrollTop / maxScroll));
    const calculatedTop = scrollRatio * (100 - calculatedThumbHeight);
    setThumbTop(calculatedTop);
  };

  // Measure the right News & Events section height dynamically so Notice Board aligns perfectly
  useEffect(() => {
    const updateHeight = () => {
      if (window.innerWidth >= 1024 && newsSectionRef.current) {
        setMatchedHeight(newsSectionRef.current.offsetHeight);
      } else {
        setMatchedHeight(null);
      }
    };

    updateHeight();

    const observer = new ResizeObserver(() => {
      updateHeight();
    });

    if (newsSectionRef.current) {
      observer.observe(newsSectionRef.current);
    }

    window.addEventListener("resize", updateHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  // Continuous smooth vertical auto-scrolling with pause on hover or tab click
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    updateScrollSlider();

    if (isAutoScrollStopped) return;

    let animId: number;
    const speed = 0.55; // slow, comfortable reading speed

    const scrollStep = () => {
      if (!isPausedRef.current && container) {
        container.scrollTop += speed;
        // Seamless loop when reaching half of the duplicated list
        if (container.scrollTop >= container.scrollHeight / 2) {
          container.scrollTop = 0;
        }
        updateScrollSlider();
      }
      animId = requestAnimationFrame(scrollStep);
    };

    animId = requestAnimationFrame(scrollStep);

    return () => cancelAnimationFrame(animId);
  }, [selectedCategory, isAutoScrollStopped]);

  // Click on track to jump scroll position
  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = sliderTrackRef.current;
    const container = scrollContainerRef.current;
    if (!track || !container) return;

    const rect = track.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const clickRatio = Math.min(1, Math.max(0, clickY / rect.height));
    const maxScroll = container.scrollHeight - container.clientHeight;
    container.scrollTop = clickRatio * maxScroll;
    updateScrollSlider();
  };

  // Drag the slider thumb
  const handleThumbMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    isDraggingRef.current = true;
    dragStartYRef.current = e.clientY;
    dragStartScrollTopRef.current = scrollContainerRef.current?.scrollTop || 0;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!isDraggingRef.current || !scrollContainerRef.current || !sliderTrackRef.current) return;
      const deltaY = moveEvent.clientY - dragStartYRef.current;
      const trackHeight = sliderTrackRef.current.clientHeight;
      const container = scrollContainerRef.current;
      const maxScroll = container.scrollHeight - container.clientHeight;
      const scrollDelta = (deltaY / trackHeight) * maxScroll;
      container.scrollTop = dragStartScrollTopRef.current + scrollDelta;
      updateScrollSlider();
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  const handleScroll = (direction: "left" | "right") => {
    if (newsSliderRef.current) {
      const scrollAmount = 340;
      newsSliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="news" className="py-16 md:py-24 bg-[#EBF3FC] transition-colors">
      <div className="site-container">
        {/* Section Top Header matching wireframe (Capsule + Heading) */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1 mb-2.5 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
            <span>●</span> Updates & Announcements
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0A1E3A] tracking-tight leading-tight">
            News & Notice Board
          </h2>
        </div>

        {/* 2-Column Wireframe Grid: Notice Board (Left) & News & Events (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Notice Board Card (Strictly aligned to news section height) */}
          <div
            className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-200/80 flex flex-col overflow-hidden h-[420px] lg:h-auto"
            style={matchedHeight ? { height: `${matchedHeight}px` } : undefined}
          >
            {/* FIXED Header Row: "Notice Board" title + "23" beside it, and "All Notices ↗" button on the right */}
            <div className="shrink-0 flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <h3 className="text-xl font-bold text-[#0A1E3A] tracking-tight">
                  Notice Board
                </h3>
                <span className="inline-flex items-center justify-center min-w-7 h-7 px-2 text-xs font-bold rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  23
                </span>
              </div>
              <Link
                href="/notices"
                className="text-xs font-bold text-[#02428D] hover:text-[#BC2087] inline-flex items-center gap-1 transition-colors no-underline"
              >
                All Notices ↗
              </Link>
            </div>

            {/* FIXED Category Tab Row: 4 filter pills stay at top, do not scroll */}
            <div className="shrink-0 flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none mb-4 border-b border-slate-100">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsAutoScrollStopped(true);
                      if (scrollContainerRef.current) {
                        scrollContainerRef.current.scrollTop = 0;
                      }
                      requestAnimationFrame(updateScrollSlider);
                    }}
                    className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#0A1E3A] text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* SCROLLABLE Area: ONLY the notices list below the tabs is scrollable, with dynamic side slider */}
            <div
              className="relative flex-1 min-h-0 overflow-hidden rounded-xl flex items-stretch gap-1.5"
              onMouseEnter={() => {
                isPausedRef.current = true;
                setIsNoticeHovered(true);
                updateScrollSlider();
              }}
              onMouseLeave={() => {
                if (!isDraggingRef.current) {
                  isPausedRef.current = false;
                  setIsNoticeHovered(false);
                }
              }}
            >
              {/* Subtle top & bottom fade overlays (hidden at top/bottom edges) */}
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-white to-transparent z-10 transition-opacity duration-200 ${
                  atTop ? "opacity-0" : "opacity-100"
                }`}
              />
              <div
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-white to-transparent z-10 transition-opacity duration-200 ${
                  atBottom ? "opacity-0" : "opacity-100"
                }`}
              />

              {/* Scrolling container (supports auto-scroll + user mouse-wheel scroll) */}
              <div
                ref={scrollContainerRef}
                onScroll={updateScrollSlider}
                className="flex-1 h-full overflow-y-auto scrollbar-none flex flex-col gap-3 py-1 pr-1"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {displayedNotices.map((notice, idx) => (
                  <div
                    key={`${notice.id}-${idx}`}
                    className="p-4 rounded-2xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-slate-200/70 hover:border-slate-300 transition-all duration-200 group/notice shrink-0"
                  >
                    {/* Notice Heading Row: Circular icon + Notice Title as Heading + Date badge */}
                    <div className="flex items-start justify-between gap-3 mb-1.5">
                      <div className="flex items-start gap-2.5 flex-1 min-w-0">
                        <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-100 text-[#02428D] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          {/* Heading is the Notice Title */}
                          <h4 className="text-sm font-bold text-[#0A1E3A] line-clamp-2 leading-snug group-hover/notice:text-[#02428D] transition-colors">
                            {notice.title}
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                            {notice.department}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-200/80 text-slate-700 shrink-0">
                        {notice.date}
                      </span>
                    </div>

                    {/* PDF File Action */}
                    <div className="pt-2 mt-2 border-t border-slate-200/60 flex items-center justify-between">
                      <a
                        href={notice.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 group-hover/notice:text-[#BC2087] transition-colors no-underline"
                      >
                        <svg
                          className="w-3.5 h-3.5 text-red-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                            clipRule="evenodd"
                          />
                        </svg>
                        PDF File
                      </a>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {notice.fileSize}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* SLIDER beside the notices: appears only on hover, stops scrolling */}
              <div
                className={`w-1.5 sm:w-2 shrink-0 py-2 transition-all duration-300 flex flex-col justify-center select-none ${
                  isNoticeHovered ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <div
                  ref={sliderTrackRef}
                  onClick={handleTrackClick}
                  className="w-full h-full bg-slate-200/60 hover:bg-slate-200 rounded-full relative cursor-pointer"
                  title="Drag or click to scroll notices"
                >
                  <div
                    onMouseDown={handleThumbMouseDown}
                    className="absolute inset-x-0 rounded-full bg-[#02428D] hover:bg-[#BC2087] transition-colors cursor-grab active:cursor-grabbing shadow-xs"
                    style={{
                      top: `${thumbTop}%`,
                      height: `${thumbHeight}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: News & Events Cards Slider */}
          <div ref={newsSectionRef} className="lg:col-span-7 flex flex-col">
            {/* Header row with Title, View All News link & Carousel arrows */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-[#0A1E3A] tracking-tight">
                  News & Events
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/news"
                  className="text-xs font-bold text-[#02428D] hover:text-[#BC2087] inline-flex items-center gap-1 transition-colors no-underline"
                >
                  View All News ↗
                </Link>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleScroll("left")}
                    aria-label="Previous News"
                    className="w-9 h-9 rounded-full border border-slate-300/80 bg-white text-slate-700 hover:bg-[#02428D] hover:text-white hover:border-[#02428D] transition-all flex items-center justify-center shadow-xs cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleScroll("right")}
                    aria-label="Next News"
                    className="w-9 h-9 rounded-full border border-slate-300/80 bg-white text-slate-700 hover:bg-[#02428D] hover:text-white hover:border-[#02428D] transition-all flex items-center justify-center shadow-xs cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Horizontal News Cards Row (hugged natural height) */}
            <div
              ref={newsSliderRef}
              className="flex gap-4 overflow-x-auto pb-2 pt-1 snap-x snap-mandatory scrollbar-none items-start"
              style={{ scrollBehavior: "smooth" }}
            >
              {newsData.map((news) => (
                <div
                  key={news.id}
                  className="w-[280px] sm:w-[310px] md:w-[330px] shrink-0 snap-start bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group h-fit"
                >
                  {/* Top Image with Date Pill */}
                  <div className="relative h-[200px] sm:h-[210px] w-full overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

                    {/* Date Pill Capsule with Accent Magenta Icon */}
                    <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                      <svg
                        className="w-3.5 h-3.5 text-[#BC2087]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span>{news.date}</span>
                    </div>
                  </div>

                  {/* Body Content - Hugged without artificial stretching */}
                  <div className="p-5 flex flex-col">
                    {/* Uppercase Title matching image 2 */}
                    <h4 className="font-bold text-xs sm:text-[13px] leading-relaxed text-[#0A1E3A] uppercase tracking-wide group-hover:text-[#02428D] transition-colors mb-4 line-clamp-3">
                      {news.title}
                    </h4>

                    {/* Action link at bottom (Accent Magenta) */}
                    <div className="pt-3 border-t border-slate-100">
                      <a
                        href={news.link}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#BC2087] hover:text-[#9C156E] transition-colors uppercase"
                      >
                        READ MORE <span>→</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
