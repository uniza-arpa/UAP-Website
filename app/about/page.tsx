import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export const metadata = {
  title: "About Us | University of Asia Pacific (UAP)",
  description:
    "Learn about University of Asia Pacific (UAP), established in 1996 in Dhaka, Bangladesh. Discover our history, vision, mission, governance, and academic excellence.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F1F5FA]">
      <Navbar />
      <main className="flex-1 py-12 md:py-16">
        <div className="site-container">
          {/* Breadcrumb & Header */}
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
              <Link href="/" className="hover:text-[#02428D] transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#02428D]">About UAP</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-[#0A1E3A] font-heading tracking-tight mb-4">
              About University of Asia Pacific
            </h1>
            <p className="text-slate-600 max-w-3xl text-sm md:text-base leading-relaxed">
              Established in 1996 under the Private University Act 1992 by the University of Asia Pacific Foundation, UAP is committed to producing competent graduates equipped to meet 21st-century global challenges.
            </p>
          </div>

          {/* Grid Content */}
          <div className="grid lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 space-y-5">
              <h2 className="text-xl md:text-2xl font-bold text-[#0A1E3A] font-heading">
                Our Vision & Mission
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                The mission of the University of Asia Pacific is to provide high-quality education and research opportunities that enable graduates to lead purposeful careers, innovate in their respective fields, and contribute meaningfully to society and economic development.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#EBF3FC] border border-blue-100">
                  <h3 className="font-bold text-[#02428D] text-sm mb-1">Vision</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    To be recognized as a premier center of higher education and innovative research in South Asia.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF0E6] border border-orange-100">
                  <h3 className="font-bold text-[#FF6B2C] text-sm mb-1">Core Values</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Academic integrity, ethical leadership, social responsibility, inclusivity, and outcome-based learning.
                  </p>
                </div>
              </div>

              <h2 className="text-xl md:text-2xl font-bold text-[#0A1E3A] font-heading pt-4">
                Campus & Infrastructure
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                UAP operates from its own 10-storied purpose-built modern permanent campus at 74/A Green Road, Farmgate, in the central educational hub of Dhaka. The campus boasts cutting-edge specialized engineering and pharmaceutical labs, seismic design research facilities, a central auditorium, and modern digitized libraries.
              </p>
            </div>

            {/* Quick Facts Sidebar */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#0A1E3A] text-white rounded-3xl p-6 sm:p-8 shadow-xl">
                <span className="text-xs font-bold text-pink-400 uppercase tracking-wider block mb-2">Key Milestones</span>
                <h3 className="text-2xl font-extrabold font-heading mb-4">30 Years of Academic Excellence</h3>
                <ul className="space-y-3 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-[#BC2087] font-bold">✔</span>
                    <span>Approved by the Ministry of Education & University Grants Commission (UGC) of Bangladesh.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#BC2087] font-bold">✔</span>
                    <span>IEB Accredited engineering programs with Washington Accord recognition.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#BC2087] font-bold">✔</span>
                    <span>Pharmacy Council of Bangladesh (PCB) certified pharmacy degree.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#BC2087] font-bold">✔</span>
                    <span>Member of International Association of Universities (IAU) and ACU.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/90 text-center">
                <h4 className="font-bold text-[#0A1E3A] text-base mb-2">Want to Join UAP?</h4>
                <p className="text-xs text-slate-500 mb-4">
                  Admissions are open for undergraduate and graduate programs. Apply online today.
                </p>
                <Link
                  href="/#admissions"
                  className="inline-flex items-center gap-2 text-xs font-bold text-white px-6 py-2.5 rounded-full no-underline shadow-md"
                  style={{ background: "#02428D" }}
                >
                  Apply Online →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
