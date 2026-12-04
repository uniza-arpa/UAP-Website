import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "News & Events | University of Asia Pacific (UAP)",
  description:
    "Latest campus news, achievements, conferences, and events at University of Asia Pacific.",
};

const allNews = [
  {
    id: 1,
    date: "11 November 2026",
    image: "/uap-news-shastho-shokhi.jpg",
    title: "UAP PROJECT 'SHASTHO SHOKHI' SECURES PLACE AMONG TOP 20 AT BANGLADESH AI BUSINESS SUMMIT 2026",
    category: "AI & Innovation",
  },
  {
    id: 2,
    date: "10 November 2026",
    image: "/uap-news-basketball.jpg",
    title: "UAP FORMS CENTRAL BASKETBALL TEAM FOLLOWING A THREE-DAY SELECTION CAMP",
    category: "Sports & Athletics",
  },
  {
    id: 3,
    date: "10 November 2026",
    image: "/uap-news-adblitz.jpg",
    title: "UAP HOSTED GRAND FINALE OF YC BANGLADESH PRESENTS ADBLITZ SEASON 9, ORGANIZED BY INGENIOUS MARKETING CLUB (IMC)",
    category: "Club & Campus Life",
  },
  {
    id: 4,
    date: "04 November 2026",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80",
    title: "DEPARTMENT OF CIVIL ENGINEERING RECEIVES 6-YEAR BAETE WASHINGTON ACCORD RE-ACCREDITATION",
    category: "Accreditation",
  },
  {
    id: 5,
    date: "28 October 2026",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=700&q=80",
    title: "UAP PHARMACY RESEARCHERS PUBLISH GROUNDBREAKING STUDY IN INTERNATIONAL JOURNAL OF PHARMACEUTICS",
    category: "Research",
  },
];

export default function NewsPage() {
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
              <span className="text-[#02428D]">News & Events</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-3 bg-[#BC2087]/10 text-[#BC2087] text-xs font-bold tracking-wider uppercase">
              <span>●</span> Updates & Announcements
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-[#0A1E3A] font-heading tracking-tight mb-4">
              News & Events
            </h1>
            <p className="text-slate-600 max-w-3xl text-sm md:text-base leading-relaxed">
              Stay updated with campus milestones, research breakthroughs, competitions, and
              student events at University of Asia Pacific.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allNews.map((news) => (
              <div
                key={news.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-[210px] w-full overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                    <span>{news.date}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <h2 className="font-bold text-xs sm:text-[13px] leading-relaxed text-[#0A1E3A] uppercase tracking-wide group-hover:text-[#02428D] transition-colors mb-4">
                    {news.title}
                  </h2>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-500">{news.category}</span>
                    <span className="text-xs font-extrabold tracking-wider text-[#BC2087] uppercase">
                      READ MORE →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
