"use client";

const NAVY = "#0d1f4e";
const MAGENTA = "#c0186c";

const resources = [
  { emoji: "📄", title: "Admission Requirements", desc: "Eligibility criteria, required documents and step-by-step application process.", color: NAVY },
  { emoji: "💰", title: "Tuition & Fees", desc: "Transparent fee structure, semester payment schedule and scholarship aids.", color: MAGENTA },
  { emoji: "📅", title: "Academic Calendar", desc: "Key academic dates, semester terms, official holidays and exam timetables.", color: "#16a34a" },
  { emoji: "📋", title: "Exam Results & Transcripts", desc: "Check semester grade sheets, marksheets and order verified official transcripts.", color: "#d97706" },
  { emoji: "📖", title: "Student Handbook", desc: "Campus code of conduct, academic guidelines and student life regulations.", color: "#7c3aed" },
  { emoji: "💼", title: "Career Services & Placements", desc: "Job placements, career counseling, corporate internships and alumni mentorship.", color: "#0891b2" },
];

export default function ResourcesSection() {
  return (
    <section className="py-14 md:py-18 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-2.5 text-xs font-semibold uppercase tracking-wider"
            style={{ background: "rgba(192,24,108,0.1)", color: MAGENTA }}>
            Quick Access
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-display" style={{ color: NAVY }}>Useful Guidelines & Resources</h2>
          <div className="w-12 h-1 rounded-full mx-auto mt-2.5 mb-3" style={{ background: MAGENTA }} />
          <p className="text-gray-500 max-w-xl mx-auto text-xs md:text-sm leading-relaxed">
            Essential tools, portals, and student resources curated for easy access.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {resources.map(r => (
            <a key={r.title} href="#"
              className="flex gap-4 p-5 rounded-2xl no-underline transition-all group"
              style={{ border: "1px solid #e5e7eb", background: "white" }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = r.color;
                el.style.boxShadow = `0 6px 20px ${r.color}1c`;
                el.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "#e5e7eb";
                el.style.boxShadow = "none";
                el.style.transform = "translateY(0)";
              }}>
              <div className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: `${r.color}15` }}>
                {r.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 mb-1 leading-snug group-hover:text-pink-700 transition-colors" style={{ fontSize: "0.9375rem" }}>
                  {r.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-3">{r.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold rounded-full px-3 py-1 transition-colors"
                  style={{ background: `${r.color}10`, color: r.color }}>
                  Access Portal →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
