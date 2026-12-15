import Sidebar from "../components/Sidebar";
import HeroSection from "../components/HeroSection";
import ExperienceSection from "../components/ExperienceSection";
import ProjectsSection from "../components/ProjectsSection";
import SkillsSection from "../components/SkillsSection";
import TechSprite from "../components/TechSprite";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-surface"
      >
        Skip to content
      </a>
      <TechSprite />
      <div className="flex flex-col min-[900px]:flex-row">
        <Sidebar />
        <main id="main" className="min-w-0 flex-1 border-line min-[900px]:border-l">
          <HeroSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
      </div>
    </>
  );
}
