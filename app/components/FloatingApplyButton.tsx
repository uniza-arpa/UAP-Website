"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function FloatingApplyButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appear when user scrolls down past 280px
      if (window.scrollY > 280) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 transition-all duration-300 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-4 scale-95 pointer-events-none"
      }`}
    >
      <div className="relative group">
        {/* Ripple Wave 1 (Concentric outer pulsing ripple) */}
        <span
          aria-hidden="true"
          className="absolute -inset-1 rounded-full border-2 border-[#BC2087]/50 bg-[#BC2087]/15 animate-cta-ripple-1 pointer-events-none"
        />

        {/* Ripple Wave 2 (Staggered second wave) */}
        <span
          aria-hidden="true"
          className="absolute -inset-1 rounded-full border-2 border-[#BC2087]/40 bg-[#BC2087]/10 animate-cta-ripple-2 pointer-events-none"
        />

        {/* Main CTA Capsule Button */}
        <Link
          href="#admissions"
          aria-label="Apply Now for Fall 2026 Admission"
          className="relative inline-flex items-center gap-3.5 pl-2.5 pr-6 py-2 rounded-full text-white transition-all duration-300 shadow-[0_10px_35px_rgba(188,32,135,0.45)] hover:shadow-[0_14px_45px_rgba(188,32,135,0.65)] hover:scale-105 active:scale-95 no-underline border border-white/30 overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #BC2087 0%, #A21773 100%)",
          }}
        >
          {/* Subtle shine sweep on hover */}
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />

          {/* Left Circular Badge with Paper Airplane Icon (matching screenshot) */}
          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0 shadow-inner group-hover:rotate-12 transition-transform duration-300">
            <svg
              className="w-5 h-5 text-white transform -rotate-12 translate-x-0.5 -translate-y-0.5"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </div>

          {/* Two-Line Text Content: Title + Session */}
          <div className="flex flex-col items-start leading-none text-left">
            <span className="text-[14px] sm:text-[15px] font-black uppercase tracking-wider text-white font-heading mb-0.5">
              APPLY NOW
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-white/95 tracking-normal">
              Fall 2026
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
