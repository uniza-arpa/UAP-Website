"use client";

import Link from "next/link";

const PRIMARY_BLUE = "#02428D";
const ACCENT_MAGENTA = "#BC2087";

const highlights = [
  {
    icon: (
      <svg className="w-4 h-4 text-[#02428D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "UGC & Government Approved",
  },
  {
    icon: (
      <svg className="w-4 h-4 text-[#BC2087]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="12" r="9" strokeWidth={2.2} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
      </svg>
    ),
    title: "Washington Accord Accredited",
  },
  {
    icon: (
      <svg className="w-4 h-4 text-[#02428D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 19h16M9 19V11h6v8M4 19v-5h5M15 19v-7h5M12 4l1.2 2.5 2.8.4-2 2 .5 2.7L12 10.3 9.5 11.6l.5-2.7-2-2 2.8-.4L12 4z" />
      </svg>
    ),
    title: "QS Asia Ranked #681–700",
  },
  {
    icon: (
      <svg className="w-4 h-4 text-[#BC2087]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Research & Innovation Focused",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-14 md:py-20 w-full">
      <div className="site-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT: COMPOSITE IMAGE FRAMES */}
          <div className="lg:col-span-6 relative pr-4 pb-8 sm:pr-8 sm:pb-10">
            {/* 
              ANNIVERSARY BADGE COMPONENT 
              - Background opacity 55-60%, full solid on hover
              - Rotating rounded circular text: "COMMITTED TO EXCELLENCE SINCE 1996 • UNIVERSITY OF ASIA PACIFIC"
              - Clean center: Mini Crest + 30 YEARS (removed the pill button)
              - Animation pauses on hover & reveals bottom text banner
            */}
            <div className="group absolute -top-8 -left-4 sm:-top-10 sm:-left-6 md:-top-12 md:-left-8 z-30 cursor-pointer flex flex-col items-center">
              {/* Outer Badge Container with 55-60% opacity, becoming 100% solid on hover */}
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full flex items-center justify-center p-1 bg-white/55 backdrop-blur-md group-hover:bg-white border-4 border-white/80 group-hover:border-white shadow-[0_12px_36px_rgba(188,32,135,0.2)] group-hover:shadow-[0_16px_40px_rgba(188,32,135,0.35)] transition-all duration-300 group-hover:scale-105 animate-badge-float">
                {/* Rotating SVG Circular Ring */}
                <div className="absolute inset-0 w-full h-full animate-spin-badge">
                  <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
                    <defs>
                      <path
                        id="anniversaryPath"
                        d="M 100, 100 m -73, 0 a 73,73 0 1,1 146,0 a 73,73 0 1,1 -146,0"
                        fill="none"
                      />
                    </defs>
                    {/* Outer dashed accent circle */}
                    <circle
                      cx="100"
                      cy="100"
                      r="91"
                      fill="none"
                      stroke={ACCENT_MAGENTA}
                      strokeWidth="2"
                      strokeDasharray="5 4"
                      opacity="0.85"
                    />
                    {/* Circular curved text encompassing both 'Committed to Excellence' & 'University of Asia Pacific' */}
                    <text
                      className="text-[11px] font-extrabold fill-[#BC2087] uppercase font-heading"
                      style={{ letterSpacing: "0.24em" }}
                    >
                      <textPath
                        href="#anniversaryPath"
                        startOffset="0%"
                        textLength="454"
                        lengthAdjust="spacing"
                      >
                        ★ COMMITTED TO EXCELLENCE SINCE 1996 ★ UNIVERSITY OF ASIA PACIFIC
                      </textPath>
                    </text>
                  </svg>
                </div>

                {/* Inner Badge Core (Clean: Mini Crest + 30 YEARS, no blue pill button) */}
                <div className="relative z-10 w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 rounded-full bg-white/40 group-hover:bg-white/95 border border-pink-200/60 shadow-inner flex flex-col items-center justify-center text-center p-1 transition-colors duration-300">
                  {/* Mini Crest Emblem */}
                  <div className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mb-0.5">
                    <img
                      src="/uap-logo-transparent.png"
                      alt="UAP Crest"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* 30 Years Bold Stat */}
                  <div className="flex flex-col items-center leading-none">
                    <span className="text-2xl sm:text-3xl font-black text-[#0A1E3A] font-heading tracking-tight leading-none">
                      30
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-extrabold text-[#BC2087] uppercase tracking-wider mt-0.5">
                      years
                    </span>
                  </div>
                </div>
              </div>

              {/* HOVER TEXT BANNER: "Three Decades, One Legacy: Celebrating 30 Years of UAP" */}
              <div
                className="mt-2.5 w-48 sm:w-56 px-3.5 py-2 rounded-2xl text-center shadow-xl transition-all duration-300 ease-out opacity-0 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto"
                style={{
                  background: `linear-gradient(135deg, ${ACCENT_MAGENTA} 0%, #e0248a 100%)`,
                  boxShadow: "0 10px 25px -3px rgba(188,32,135,0.45)",
                }}
              >
                <p className="text-[11px] sm:text-xs font-bold text-white leading-snug drop-shadow-sm font-heading">
                  Three Decades, One Legacy: Celebrating 30 Years of UAP
                </p>
              </div>
            </div>

            {/* Large Image Frame: Campus photo */}
            <div className="relative rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200/90 aspect-[4/3] sm:aspect-[16/11] bg-slate-100">
              <img
                src="/uap-campus-atrium.jpg"
                alt="UAP City Campus Architecture"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Overlapping Smaller Frame: Convocation photo */}
            <div className="absolute -bottom-4 right-0 sm:-bottom-6 sm:right-2 w-44 h-40 sm:w-56 sm:h-52 md:w-64 md:h-56 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.2)] border-4 border-white z-20 bg-slate-100">
              <img
                src="/uap-convocation.jpg"
                alt="UAP Convocation Celebrations"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* RIGHT: CONTENT */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Capsule Pill Badge */}
            <div className="mb-2.5">
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-sm font-heading"
                style={{
                  background: "rgba(188, 32, 135, 0.1)",
                  color: ACCENT_MAGENTA,
                }}
              >
                About UAP
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#0A1E3A] font-heading tracking-tight leading-tight mb-4">
              University of Asia Pacific
            </h2>

            {/* Wireframe Paragraph 1 */}
            <p className="text-slate-600 leading-relaxed text-sm sm:text-[15px] mb-3.5 font-normal">
              University of Asia Pacific (UAP) is a leading private university established in 1996 in Dhaka, Bangladesh. UAP is committed to producing graduates who are academically excellent, professionally competent, and socially responsible.
            </p>

            {/* Wireframe Paragraph 2 */}
            <p className="text-slate-600 leading-relaxed text-sm sm:text-[15px] mb-6 font-normal">
              With programs spanning Engineering, Architecture, Business Administration, Law, Pharmacy, Computer Science, and Social Sciences, UAP provides a holistic educational environment that nurtures talent and fosters leadership.
            </p>

            {/* CTA Button navigating to About page */}
            <div className="mb-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold text-white px-7 py-3.5 rounded-full transition-all duration-200 shadow-md hover:shadow-xl hover:scale-105 active:scale-95 no-underline"
                style={{
                  background: `linear-gradient(135deg, ${PRIMARY_BLUE} 0%, #0056b3 100%)`,
                }}
              >
                <span>Discover More About UAP</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            {/* 4 HIGHLIGHTS BELOW CTA (Arranged in 2 lines: 2 columns) */}
            <div className="pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-white shadow-sm border border-slate-200/90 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-xs sm:text-[13px] font-bold text-[#0A1E3A] font-heading leading-tight">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
