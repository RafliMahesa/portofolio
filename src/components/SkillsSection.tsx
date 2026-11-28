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
    <section id="skills" className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12">
          <SectionTitle>Skills</SectionTitle>
        </div>

        <div className="border-b border-zinc-200">
          {categories.map((category) => (
            <div key={category.label} className="flex flex-wrap gap-x-6 gap-y-4 border-t border-zinc-200 py-6">
              <h3 className="flex-[0_0_240px] font-semibold leading-6">{category.label}</h3>
              <ul className="flex min-w-0 flex-[999_1_480px] flex-wrap gap-x-8 gap-y-4">
                {category.skills.map(({ name, icon: Icon }) => (
                  <li key={name} className="inline-flex items-center gap-2.5 text-[15px] leading-6 text-zinc-700">
                    <Icon className="size-5 shrink-0 text-zinc-600" aria-hidden="true" />
                    {name}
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
