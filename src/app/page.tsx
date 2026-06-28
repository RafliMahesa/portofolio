import BackgroundStars from "../components/BackgroundStars";
import HeroSection from "../components/HeroSection";
import ExperienceCarousel from "../components/ExperienceCarousel";
import ContactSection from "../components/ContactSection";
import TechStackSection from "../components/SkillsSection";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white selection:bg-cyan-500 selection:text-slate-900">
      <BackgroundStars />

      <div className="relative z-10">
        <HeroSection />
        <ExperienceCarousel />
        <TechStackSection />
        <ContactSection />
      </div>
    </main>
  );
}