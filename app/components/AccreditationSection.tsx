"use client";

import { useState, useRef, useEffect } from "react";

interface OrganizationItem {
  id: string;
  name: string;
  full: string;
  type: "Accreditation" | "Affiliation";
  description: string;
  accent: "blue" | "magenta";
  icon: React.ReactNode;
}

const organizations: OrganizationItem[] = [
  {
    id: "ugc",
    name: "UGC",
    full: "University Grants Commission of Bangladesh",
    type: "Accreditation",
    accent: "blue",
    description:
      "UAP is officially approved and regulated by the University Grants Commission (UGC) of Bangladesh, ensuring all undergraduate and postgraduate degrees meet national higher education standards.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 21h18M4 18h16M6 18V9m4 9V9m4 9V9m4 9V9M2 9l10-5 10 5H2z" />
      </svg>
    ),
  },
  {
    id: "ieb",
    name: "IEB",
    full: "Institution of Engineers, Bangladesh",
    type: "Accreditation",
    accent: "magenta",
    description:
      "UAP's engineering programs are accredited by the Board of Accreditation for Engineering and Technical Education (BAETE) under IEB, including 6-year Washington Accord recognition.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: "bab",
    name: "BAB",
    full: "Bangladesh Accreditation Board",
    type: "Accreditation",
    accent: "blue",
    description:
      "Aligned with Bangladesh Accreditation Board quality assurance frameworks and Outcome-Based Education (OBE) benchmarks across laboratories and academic programs.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "bci",
    name: "BCI",
    full: "Bar Council of Bangladesh",
    type: "Accreditation",
    accent: "magenta",
    description:
      "UAP's Department of Law & Human Rights offers LL.B. (Hons.) and LL.M. programs recognized by the Bangladesh Bar Council for legal practice eligibility.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
  {
    id: "baab",
    name: "BAAB",
    full: "Bangladesh Association of Architects",
    type: "Accreditation",
    accent: "blue",
    description:
      "UAP's Bachelor of Architecture (B.Arch.) program is accredited by the Institute of Architects Bangladesh (IAB) / BAAB, empowering graduates for professional practice.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    id: "pci",
    name: "PCI",
    full: "Pharmacy Council of Bangladesh",
    type: "Accreditation",
    accent: "magenta",
    description:
      "UAP's B.Pharm. (Hons.) degree is accredited by the Pharmacy Council of Bangladesh, qualifying graduates for registered pharmacist licensure and pharmaceutical research.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: "aiu",
    name: "AIU",
    full: "Association of Indian Universities",
    type: "Affiliation",
    accent: "blue",
    description:
      "Active academic collaboration and degree equivalence recognition within South Asia through the Association of Indian Universities network.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "iau",
    name: "IAU",
    full: "International Association of Universities",
    type: "Affiliation",
    accent: "magenta",
    description:
      "Member of UNESCO-founded International Association of Universities, connecting UAP with global higher education institutions for research and exchange.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    id: "acu",
    name: "ACU",
    full: "Association of Commonwealth Universities",
    type: "Affiliation",
    accent: "blue",
    description:
      "Member of the Association of Commonwealth Universities, facilitating international faculty fellowships, student mobility, and joint research.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    id: "fobissea",
    name: "FOBISSEA",
    full: "Federation of British International Schools in SE Asia",
    type: "Affiliation",
    accent: "magenta",
    description:
      "International educational partnership supporting global curriculum pathways, academic exchange, and smooth university transition for international candidates.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    id: "adb",
    name: "ADB",
    full: "Asian Development Bank Partner",
    type: "Affiliation",
    accent: "blue",
    description:
      "Academic and capacity-building partner supporting sustainable infrastructure, skills development, and regional research initiatives.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

export default function AccreditationSection() {
  const [selectedOrg, setSelectedOrg] = useState<OrganizationItem | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const scrollPosRef = useRef(0);

  // Smooth horizontal auto-scroll using float accumulator (pauses on hover or drag)
  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    let animId: number;
    const speed = 0.45; // gentle pace

    const step = () => {
      if (!isPausedRef.current && !isDraggingRef.current && container) {
        scrollPosRef.current += speed;
        const halfWidth = container.scrollWidth / 2;
        if (halfWidth > 0 && scrollPosRef.current >= halfWidth) {
          scrollPosRef.current -= halfWidth;
        }
        container.scrollLeft = scrollPosRef.current;
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = carouselRef.current;
    if (!container) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    setIsDragging(true);
    dragStartXRef.current = e.pageX;
    dragStartScrollLeftRef.current = container.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !carouselRef.current) return;
    const deltaX = e.pageX - dragStartXRef.current;
    if (Math.abs(deltaX) > 4) {
      hasDraggedRef.current = true;
    }
    const nextScrollLeft = dragStartScrollLeftRef.current - deltaX;
    carouselRef.current.scrollLeft = nextScrollLeft;
    scrollPosRef.current = carouselRef.current.scrollLeft;
  };

  const stopDragging = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    if (carouselRef.current) {
      scrollPosRef.current = carouselRef.current.scrollLeft;
    }
  };

  return (
    <section id="accreditations" className="py-16 md:py-20 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="site-container">
        {/* Header Row: Capsule + Heading + Intro */}
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-2.5 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
            <span>●</span> Quality & Global Network
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0A1E3A] tracking-tight leading-tight mb-2.5 font-heading">
            Accreditations & Affiliations
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            UAP&apos;s academic programs are accredited by leading national regulatory bodies and
            connected with premier international university networks.
          </p>
        </div>

        {/* Horizontal Auto-Scrolling & Draggable Logo Carousel */}
        <div
          ref={carouselRef}
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
            stopDragging();
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onScroll={() => {
            if (carouselRef.current && (isDraggingRef.current || isPausedRef.current)) {
              scrollPosRef.current = carouselRef.current.scrollLeft;
            }
          }}
          className={`flex gap-4 overflow-x-auto scrollbar-none py-2 px-0.5 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {[...organizations, ...organizations].map((org, idx) => {
            const isSelected = selectedOrg?.id === org.id;
            const isBlue = org.accent === "blue";

            return (
              <button
                key={`${org.id}-${idx}`}
                type="button"
                onClick={() => {
                  if (hasDraggedRef.current) return;
                  setSelectedOrg((prev) => (prev?.id === org.id ? null : org));
                }}
                aria-pressed={isSelected}
                className={`w-[170px] sm:w-[186px] h-[118px] shrink-0 rounded-2xl p-4 bg-white border flex flex-col items-center justify-center gap-2 text-center transition-all duration-300 cursor-pointer group ${
                  isSelected
                    ? "border-[#02428D] ring-2 ring-[#02428D]/20 shadow-md -translate-y-0.5"
                    : "border-slate-200/90 hover:border-[#02428D]/50 hover:shadow-md hover:-translate-y-0.5"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${
                    isBlue
                      ? "bg-[#EBF3FC] text-[#02428D] border-blue-100"
                      : "bg-[#FCEEF7] text-[#BC2087] border-pink-100"
                  }`}
                >
                  {org.icon}
                </div>
                <div className="w-full">
                  <div className="text-sm font-extrabold text-[#0A1E3A] tracking-tight leading-none mb-1">
                    {org.name}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 truncate px-1">
                    {org.full}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Click-to-Reveal Brief Description Panel */}
        {selectedOrg && (
          <div className="mt-5 rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center border shrink-0 mt-0.5 ${
                  selectedOrg.accent === "blue"
                    ? "bg-[#EBF3FC] text-[#02428D] border-blue-100"
                    : "bg-[#FCEEF7] text-[#BC2087] border-pink-100"
                }`}
              >
                {selectedOrg.icon}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-base font-bold text-[#0A1E3A] font-heading">
                    {selectedOrg.full} ({selectedOrg.name})
                  </h3>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      selectedOrg.type === "Accreditation"
                        ? "bg-[#EBF3FC] text-[#02428D]"
                        : "bg-[#FCEEF7] text-[#BC2087]"
                    }`}
                  >
                    {selectedOrg.type}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                  {selectedOrg.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedOrg(null)}
              aria-label="Close description"
              className="self-end sm:self-center shrink-0 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
