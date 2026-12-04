import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Admissions & How to Apply | University of Asia Pacific (UAP)",
  description:
    "Explore UAP admission requirements, step-by-step application process, deadlines, tuition fees, and official admission notices.",
};

const admissionSteps = [
  {
    step: "01",
    title: "Choose Your Program",
    desc: "Browse UAP undergraduate and graduate degrees to select your preferred department and confirm eligibility criteria.",
  },
  {
    step: "02",
    title: "Complete Online Application",
    desc: "Fill out the digital application form, upload academic transcripts, photographs, and pay the application processing fee.",
  },
  {
    step: "03",
    title: "Admission Test & Interview",
    desc: "Appear for the scheduled written test or departmental interview as notified by the Admission Office.",
  },
  {
    step: "04",
    title: "Confirm Enrollment",
    desc: "Submit original documents for verification, complete semester tuition registration, and receive your UAP Student ID.",
  },
];

export default function AdmissionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F1F5FA]">
      <Navbar />
      <main className="flex-1 py-12 md:py-20">
        <div className="site-container">
          {/* Breadcrumb & Page Header */}
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
              <Link href="/" className="hover:text-[#02428D] transition-colors no-underline">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#02428D]">Admissions & How to Apply</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-3 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
              <span>●</span> Fall 2026 Admissions Open
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-[#0A1E3A] font-heading tracking-tight mb-4">
              Admissions & How to Apply
            </h1>
            <p className="text-slate-600 max-w-3xl text-sm md:text-base leading-relaxed mb-6">
              Everything you need to begin your studies at University of Asia Pacific—from
              eligibility requirements and application steps to deadlines, tuition fees, and
              admission notices.
            </p>

            {/* Clear cross-links to Academic Programs and Scholarships */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-white px-5 py-2.5 rounded-full no-underline transition-all shadow-sm hover:brightness-110"
                style={{ background: "#02428D" }}
              >
                <span>Explore Academic Programs</span>
                <span>→</span>
              </Link>
              <Link
                href="/scholarships"
                className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-[#02428D] bg-white border border-slate-200 hover:border-[#BC2087] hover:text-[#BC2087] px-5 py-2.5 rounded-full no-underline transition-all"
              >
                <span>Scholarships & Waivers</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* 1. Admission Requirements & 2. Application Steps */}
          <div className="grid lg:grid-cols-12 gap-6 mb-8">
            <section
              id="requirements"
              className="lg:col-span-5 bg-white rounded-3xl p-7 shadow-sm border border-slate-200/90"
            >
              <h2 className="text-xl font-bold text-[#0A1E3A] font-heading mb-4">
                Admission Requirements
              </h2>
              <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/70">
                  <h3 className="font-bold text-[#0A1E3A] text-sm mb-1">
                    Undergraduate Programs
                  </h3>
                  <p className="text-xs leading-relaxed">
                    Minimum GPA 2.50 in both SSC and HSC (or equivalent), or minimum GPA 2.00 in
                    either with combined GPA 6.00. O-Level/A-Level and Diploma holders are also
                    eligible per UGC guidelines.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/70">
                  <h3 className="font-bold text-[#0A1E3A] text-sm mb-1">
                    Graduate Programs
                  </h3>
                  <p className="text-xs leading-relaxed">
                    Recognized Bachelor&apos;s degree in a relevant discipline with minimum CGPA 2.50
                    (out of 4.00) or equivalent second class.
                  </p>
                </div>
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#02428D] hover:text-[#BC2087] transition-colors no-underline pt-1"
                >
                  Check program-specific degrees & departments →
                </Link>
              </div>
            </section>

            <section className="lg:col-span-7 bg-white rounded-3xl p-7 shadow-sm border border-slate-200/90">
              <h2 className="text-xl font-bold text-[#0A1E3A] font-heading mb-4">
                Application Steps
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {admissionSteps.map((item) => (
                  <div
                    key={item.step}
                    className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/70"
                  >
                    <span className="inline-block text-xs font-extrabold text-[#BC2087] mb-1">
                      STEP {item.step}
                    </span>
                    <h3 className="font-bold text-[#0A1E3A] text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* 3. Deadlines, Fees & Admission Notices */}
          <div className="grid md:grid-cols-3 gap-6">
            <section
              id="fees"
              className="bg-white rounded-3xl p-7 shadow-sm border border-slate-200/90"
            >
              <h2 className="text-lg font-bold text-[#0A1E3A] font-heading mb-3">
                Deadlines
              </h2>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex justify-between gap-2 pb-2 border-b border-slate-100">
                  <span className="font-semibold text-[#0A1E3A]">Online Application Closes</span>
                  <span>Fall 2026 Intake</span>
                </li>
                <li className="flex justify-between gap-2 pb-2 border-b border-slate-100">
                  <span className="font-semibold text-[#0A1E3A]">Admission Test</span>
                  <span>Scheduled Per Dept.</span>
                </li>
                <li className="flex justify-between gap-2">
                  <span className="font-semibold text-[#0A1E3A]">Orientation & Classes</span>
                  <span>As Per Academic Calendar</span>
                </li>
              </ul>
            </section>

            <section className="bg-white rounded-3xl p-7 shadow-sm border border-slate-200/90">
              <h2 className="text-lg font-bold text-[#0A1E3A] font-heading mb-3">
                Tuition & Fees
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Transparent per-credit tuition and semester registration fees with flexible payment
                installments and up to 100% merit-based waivers.
              </p>
              <Link
                href="/scholarships"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#02428D] hover:text-[#BC2087] transition-colors no-underline"
              >
                Explore Waivers & Scholarships →
              </Link>
            </section>

            <section
              id="notices"
              className="bg-white rounded-3xl p-7 shadow-sm border border-slate-200/90"
            >
              <h2 className="text-lg font-bold text-[#0A1E3A] font-heading mb-3">
                Admission Notices
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Download official admission circulars, test seat plans, and merit list publications
                from the Office of Admissions.
              </p>
              <Link
                href="/#news"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#02428D] hover:text-[#BC2087] transition-colors no-underline"
              >
                View Latest Admission Notices →
              </Link>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
