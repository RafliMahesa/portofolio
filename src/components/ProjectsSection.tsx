import Image from "next/image";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

type Project = {
  name: string;
  period: string;
  role: string;
  image: string;
  imageAlt: string;
  link: { href: string; label: string };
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
    stack: ["Spring Boot", "Next.js", "PostgreSQL", "Docker", "GCP"],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-zinc-200">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <Reveal className="mb-14">
          <SectionTitle>Things I&apos;ve built</SectionTitle>
        </Reveal>

        <div className="flex flex-col gap-20 md:gap-24">
          {projects.map((project, i) => (
            <Reveal key={project.name}>
              <article className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-14">
                <div
                  className={`relative aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100 ${i % 2 ? "md:order-2" : ""}`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex flex-col gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
                    <p className="mt-1.5 text-sm text-zinc-500">
                      <span className="tabular-nums">{project.period}</span>, {project.role}
                    </p>
                  </div>
                  <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed text-zinc-700 marker:text-zinc-400">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul aria-label="Tech stack" className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li key={tech} className="rounded-md bg-zinc-100 px-2 py-0.5 text-[13px] text-zinc-600">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-fit items-center gap-1 text-[15px] font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900"
                  >
                    {project.link.label}
                    <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
