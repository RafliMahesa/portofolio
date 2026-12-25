import Image from "next/image";
import type { Project } from "../data/projects";
import { toId } from "../lib/toId";
import ArrowUpRight from "./ArrowUpRight";
import PointList from "./PointList";
import Stack from "./Stack";

type ProjectCardProps = {
  project: Project;
  // Rows alternate: the image swaps sides, and always comes first once the row wraps on small screens.
  flipped: boolean;
  separated: boolean;
};

export default function ProjectCard({ project, flipped, separated }: ProjectCardProps) {
  return (
    <article
      id={toId(project.name)}
      className={`reveal flex scroll-mt-10 flex-wrap items-center gap-x-14 gap-y-6 ${separated ? "border-t border-line pt-14" : ""} ${
        flipped ? "flex-row-reverse" : ""
      }`}
    >
      <div className="media relative aspect-[11/6] min-w-0 flex-[1_1_25rem] overflow-hidden rounded border border-line bg-media">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 900px) 480px, 100vw"
          className="object-cover object-top dark:brightness-90"
        />
      </div>

      <div className="min-w-0 flex-[1_1_22.5rem]">
        <h3 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.02em] min-[900px]:text-[2.5rem]">{project.name}</h3>
        <p className="mt-3 text-xl leading-normal text-muted">{project.detail}</p>
        <PointList points={project.points} className="mt-6 gap-3.5 text-xl leading-[1.5] min-[900px]:text-[1.375rem] min-[900px]:leading-[1.45]" />
        <Stack items={project.stack} className="mt-6" />
        <a
          href={project.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-7 inline-flex items-center gap-2 text-[1.375rem] font-medium underline underline-offset-[6px] transition-colors duration-300 hover:text-accent"
        >
          {project.link.label}
          <ArrowUpRight />
        </a>
      </div>
    </article>
  );
}
