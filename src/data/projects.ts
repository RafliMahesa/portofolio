import type { TechKey } from "../lib/tech";
import type { Point } from "./point";

export type Project = {
  name: string;
  detail: string;
  image: string;
  imageAlt: string;
  points: Point[];
  stack: TechKey[];
  link: { href: string; label: string };
};

export const projects: Project[] = [
  {
    name: "SiNgawas",
    detail: "Jan 2025 to Jun 2025, full-stack developer in a 7-member team",
    image: "/projects/singawas.png",
    imageAlt: "SiNgawas landing page inviting students to register as exam proctors",
    points: [
      ["Used by the faculty", " to register exam proctors, replacing spreadsheets."],
      ["Built the REST APIs and frontend", ", and helped deploy it."],
    ],
    stack: ["django", "react", "sqlite", "docker", "nginx", "gunicorn"],
    link: { href: "https://singawas.cs.ui.ac.id", label: "singawas.cs.ui.ac.id" },
  },
  {
    name: "MoviVerse",
    detail: "Sep 2024 to Dec 2024, backend developer, group project",
    image: "/projects/moviverse.png",
    imageAlt: "MoviVerse home screen set in a starry cinema hall",
    points: [
      ["Search films", " and see how they connect, using graph data from Wikidata and Kaggle."],
      ["Built the movie detail page", " in Django, querying the data with SPARQL and linking cast to Wikidata."],
    ],
    stack: ["django", "python", "rdf", "sparql"],
    link: { href: "https://github.com/Nama-Kelompok/MoviVerse", label: "GitHub repository" },
  },
  {
    name: "PustakaOne",
    detail: "Feb 2024 to May 2024, lead of the admin module, group project",
    image: "/projects/pustakaone.png",
    imageAlt: "PustakaOne bookstore home page with recommended books",
    points: [
      ["An online bookstore", " split into identity, bookshop, and admin services."],
      ["Led the admin module", " with a dashboard and inventory, and deployed it with Docker on Google Cloud."],
    ],
    stack: ["springboot", "nextjs", "postgresql", "supabase", "docker", "googlecloud"],
    link: { href: "https://github.com/PustakaOne", label: "GitHub organization" },
  },
  {
    name: "This website",
    detail: "Personal project",
    image: "/projects/portfolio-planet.png",
    imageAlt: "Home screen of this portfolio website with the headline Data Engineer and Software Engineer next to a small 3D planet",
    points: [
      ["Personal portfolio", " on a 3D planet you can walk on, built with Next.js, Tailwind CSS, and Three.js."],
      ["Deploys from GitHub", ", and also runs in Docker."],
    ],
    stack: ["nextjs", "typescript", "tailwind", "docker"],
    link: { href: "https://github.com/RafliMahesa/portofolio", label: "GitHub repository" },
  },
];
