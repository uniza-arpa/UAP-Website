import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface PlaceholderPageProps {
  title: string;
  breadcrumb: string;
  description: string;
  badge?: string;
}

export default function PlaceholderPage({
  title,
  breadcrumb,
  description,
  badge = "Coming Soon",
}: PlaceholderPageProps) {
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
              <span className="text-[#02428D]">{breadcrumb}</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-3 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
              <span>●</span> {badge}
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-[#0A1E3A] font-heading tracking-tight mb-4">
              {title}
            </h1>
            <p className="text-slate-600 max-w-3xl text-sm md:text-base leading-relaxed">
              {description}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-200/90 max-w-3xl">
            <h2 className="text-lg md:text-xl font-bold text-[#0A1E3A] font-heading mb-2">
              Page Under Development
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Detailed information, resources, and interactive guides for{" "}
              <span className="font-semibold text-[#0A1E3A]">{title}</span> are currently being
              prepared.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-white px-5 py-2.5 rounded-full no-underline transition-all shadow-sm hover:brightness-110"
              style={{ background: "#02428D" }}
            >
              <span>← Back to Homepage</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
