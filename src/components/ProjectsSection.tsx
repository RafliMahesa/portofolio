import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import SectionTitle from "./SectionTitle";
import SkyGap from "./world/SkyGap";

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-line pb-16 section-x min-[900px]:py-24">
      <SkyGap />
      <SectionTitle>Things I&apos;ve built</SectionTitle>

      <div className="flex flex-col gap-14">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} flipped={i % 2 === 1} separated={i > 0} />
        ))}
      </div>
    </section>
  );
}
