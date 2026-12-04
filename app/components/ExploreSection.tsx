"use client";

import Link from "next/link";
import Image from "next/image";

interface SmallerTile {
  id: string;
  title: string;
  description: string;
  badge: string;
  link: string;
  actionText: string;
  iconBg: string;
  iconColor: string;
  icon: (props: { className?: string }) => React.ReactNode;
}

const smallerTiles: SmallerTile[] = [
  {
    id: "admissions-apply",
    title: "Admissions & How to Apply",
    description:
      "Review admission requirements, step-by-step application guidelines, important deadlines, tuition fees, and admission notices.",
    badge: "Fall 2026 Open",
    link: "/admissions",
    actionText: "How to Apply",
    iconBg: "bg-blue-50 text-[#02428D] border-blue-100",
    iconColor: "#02428D",
    icon: ({ className }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    id: "research-innovation",
    title: "Research & Innovation",
    description:
      "Pioneering faculty-student research initiatives, AI business summits, modern robotics labs, and international publications.",
    badge: "High-Impact Research",
    link: "/research",
    actionText: "Discover Research",
    iconBg: "bg-pink-50 text-[#BC2087] border-pink-100",
    iconColor: "#BC2087",
    icon: ({ className }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
        />
      </svg>
    ),
  },
  {
    id: "student-life",
    title: "Student Life",
    description:
      "Over 25 active clubs, national sports championships, AdBlitz marketing fests, TEDx conferences, and cultural celebrations.",
    badge: "25+ Student Clubs",
    link: "/student-life",
    actionText: "Explore Campus Life",
    iconBg: "bg-amber-50 text-amber-700 border-amber-100",
    iconColor: "#B45309",
    icon: ({ className }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
  },
  {
    id: "scholarships-aid",
    title: "Scholarships & Financial Aid",
    description:
      "Merit-based scholarships up to 100% waiver, VC awards, and special financial assistance for deserving scholars.",
    badge: "Up to 100% Waiver",
    link: "/scholarships",
    actionText: "Check Aid Options",
    iconBg: "bg-emerald-50 text-emerald-700 border-emerald-100",
    iconColor: "#047857",
    icon: ({ className }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

export default function ExploreSection() {
  return (
    <section id="explore" className="py-16 md:py-24 bg-white transition-colors">
      <div className="site-container">
        {/* Section Heading & Short Description */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1 mb-3 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
            <span>●</span> Academic Pathways & Life
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A1E3A] tracking-tight leading-tight mb-3">
            Your Journey Starts Here.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Explore academic opportunities, research and experiences at UAP.
          </p>
        </div>

        {/* Tiles Grid: 1 Large Featured Tile + 4 Smaller Tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 1. Large Featured Tile: Academic Programs (Takes 5/12 columns on desktop) */}
          <div
            className="lg:col-span-5 group relative rounded-3xl overflow-hidden p-7 sm:p-9 flex flex-col justify-between text-white shadow-md hover:shadow-2xl transition-all duration-300 min-h-[460px] lg:min-h-0 border border-slate-800/40"
            style={{
              background: "linear-gradient(145deg, #0A1E3A 0%, #032552 60%, #02428D 100%)",
            }}
          >
            {/* Background Image Texture with subtle gradient overlay */}
            <div className="absolute inset-0 z-0">
              <img
                src="/uap-campus-atrium.jpg"
                alt="UAP Modern Academic Campus Atrium"
                className="w-full h-full object-cover opacity-20 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E3A] via-[#0A1E3A]/85 to-transparent" />
            </div>

            {/* Glowing Accent Ambient Orb */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#BC2087]/20 blur-3xl pointer-events-none group-hover:bg-[#BC2087]/30 transition-all duration-500" />

            {/* Top Content: Badges & Icon */}
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#BC2087] text-white shadow-xs">
                  <span>★</span> Featured Pathway
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/90 backdrop-blur-xs border border-white/15">
                  20+ Degree Programs
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug mb-3 font-heading group-hover:text-blue-100 transition-colors">
                Academic Programs
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 font-normal">
                Discover internationally accredited undergraduate and graduate degrees engineered
                for industry leadership, technical excellence, and research breakthroughs.
              </p>

              {/* Program Discipline Tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Computer Science & Engineering",
                  "Civil Engineering (6-Yr BAETE)",
                  "Electrical & Electronic Eng.",
                  "Architecture & Planning",
                  "Pharmacy (OBE Certified)",
                  "Business Administration (BBA/MBA)",
                  "Law & Human Rights",
                  "English & Humanities",
                ].map((program) => (
                  <span
                    key={program}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/8 text-white/80 border border-white/10 select-none"
                  >
                    {program}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Action Footer */}
            <div className="relative z-10 pt-8 mt-8 border-t border-white/15">
              <Link
                href="/programs"
                className="group/btn flex items-center justify-between w-full no-underline"
              >
                <span className="text-sm font-bold text-white group-hover/btn:text-[#F1F5FA] tracking-wide">
                  Explore All Degree Programs
                </span>
                <div className="w-10 h-10 rounded-full bg-white text-[#0A1E3A] group-hover/btn:bg-[#BC2087] group-hover/btn:text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover/btn:translate-x-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>

          {/* 2. Four Smaller Tiles (Takes 7/12 columns in a 2x2 grid) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {smallerTiles.map((tile) => {
              const IconComponent = tile.icon;
              return (
                <Link
                  key={tile.id}
                  href={tile.link}
                  className="group rounded-3xl p-6 sm:p-7 bg-[#F8FAFC] hover:bg-white border border-slate-200/80 hover:border-slate-300 flex flex-col justify-between no-underline shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Top Area: Icon & Badge */}
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${tile.iconBg} group-hover:scale-105 transition-transform duration-300 shadow-xs`}
                      >
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200/80 group-hover:border-slate-300">
                        {tile.badge}
                      </span>
                    </div>

                    {/* Tile Heading */}
                    <h3 className="text-lg font-bold text-[#0A1E3A] tracking-tight leading-snug group-hover:text-[#02428D] transition-colors mb-2 font-heading">
                      {tile.title}
                    </h3>

                    {/* Tile Description */}
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                      {tile.description}
                    </p>
                  </div>

                  {/* Bottom Action Row with Animated Arrow */}
                  <div className="pt-5 mt-6 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#02428D] group-hover:text-[#BC2087] transition-colors">
                    <span>{tile.actionText}</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
