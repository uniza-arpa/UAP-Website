import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Academic Programs | University of Asia Pacific (UAP)",
  description:
    "Discover internationally accredited undergraduate and graduate degree programs and academic departments at University of Asia Pacific.",
};

const departments = [
  "Computer Science & Engineering (CSE)",
  "Civil Engineering (6-Yr BAETE Accredited)",
  "Electrical & Electronic Engineering (EEE)",
  "Architecture",
  "Pharmacy (OBE Certified)",
  "Business Administration (BBA / MBA)",
  "Law & Human Rights (LL.B. / LL.M.)",
  "English & Humanities",
];

export default function ProgramsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F1F5FA]">
      <Navbar />
      <main className="flex-1 py-12 md:py-20">
        <div className="site-container">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
              <Link href="/" className="hover:text-[#02428D] transition-colors no-underline">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#02428D]">Academic Programs</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-3 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
              <span>●</span> 20+ Degree Programs
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-[#0A1E3A] font-heading tracking-tight mb-4">
              Academic Programs
            </h1>
            <p className="text-slate-600 max-w-3xl text-sm md:text-base leading-relaxed mb-6">
              Discover internationally accredited undergraduate and graduate degrees across UAP&apos;s
              academic departments, engineered for industry leadership, technical excellence, and
              research breakthroughs.
            </p>

            {/* Clear links connecting Programs and Admissions */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-white px-5 py-2.5 rounded-full no-underline transition-all shadow-sm hover:brightness-110"
                style={{ background: "#BC2087" }}
              >
                <span>Admissions & How to Apply</span>
                <span>→</span>
              </Link>
              <Link
                href="/schools"
                className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-[#02428D] bg-white border border-slate-200 hover:border-[#02428D] px-5 py-2.5 rounded-full no-underline transition-all"
              >
                <span>Schools & Departments</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          <div
            id="departments"
            className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-200/90"
          >
            <h2 className="text-lg md:text-xl font-bold text-[#0A1E3A] font-heading mb-4">
              Degrees & Academic Departments
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {departments.map((dept) => (
                <div
                  key={dept}
                  className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/70 text-xs font-bold text-[#0A1E3A]"
                >
                  {dept}
                </div>
              ))}
            </div>
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-600">
                Ready to start your application? Check eligibility criteria, fees, and deadlines.
              </p>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#02428D] hover:text-[#BC2087] transition-colors no-underline"
              >
                Go to Admissions & How to Apply →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
