"use client";

const NAVY = "#0d1f4e";
const NAVY_DARK = "#091640";
const MAGENTA = "#c0186c";
const PINK = "#f07ab8";

const stats = [
  { n: "10K+", l: "Alumni Worldwide" },
  { n: "15+", l: "Academic Departments" },
  { n: "98%", l: "Career Employment Rate" },
  { n: "30+", l: "Years of Academic Glory" },
];

export default function AdmissionCTA() {
  return (
    <section id="admissions" className="relative py-20 md:py-24 overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${NAVY_DARK} 0%, ${NAVY} 60%, #1a3270 100%)` }}>
      {/* BG effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full" style={{ background: MAGENTA, opacity: 0.12 }} />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full" style={{ background: "#2a4fa0", opacity: 0.1 }} />
        <div className="absolute inset-0" style={{ opacity: 0.04,
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)",
          backgroundSize: "40px 40px" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5 text-xs font-semibold uppercase tracking-widest"
            style={{ background: "rgba(192,24,108,0.22)", color: PINK, border: "1px solid rgba(192,24,108,0.45)" }}>
            <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: PINK }} />
            Academic Year 2025–2026
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 leading-tight font-heading">
            Your Future Starts at UAP
          </h2>
          <p className="text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.78)" }}>
            Join thousands of successful graduates who have built distinguished careers through UAP's renowned educational programs.
            Online applications are now being accepted.
          </p>

          {/* Rounded CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <a href="#"
              className="inline-flex items-center gap-2 font-semibold text-white px-9 py-3.5 rounded-full no-underline transition-all shadow-lg"
              style={{ background: MAGENTA, boxShadow: "0 4px 20px rgba(192,24,108,0.45)", fontSize: "0.9375rem" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#a01358"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = MAGENTA; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
              Apply for Admission →
            </a>
            <a href="#"
              className="inline-flex items-center gap-2 font-semibold text-white px-9 py-3.5 rounded-full no-underline transition-all"
              style={{ border: "2px solid rgba(255,255,255,0.6)", fontSize: "0.9375rem" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
              Admission Office Contact ☎
            </a>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map(s => (
              <div key={s.l} className="rounded-2xl py-4 px-3 text-center"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)" }}>
                <div className="text-2xl md:text-3xl font-bold text-white leading-none mb-1 font-heading" style={{ color: PINK }}>{s.n}</div>
                <div className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.65)" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
