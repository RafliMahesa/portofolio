"use client";

import { useState } from "react";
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
    label: "Database",
    description:
      "Relational databases, cloud-backed storage, and structured data systems.",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Supabase", icon: SiSupabase },
      { name: "SQL Server", icon: FaDatabase },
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
  const [activeTab, setActiveTab] = useState(categories[0].label);

  const activeCategory =
    categories.find((category) => category.label === activeTab) ??
    categories[0];

  return (
    <section
      id="skills"
      className="relative -mt-px overflow-hidden px-6 pt-14 pb-20"
    >
      {/* Background */}
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Skills
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Technical{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-cyan-500 bg-clip-text text-transparent">
              Toolkit
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
            Technologies and practices I have worked with 
            through internships, teaching, and projects.
          </p>
        </div>

        {/* Tabs */}
        <div className="mx-auto mb-10 flex w-full max-w-2xl items-center overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70 p-2 backdrop-blur-xl md:w-fit md:max-w-none">
          {categories.map((category) => {
            const isActive = activeTab === category.label;

            return (
              <button
                key={category.label}
                onClick={() => setActiveTab(category.label)}
                className={`shrink-0 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all md:px-6 ${
                  isActive
                    ? "bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.6fr]">
          {/* Active category info */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7 backdrop-blur-xl">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <FaCode className="text-xl" />
            </div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
              Current Category
            </p>

            <h3 className="text-2xl font-bold text-white">
              {activeCategory.label}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {activeCategory.description}
            </p>

            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
              <p className="text-sm text-slate-500">Total tools</p>
              <p className="mt-1 text-4xl font-bold text-cyan-300">
                {activeCategory.skills.length}
              </p>
            </div>
          </div>

          {/* Skill cards */}
          <div className="grid auto-rows-min gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {activeCategory.skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.name}
                  className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900 hover:shadow-xl hover:shadow-cyan-500/10"
                >
                  <div className="absolute inset-y-0 left-0 w-1 bg-cyan-400/0 transition group-hover:bg-cyan-400" />

                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/70 text-slate-300 transition group-hover:border-cyan-400/50 group-hover:text-cyan-300">
                      <Icon className="text-2xl" />
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-200 transition group-hover:text-white">
                        {skill.name}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        {activeCategory.label}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}