import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import NewsSection from "./components/NewsSection";
import AccreditationSection from "./components/AccreditationSection";
import ResourcesSection from "./components/ResourcesSection";
import AdmissionCTA from "./components/AdmissionCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <NewsSection />
        <AccreditationSection />
        <ResourcesSection />
        <AdmissionCTA />
      </main>
      <Footer />
    </div>
  );
}
