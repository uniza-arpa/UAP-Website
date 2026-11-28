"use client";

const NAVY = "#0d1f4e";
const MAGENTA = "#c0186c";

const accreditations = [
  { name: "UGC", full: "University Grants Commission", emoji: "🏛️" },
  { name: "IEB", full: "Institution of Engineers Bangladesh", emoji: "⚙️" },
  { name: "BAB", full: "Bangladesh Accreditation Board", emoji: "✅" },
  { name: "BCI", full: "Bar Council of Bangladesh", emoji: "⚖️" },
  { name: "BAAB", full: "Bangladesh Assoc. of Architects", emoji: "🏗️" },
  { name: "PCI", full: "Pharmacy Council of Bangladesh", emoji: "💊" },
];

const memberships = [
  { name: "AIU", full: "Association of Indian Universities", emoji: "🌏" },
  { name: "IAU", full: "International Assoc. of Universities", emoji: "🌐" },
  { name: "ACU", full: "Association of Commonwealth Universities", emoji: "🏫" },
  { name: "FOBISSEA", full: "Federation of British Int'l Schools in SE Asia", emoji: "🎓" },
  { name: "ADB", full: "Asian Development Bank Partner", emoji: "🏦" },
];

interface LogoCardProps {
  emoji: string;
  name: string;
  full: string;
}

function LogoCard({ emoji, name, full }: LogoCardProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 p-3.5 rounded-2xl cursor-pointer transition-all group"
      style={{ border: "1px solid #e5e7eb", background: "white", minHeight: "90px" }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = NAVY; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(13,31,78,0.1)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#e5e7eb"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
      <div className="text-2xl">{emoji}</div>
      <div className="text-xs md:text-sm font-bold" style={{ color: NAVY }}>{name}</div>
      <div className="text-[10px] text-gray-400 text-center leading-tight opacity-0 group-hover:opacity-100 transition-opacity">{full}</div>
    </div>
  );
}

export default function AccreditationSection() {
  return (
    <section className="py-14 md:py-18" style={{ background: "#f8f9fc" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Accreditation */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-2.5 text-xs font-semibold uppercase tracking-wider"
              style={{ background: "rgba(192,24,108,0.1)", color: MAGENTA }}>
              Quality Assured
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-heading" style={{ color: NAVY }}>Accreditation & Recognitions</h2>
            <div className="w-12 h-1 rounded-full mx-auto mt-2.5 mb-3" style={{ background: MAGENTA }} />
            <p className="text-gray-500 max-w-xl mx-auto text-xs md:text-sm leading-relaxed">
              UAP's academic programs are accredited by leading national and international regulatory bodies.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
            {accreditations.map(a => <LogoCard key={a.name} {...a} />)}
          </div>
        </div>

        {/* Subtle Divider */}
        <div className="w-full h-px mb-12" style={{ background: "linear-gradient(to right, transparent, #e2e8f0, transparent)" }} />

        {/* Memberships */}
        <div>
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-2.5 text-xs font-semibold uppercase tracking-wider"
              style={{ background: "rgba(192,24,108,0.1)", color: MAGENTA }}>
              Global Network
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-heading" style={{ color: NAVY }}>Memberships & Affiliations</h2>
            <div className="w-12 h-1 rounded-full mx-auto mt-2.5 mb-3" style={{ background: MAGENTA }} />
            <p className="text-gray-500 max-w-xl mx-auto text-xs md:text-sm leading-relaxed">
              UAP connects students and faculty with premier global institutions and educational consortia.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3.5">
            {memberships.map(m => (
              <div key={m.name} className="w-32 md:w-36">
                <LogoCard {...m} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
