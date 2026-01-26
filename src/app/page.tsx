import HeroSection from "../components/HeroSection";
import ExperienceCarousel from "../components/ExperienceCarousel";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <main className="bg-slate-950 text-white selection:bg-cyan-500 selection:text-slate-900 overflow-x-hidden">
      
      <HeroSection />
      <ExperienceCarousel />
      <ContactSection />

    </main>
  );
}