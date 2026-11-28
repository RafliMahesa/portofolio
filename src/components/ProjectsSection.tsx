import Image from "next/image";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import SectionTitle from "./SectionTitle";

type Project = {
  name: string;
  period: string;
  role: string;
  image: string;
  imageAlt: string;
  link: { href: string; label: string };
  outcome?: string;
  points: string[];
  stack: string[];
};

const projects: Project[] = [
  {
    name: "SiNgawas",
    period: "Jan 2025 – Jun 2025",
    role: "full-stack developer in a 7-member agile team",
    image: "/projects/singawas.png",
    imageAlt: "SiNgawas landing page inviting students to register as exam proctors",
    link: { href: "https://singawas.cs.ui.ac.id", label: "singawas.cs.ui.ac.id" },
    outcome: "Now in real use at the faculty, replacing manual, spreadsheet-based proctor registration.",
    points: [
      "Exam proctoring web app for the Faculty of Computer Science UI, built to improve exam integrity and make proctor registration and management efficient.",
      "Designed REST API endpoints and frontend UI, and helped deploy the application for its launch.",
    ],
    stack: ["Django", "React", "SQLite", "Docker", "Nginx", "Gunicorn"],
  },
  {
    name: "MoviVerse",
    period: "Sep 2024 – Dec 2024",
    role: "backend developer, group project",
    image: "/projects/moviverse.png",
    imageAlt: "MoviVerse home screen set in a starry cinema hall",
    link: { href: "https://github.com/Nama-Kelompok/MoviVerse", label: "GitHub repository" },
    points: [
      "Django web application for in-depth film exploration using graph data sourced from Wikidata and Kaggle.",
      "Engineered the backend to process RDF graph data with SPARQL, enabling semantic search and relationship discovery between films.",
    ],
    stack: ["Django", "Python", "RDF", "SPARQL"],
  },
  {
    name: "PustakaOne",
    period: "Feb 2024 – May 2024",
    role: "lead of the admin module, group project",
    image: "/projects/pustakaone.png",
    imageAlt: "PustakaOne bookstore home page with recommended books",
    link: { href: "https://github.com/PustakaOne", label: "GitHub organization" },
    points: [
      "Library management application split into identity, bookshop, and admin services.",
      "Built the admin module with a dynamic dashboard and inventory management, then containerized the app with Docker and deployed it on Google Cloud Platform.",
    ],
    stack: ["Spring Boot", "Next.js", "PostgreSQL on Supabase", "Docker", "GCP"],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-zinc-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-20 md:gap-24 md:py-28">
        <SectionTitle>Things I&apos;ve built</SectionTitle>

        {projects.map((project, i) => (
          // Image and text swap sides every row; once they wrap on small screens the image always comes first.
          <article
            key={project.name}
            className={`flex flex-wrap items-center gap-x-14 gap-y-8 ${i % 2 ? "flex-row-reverse" : ""}`}
          >
            {/* The wide crop keeps SiNgawas's unfinished footer out of frame. */}
            <div className="relative aspect-[11/6] min-w-0 flex-[1_1_460px] overflow-hidden rounded border border-zinc-200 bg-zinc-100">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-4">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
                <p className="mt-1.5 text-[15px] text-zinc-500">
                  <span className="tabular-nums">{project.period}</span>, {project.role}
                </p>
              </div>
              {project.outcome && <p className="text-[15px] leading-[1.6] text-zinc-900">{project.outcome}</p>}
              <ul className="flex list-disc flex-col gap-2 pl-[18px] text-[15px] leading-[1.6] text-zinc-700 marker:text-zinc-400">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="text-sm text-zinc-500">{project.stack.join(", ")}</p>
              <a
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-1.5 text-[15px] text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900"
              >
                {project.link.label}
                <ArrowUpRightIcon className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
