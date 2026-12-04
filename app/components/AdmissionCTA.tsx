"use client";

import Link from "next/link";

const stats = [
  { n: "10K+", l: "Alumni Worldwide" },
  { n: "15+", l: "Academic Departments" },
  { n: "98%", l: "Career Employment Rate" },
  { n: "30+", l: "Years of Academic Glory" },
];

export default function AdmissionCTA() {
  return (
    <section
      id="admissions"
      className="relative py-16 md:py-24 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #07162C 0%, #0A1E3A 55%, #02428D 100%)",
      }}
    >
      {/* Subtle ambient background accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#BC2087] opacity-15 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#02428D] opacity-25 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)",
            backgroundSize: "36px 36px",
          }}
        />
      </div>

      <div className="site-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Capsule Badge */}
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5 text-xs font-bold uppercase tracking-widest bg-[#BC2087]/20 text-pink-200 border border-[#BC2087]/40">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#BC2087] animate-pulse" />
            Fall 2026 Admissions Open
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight font-heading tracking-tight">
            Your Future Starts at UAP
          </h2>
          <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto text-slate-300">
            Join thousands of successful graduates who have built distinguished careers through
            UAP&apos;s accredited programs. Online applications are now being accepted.
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="flex flex-wrap gap-3.5 justify-center mb-12">
            <Link
              href="/admissions"
              className="group inline-flex items-center gap-2 font-bold text-white px-8 py-3.5 rounded-full no-underline transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-sm md:text-base"
              style={{
                background: "linear-gradient(135deg, #BC2087 0%, #9C156E 100%)",
                boxShadow: "0 8px 24px rgba(188, 32, 135, 0.4)",
              }}
            >
              <span>Apply Now</span>
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>

            <Link
              href="/programs"
              className="inline-flex items-center gap-2 font-bold text-white px-8 py-3.5 rounded-full no-underline transition-all duration-300 border border-white/35 bg-white/5 hover:bg-white/15 hover:-translate-y-0.5 text-sm md:text-base"
            >
              <span>Explore Programs</span>
            </Link>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
            {stats.map((s) => (
              <div
                key={s.l}
                className="rounded-2xl py-4 px-3 text-center bg-white/8 border border-white/12 backdrop-blur-xs"
              >
                <div className="text-2xl md:text-3xl font-extrabold text-pink-300 leading-none mb-1.5 font-heading">
                  {s.n}
                </div>
                <div className="text-xs font-medium text-slate-300">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
