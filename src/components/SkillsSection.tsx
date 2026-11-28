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
  SiOllama,
  SiGoogle,
} from "react-icons/si";
import { FaJava, FaBolt, FaPlug, FaCode, FaVial, FaProjectDiagram, FaDatabase } from "react-icons/fa";
import type { IconType } from "react-icons";
import SectionTitle from "./SectionTitle";

const categories: { label: string; skills: { name: string; icon: IconType }[] }[] = [
  {
    label: "Backend",
    skills: [
      { name: "Python", icon: SiPython },
      { name: "Django", icon: SiDjango },
      { name: "Java", icon: FaJava },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Rust", icon: SiRust },
    ],
  },
  {
    label: "AI agents",
    skills: [
      { name: "Google ADK", icon: SiGoogle },
      { name: "MCP", icon: FaPlug },
      { name: "Ollama", icon: SiOllama },
      { name: "Groq", icon: FaBolt },
    ],
  },
  {
    label: "Data",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "SQL Server", icon: FaDatabase },
      { name: "ClickHouse", icon: SiClickhouse },
      { name: "Snowflake", icon: SiSnowflake },
      { name: "Supabase", icon: SiSupabase },
      { name: "Airflow", icon: SiApacheairflow },
    ],
  },
  {
    label: "Frontend",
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
    label: "Tools & practices",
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
    <section id="skills" className="bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <SectionTitle>Technical toolkit</SectionTitle>
          <p className="max-w-[42ch] leading-relaxed text-zinc-700">
            Technologies and practices I have worked with through internships,
            teaching, and projects.
          </p>
        </div>

        <div className="flex flex-col gap-10 md:gap-8">
          {categories.map((category) => (
            <div key={category.label} className="grid gap-4 md:grid-cols-[11rem_1fr]">
              <h3 className="font-semibold md:pt-4">{category.label}</h3>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
                {category.skills.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="group flex aspect-[6/5] flex-col justify-between rounded-lg bg-white p-3.5 transition-colors hover:bg-zinc-900"
                  >
                    <Icon className="text-[26px] text-zinc-700 transition-colors group-hover:text-white" aria-hidden="true" />
                    <span className="text-[13px] leading-tight text-zinc-700 transition-colors group-hover:text-white">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
