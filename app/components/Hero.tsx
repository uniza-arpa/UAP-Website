"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const PRIMARY_BLUE = "#02428D";
const ACCENT_MAGENTA = "#BC2087";

// Real UAP carousel slides with caption headlines
const slides = [
  {
    id: 1,
    capsule: "ANNUAL GENERAL MEETING",
    headline: "30th Annual General Meeting of UAP Foundation",
    ctaText: "Explore More",
    ctaLink: "#news",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=85",
    alt: "30th Annual General Meeting of UAP Foundation",
  },
  {
    id: 2,
    capsule: "PERMANENT CAMPUS",
    headline: "Iconic 10-Storied City Campus at Green Road, Dhaka",
    ctaText: "Campus Tour",
    ctaLink: "#about",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=85",
    alt: "UAP Modern Architectural Building",
  },
  {
    id: 3,
    capsule: "ADMISSIONS OPEN 2026",
    headline: "Empowering Future Leaders Through Academic Excellence & Innovation",
    ctaText: "Apply Online",
    ctaLink: "#admissions",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&q=85",
    alt: "UAP Students & Faculty Collaboration",
  },
  {
    id: 4,
    capsule: "FINANCIAL ASSISTANCE",
    headline: "Over ৳50 Crore in Merit Scholarships & Tuition Waivers Awarded",
    ctaText: "View Scholarships",
    ctaLink: "#admissions",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=85",
    alt: "UAP Academic Excellence & Convocation",
  },
];

// Cards below the hero from the exact screenshot provided
const statCards = [
  {
    iconType: "award",
    iconBg: "bg-[#EBF3FC]",
    iconColor: "text-[#0A3272]",
    stat: "30+",
    label: "Years of Excellence",
  },
  {
    iconType: "layers",
    iconBg: "bg-[#FFF0E6]",
    iconColor: "text-[#FF6B2C]",
    stat: "20+",
    label: "Academic Programs",
  },
  {
    iconType: "ranking",
    iconBg: "bg-[#EBF3FC]",
    iconColor: "text-[#0A3272]",
    stat: "#681-700",
    label: "QS Asia Ranking 2025",
  },
  {
    iconType: "globe",
    iconBg: "bg-[#FFF0E6]",
    iconColor: "text-[#FF6B2C]",
    stat: "6-Year",
    label: "Washington Accord Accreditation",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance slides every 5.5s
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const currentSlide = slides[current];

  return (
    <section className="w-full pt-1 pb-10">
      <div className="site-container">
        {/* 1. LARGE HERO CAROUSEL CONTAINER */}
        <div
          className="relative w-full rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200/90 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2.15/1] min-h-[420px] md:min-h-[480px] flex items-end select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Background Images */}
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === current ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105 pointer-events-none"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out"
              />
              {/* Gradient Overlay for high text legibility */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,30,58,0.92) 0%, rgba(10,30,58,0.45) 50%, rgba(10,30,58,0.2) 100%)",
                }}
              />
            </div>
          ))}

          {/* VERTICAL SLIDE INDICATORS (Right edge) */}
          <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2.5 items-center">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`w-1.5 rounded-full transition-all duration-300 ${
                  index === current
                    ? "h-9 bg-[#BC2087] shadow-lg shadow-pink-500/50"
                    : "h-5 bg-white/40 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          {/* BOTTOM-LEFT OVERLAY: Capsule, one heading and one CTA (no subheading needed) */}
          <div className="relative z-20 w-full p-6 md:p-10 pb-12 md:pb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl">
              {/* Capsule & Vertical Line */}
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-1.5 h-6 rounded-full" style={{ background: ACCENT_MAGENTA }} />
                <span
                  className="px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest text-white shadow-sm font-heading"
                  style={{ background: ACCENT_MAGENTA }}
                >
                  {currentSlide.capsule}
                </span>
              </div>

              {/* One Heading (acting as a caption for the image behind) */}
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-white leading-tight font-heading mb-4 drop-shadow-md">
                {currentSlide.headline}
              </h1>

              {/* Exactly ONE CTA button */}
              <div>
                <Link
                  href={currentSlide.ctaLink}
                  className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-white px-6 py-2.5 rounded-full no-underline transition-all shadow-lg hover:brightness-110 active:scale-95"
                  style={{ background: PRIMARY_BLUE }}
                >
                  <span>{currentSlide.ctaText}</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* BOTTOM-RIGHT NAVIGATION ARROWS */}
            <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0 mb-1">
              <button
                onClick={prevSlide}
                aria-label="Previous Slide"
                className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/85 hover:bg-white text-[#0A1E3A] hover:text-[#02428D] shadow-xl backdrop-blur-md flex items-center justify-center transition-all duration-150 active:scale-90 border border-white/50"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next Slide"
                className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/85 hover:bg-white text-[#0A1E3A] hover:text-[#02428D] shadow-xl backdrop-blur-md flex items-center justify-center transition-all duration-150 active:scale-90 border border-white/50"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* 2. HERO BOTTOM CARDS (From user screenshot: 30+, 20+, #681-700, 6-Year)
            Reduced gap: snugly positioned directly overlapping the bottom edge of the hero
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 -mt-6 md:-mt-8 relative z-30">
          {statCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl md:rounded-[1.75rem] p-4 md:p-5 shadow-[0_12px_32px_rgba(10,30,58,0.08)] border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex items-center gap-4 group"
            >
              {/* Rounded Square Icon Box matching the screenshot */}
              <div
                className={`w-13 h-13 md:w-14 md:h-14 rounded-2xl ${card.iconBg} ${card.iconColor} flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105`}
              >
                {card.iconType === "award" && (
                  /* Ribbon Rosette Medal Icon */
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="9" r="6" />
                    <path d="M8.2 14.5L6 21l6-2.5L18 21l-2.2-6.5" />
                  </svg>
                )}
                {card.iconType === "layers" && (
                  /* Stacked Layers / Program Icon */
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                )}
                {card.iconType === "ranking" && (
                  /* Podium with Star / Ranking Icon */
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 19h16M9 19V11h6v8M4 19v-5h5M15 19v-7h5M12 4l1.2 2.5 2.8.4-2 2 .5 2.7L12 10.3 9.5 11.6l.5-2.7-2-2 2.8-.4L12 4z" />
                  </svg>
                )}
                {card.iconType === "globe" && (
                  /* Globe / International Accreditation Icon */
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <circle cx="12" cy="12" r="9" strokeWidth={2.2} />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
                  </svg>
                )}
              </div>

              {/* Text content matching exact screenshot */}
              <div className="flex-1 min-w-0">
                <div className="text-xl md:text-2xl font-black text-[#0A1E3A] font-heading tracking-tight leading-none mb-1">
                  {card.stat}
                </div>
                <div className="text-xs md:text-[13px] text-slate-500 font-medium leading-tight">
                  {card.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
