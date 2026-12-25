import { projects } from "../data/projects";
import { toId } from "../lib/toId";
import ProjectCard from "./ProjectCard";
import SectionTitle from "./SectionTitle";

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-line pb-4 section-x min-[900px]:py-24">
      <div className="sky-gap" />
      <SectionTitle>Things I&apos;ve built</SectionTitle>

      <div className="flex flex-col gap-14">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} id={toId(project.name)} project={project} flipped={i % 2 === 1} separated={i > 0} />
        ))}
      </div>
    </section>
  );
}
