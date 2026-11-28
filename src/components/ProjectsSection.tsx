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
  services?: { name: string; mine?: boolean }[];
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
    services: [{ name: "Identity" }, { name: "Bookshop" }, { name: "Admin, my module", mine: true }],
    points: [
      "Library management application split into identity, bookshop, and admin services.",
      "Built the admin module with a dynamic dashboard and inventory management, then containerized the app with Docker and deployed it on Google Cloud Platform.",
    ],
    stack: ["Spring Boot", "Next.js", "PostgreSQL on Supabase", "Docker", "GCP"],
  },
];

function ProjectHeading({ project }: { project: Project }) {
  return (
    <div>
      <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
      <p className="mt-1.5 text-sm text-zinc-500">
        <span className="tabular-nums">{project.period}</span>, {project.role}
      </p>
      {project.outcome && <p className="mt-4 text-lg font-medium leading-snug tracking-tight">{project.outcome}</p>}
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed text-zinc-700 marker:text-zinc-400">
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {project.services && (
        <ul aria-label="Services" className="flex gap-1.5">
          {project.services.map((service) => (
            <li
              key={service.name}
              className={`flex-1 rounded-lg px-3 py-2.5 text-[13px] ${service.mine ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-600"}`}
            >
              {service.name}
            </li>
          ))}
        </ul>
      )}
      <p className="text-sm text-zinc-500">{project.stack.join(", ")}</p>
      <a
        href={project.link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex w-fit items-center gap-1 text-[15px] font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900"
      >
        {project.link.label}
        <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </a>
    </>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12">
          <SectionTitle>Things I&apos;ve built</SectionTitle>
        </div>

        <div className="flex flex-col gap-20 md:gap-24">
          {projects.map((project, i) => (
            <article key={project.name} className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-14">
              {/* The wide crop keeps SiNgawas's unfinished footer out of frame. */}
              <div className={`relative aspect-[11/6] overflow-hidden rounded-lg bg-zinc-100 ${i % 2 ? "md:order-2" : ""}`}>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 768px) 600px, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-col gap-4">
                <ProjectHeading project={project} />
                <ProjectDetails project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
