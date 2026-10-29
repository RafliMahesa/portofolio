import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiPython,
  SiDjango,
  SiSpringboot,
  SiPostgresql,
  SiSupabase,
  SiSnowflake,
  SiClickhouse,
  SiApacheairflow,
  SiDocker,
  SiGooglecloud,
  SiGit,
  SiGithub,
  SiRust,
} from "react-icons/si";
import {
  FaJava,
  FaBrain,
  FaCode,
  FaVial,
  FaProjectDiagram,
  FaDatabase,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

type SkillCategory = {
  label: string;
  description: string;
  skills: {
    name: string;
    icon: IconType;
  }[];
};

const categories: SkillCategory[] = [
  {
    label: "Frontend",
    description:
      "Interfaces, responsive layouts, and modern web application experiences.",
    skills: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss3 },
    ],
  },
  {
    label: "Backend",
    description:
      "Application logic, APIs, data processing, and backend service development.",
    skills: [
      { name: "Python", icon: SiPython },
      { name: "Django", icon: SiDjango },
      { name: "Java", icon: FaJava },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Rust", icon: SiRust },
      { name: "Groq", icon: FaBrain },
      { name: "Ollama", icon: FaBrain },
    ],
  },
  {
    label: "Data",
    description:
      "Relational and analytical databases, cloud warehouses, and pipeline orchestration.",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "SQL Server", icon: FaDatabase },
      { name: "Supabase", icon: SiSupabase },
      { name: "Snowflake", icon: SiSnowflake },
      { name: "ClickHouse", icon: SiClickhouse },
      { name: "Airflow", icon: SiApacheairflow },
    ],
  },
  {
    label: "Tools & Practices",
    description:
      "Tools, workflows, testing practices, and software engineering fundamentals I have worked with.",
    skills: [
      { name: "Docker", icon: SiDocker },
      { name: "Google Cloud", icon: SiGooglecloud },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "SOLID", icon: FaCode },
      { name: "Unit Testing", icon: FaVial },
      { name: "UML", icon: FaProjectDiagram },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <SectionTitle>Technical toolkit</SectionTitle>
          <p className="max-w-[42ch] leading-relaxed text-zinc-700">
            Technologies and practices I have worked with through internships,
            teaching, and projects.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category, i) => (
            <Reveal key={category.label} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-6 md:p-7">
                <h3 className="font-semibold">{category.label}</h3>
                <p className="text-sm leading-relaxed text-zinc-500">{category.description}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {category.skills.map(({ name, icon: Icon }) => (
                    <li
                      key={name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-[13px] text-zinc-700"
                    >
                      <Icon className="text-sm text-zinc-500" aria-hidden="true" />
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
