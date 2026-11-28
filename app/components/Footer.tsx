"use client";

const NAVY_DARK = "#091640";
const MAGENTA = "#c0186c";

const footerLinks: Record<string, { label: string; href: string }[]> = {
  "Quick Links": [
    { label: "About UAP", href: "#about" },
    { label: "Administration", href: "#" },
    { label: "Faculty Directory", href: "#" },
    { label: "Campus Facilities", href: "#" },
    { label: "Alumni Network", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
  Academics: [
    { label: "Undergraduate Programs", href: "#" },
    { label: "Postgraduate Programs", href: "#" },
    { label: "Dept. of EEE", href: "#" },
    { label: "Dept. of CSE", href: "#" },
    { label: "School of Business", href: "#" },
    { label: "School of Law", href: "#" },
  ],
  "Student Services": [
    { label: "Admissions Office", href: "#" },
    { label: "Student Portal", href: "#" },
    { label: "Library", href: "#" },
    { label: "Scholarships", href: "#" },
    { label: "Career Services", href: "#" },
    { label: "Student Clubs", href: "#" },
  ],
  "Important Links": [
    { label: "Notice Board", href: "#" },
    { label: "Academic Calendar", href: "#" },
    { label: "Exam Routine", href: "#" },
    { label: "Result Archive", href: "#" },
    { label: "Research Publications", href: "#" },
    { label: "IQAC", href: "#" },
  ],
};

const socials = [
  { name: "Facebook", emoji: "f", href: "#" },
  { name: "Twitter/X", emoji: "𝕏", href: "#" },
  { name: "YouTube", emoji: "▶", href: "#" },
  { name: "LinkedIn", emoji: "in", href: "#" },
];

export default function Footer() {
  return (
    <footer style={{ background: NAVY_DARK }}>
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-6 gap-8 lg:gap-10">
          {/* Brand Column with official logo */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 shrink-0 flex items-center justify-center bg-white rounded-xl p-1 shadow-sm">
                <img
                  src="/uap-logo-transparent.png"
                  alt="University of Asia Pacific Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-white font-bold text-base leading-tight font-heading">
                  University of Asia Pacific
                </div>
                <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.48)" }}>
                  Knowledge Committed to Excellence · Est. 1996
                </div>
              </div>
            </div>

            <p className="text-xs md:text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.58)" }}>
              Committed to excellence in education, research and community service since 1996.
              Shaping tomorrow&apos;s ethical leaders and innovative problem-solvers today.
            </p>

            <div className="space-y-2.5 text-xs md:text-sm mb-6">
              {[
                { icon: "📍", text: "74/A, Green Road, Dhaka-1215, Bangladesh" },
                { icon: "☎", text: "+880-2-9660670, 9660730" },
                { icon: "✉", text: "info@uap-bd.edu" },
              ].map(c => (
                <div key={c.icon} className="flex items-start gap-2.5" style={{ color: "rgba(255,255,255,0.65)" }}>
                  <span style={{ color: MAGENTA }}>{c.icon}</span>
                  <span>{c.text}</span>
                </div>
              ))}
            </div>

            {/* Social Icons: rounded-full */}
            <div className="flex gap-2">
              {socials.map(s => (
                <a key={s.name} href={s.href} aria-label={s.name}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold no-underline transition-all"
                  style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.12)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = MAGENTA; (e.currentTarget as HTMLElement).style.color = "white"; (e.currentTarget as HTMLElement).style.borderColor = MAGENTA; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)"; }}>
                  {s.emoji}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white font-bold text-sm mb-3.5 pb-2"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                {heading}
              </h4>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="text-xs no-underline transition-colors block"
                      style={{ color: "rgba(255,255,255,0.55)" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "white")}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ color: "rgba(255,255,255,0.4)" }}>
          <div>© {new Date().getFullYear()} University of Asia Pacific. All rights reserved.</div>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Use", "Sitemap"].map(item => (
              <a key={item} href="#" className="no-underline transition-opacity hover:opacity-75"
                style={{ color: "rgba(255,255,255,0.4)" }}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
