import Image from "next/image";
import type { Project } from "../data/projects";
import ArrowUpRight from "./ArrowUpRight";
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
      className={`reveal flex flex-wrap items-center gap-x-14 gap-y-8 ${separated ? "border-t border-line pt-14" : ""} ${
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
        <h3 className="text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.02em]">{project.name}</h3>
        <p className="mt-3 text-xl leading-normal text-muted">{project.detail}</p>
        <ul className="mt-6 flex list-disc flex-col gap-3.5 pl-6 text-[1.375rem] leading-[1.45]">
          {project.points.map(([lead, rest]) => (
            <li key={lead}>
              <strong className="font-semibold">{lead}</strong>
              {rest}
            </li>
          ))}
        </ul>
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
