import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "UAP Profile | University of Asia Pacific (UAP)",
  description:
    "Discover the story, vision, mission, key facts, and permanent city campus of University of Asia Pacific (UAP), established in 1996 in Dhaka.",
};

const keyStats = [
  { value: "1996", label: "Established" },
  { value: "9", label: "Undergraduate Programs" },
  { value: "12", label: "Graduate Programs" },
  { value: "UGC", label: "Government Approved" },
];

const keyFacts = [
  { label: "Legal Status", value: "Private University Act 1992 (Non-profit)" },
  { label: "Sponsoring Body", value: "University of Asia Pacific Foundation" },
  { label: "Approvals", value: "Government of Bangladesh & UGC" },
  { label: "Campus Address", value: "74/A, Green Road, Farmgate, Dhaka-1215" },
];

const campusHighlights = [
  {
    title: "10-Storied Permanent Campus",
    detail: "Purpose-built architectural complex in the central educational hub of Dhaka.",
  },
  {
    title: "Specialized Laboratories",
    detail: "Modern engineering, computing, and pharmaceutical research laboratories.",
  },
  {
    title: "Seismic Research Facilities",
    detail: "Dedicated structural and seismic design testing infrastructure.",
  },
  {
    title: "Auditorium & Digitized Library",
    detail: "Central auditorium for conferences alongside a modern digitized library.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-white">
      {/* Subtle campus tour video extending from very top behind Navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[640px] sm:h-[680px] md:h-[720px] z-0 overflow-hidden bg-white"
      >
        <video
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/uap-campus-exterior.jpg"
          className="absolute inset-0 z-0 block h-full w-full object-cover object-center opacity-70"
          style={{
            maskImage: "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
          }}
        >
          <source
            src="/University%20of%20Asia%20Pacific%20Campus%20Tour%20_%20UAP%20Campus%20Life%20_%20Dhaka%20University%20Campus%20Vlog%202025.mp4"
            type="video/mp4"
          />
        </video>
        {/* Full-width heading background fading from clear video to white */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 48%, #FFFFFF 100%)",
          }}
        />
      </div>

      <Navbar />

      <main className="flex-1 relative z-10">
        {/* 1. CLEAN HEADING STRIP BELOW BLENDED HERO IMAGE */}
        <section className="w-full pt-32 sm:pt-40 md:pt-48 pb-6 sm:pb-8">
          <div className="site-container">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
              <Link href="/" className="hover:text-[#02428D] transition-colors no-underline">
                Home
              </Link>
              <span>/</span>
              <span>About Us</span>
              <span>/</span>
              <span className="text-[#02428D]">UAP Profile</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-3 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
              <span>●</span> Est. 1996
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-[#0A1E3A] font-heading tracking-tight">
              UAP Profile
            </h1>
          </div>
        </section>

        {/* 2. UNIVERSITY INTRODUCTION, KEY INFORMATION & STATISTICS */}
        <section className="py-12 md:py-16 bg-white">
          <div className="site-container">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              {/* Left: University Story */}
              <div className="lg:col-span-7">
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#BC2087] mb-2">
                  Our Story
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A1E3A] font-heading tracking-tight mb-4">
                  Knowledge Committed to Excellence
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                  University of Asia Pacific (UAP) was established in 1996 under the Private
                  University Act 1992 by the University of Asia Pacific Foundation, a non-profit,
                  non-commercial organization dedicated to advancing higher education in Bangladesh.
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
                  Approved by the Government of Bangladesh and the University Grants Commission (UGC),
                  UAP is committed to producing graduates who are academically strong, professionally
                  competent, and socially responsible.
                </p>

                {/* Statistics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200/80">
                  {keyStats.map((stat) => (
                    <div key={stat.label} className="group cursor-default">
                      <div className="text-2xl font-extrabold text-[#02428D] group-hover:text-[#BC2087] transition-colors font-heading leading-none mb-1">
                        {stat.value}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Clean Key Information Ledger */}
              <div className="lg:col-span-5 rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-6 sm:p-7">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0A1E3A] mb-4 font-heading">
                  Institutional Snapshot
                </h3>
                <dl className="divide-y divide-slate-200/80">
                  {keyFacts.map((fact) => (
                    <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                        {fact.label}
                      </dt>
                      <dd className="text-xs sm:text-sm font-semibold text-[#0A1E3A]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 3. VISION & MISSION — EDITORIAL MANIFESTO LAYOUT */}
        <section className="py-12 md:py-16 bg-[#0A1E3A] text-white">
          <div className="site-container">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-pink-300 mb-1.5">
                  Guiding Purpose
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
                  Vision & Mission
                </h2>
              </div>
              <p className="text-xs text-slate-400 max-w-xs">
                Shaping ethical leaders, researchers, and problem-solvers since 1996.
              </p>
            </div>

            {/* Editorial Stacked Rows (Not side-by-side cards) */}
            <div className="divide-y divide-white/15 border-y border-white/15">
              {/* Row 1: Vision */}
              <div className="py-7 md:py-9 grid md:grid-cols-12 gap-4 md:gap-8 items-start">
                <div className="md:col-span-4 flex items-center gap-3">
                  <span className="text-xs font-extrabold tracking-widest text-[#BC2087] bg-white px-2.5 py-1 rounded-full">
                    01
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold font-heading text-white">
                    Our Vision
                  </h3>
                </div>
                <div className="md:col-span-8 md:border-l md:border-white/15 md:pl-8">
                  <p className="text-base sm:text-lg md:text-xl font-medium text-slate-100 leading-relaxed">
                    To be recognized as a premier center of higher education and innovative research
                    in South Asia, nurturing ethical leaders equipped for 21st-century global
                    challenges.
                  </p>
                </div>
              </div>

              {/* Row 2: Mission */}
              <div className="py-7 md:py-9 grid md:grid-cols-12 gap-4 md:gap-8 items-start">
                <div className="md:col-span-4 flex items-center gap-3">
                  <span className="text-xs font-extrabold tracking-widest text-white bg-[#BC2087] px-2.5 py-1 rounded-full">
                    02
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold font-heading text-white">
                    Our Mission
                  </h3>
                </div>
                <div className="md:col-span-8 md:border-l md:border-white/15 md:pl-8">
                  <p className="text-base sm:text-lg md:text-xl font-medium text-slate-100 leading-relaxed">
                    To provide high-quality, outcome-based education and research opportunities that
                    enable graduates to lead purposeful careers, innovate in their fields, and
                    contribute meaningfully to society.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CAMPUS & FACILITIES — ENGAGING IMAGERY & LAYOUT */}
        <section id="campus" className="py-12 md:py-16 bg-[#F1F5FA]">
          <div className="site-container">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Left: Dual Photo Editorial Grid */}
              <div className="lg:col-span-6 grid grid-cols-12 gap-3.5 items-stretch">
                <div className="col-span-8 rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm h-[250px] sm:h-[300px] bg-white">
                  <img
                    src="/uap-campus-atrium.jpg"
                    alt="UAP Central Campus Atrium"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-4 rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm h-[250px] sm:h-[300px] bg-white">
                  <img
                    src="/uap-convocation.jpg"
                    alt="UAP Convocation Ceremony"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right: Campus Environment & Facilities */}
              <div className="lg:col-span-6">
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#02428D] mb-2">
                  Permanent City Campus
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1E3A] font-heading tracking-tight mb-3">
                  A Purpose-Built Urban Campus
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  Located at 74/A Green Road, Farmgate in Dhaka, UAP&apos;s permanent campus is
                  designed to bring together academic inquiry, laboratory research, and student life
                  under one roof.
                </p>

                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                  {campusHighlights.map((item) => (
                    <div
                      key={item.title}
                      className="p-3.5 rounded-2xl bg-white border border-slate-200/80"
                    >
                      <h3 className="text-xs font-bold text-[#0A1E3A] mb-1 font-heading">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/programs"
                    className="inline-flex items-center gap-2 text-xs font-bold text-white px-5 py-2.5 rounded-full no-underline transition-all hover:brightness-110"
                    style={{ background: "#02428D" }}
                  >
                    <span>Explore Academic Programs</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href="/admissions"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#BC2087] bg-white border border-slate-200 hover:border-[#BC2087] px-5 py-2.5 rounded-full no-underline transition-all"
                  >
                    <span>Admissions & How to Apply</span>
                  </Link>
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
