import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

type Organization = {
  name: string;
  kind: string;
  period: string;
  roles: { title: string; period: string; points: string[]; stack: string[] }[];
};

// Roles are listed newest first within each organization.
const organizations: Organization[] = [
  {
    name: "Otoritas Jasa Keuangan (OJK)",
    kind: "Industry internship",
    period: "Jul – Nov 2025",
    roles: [
      {
        title: "Data Engineer Intern",
        period: "Jul 2025 – Nov 2025",
        points: [
          "Developed a CSV importing system with automated metadata extraction using LLM models (Groq & Ollama) to analyze multi-row headers, infer column semantics, and recommend SQL data types.",
          "Designed a Django-based web interface for file upload, preview, and verification to keep the import flow smooth for users.",
        ],
        stack: ["Python", "Django", "Groq", "Ollama", "SQL Server"],
      },
    ],
  },
  {
    name: "Faculty of Computer Science, Universitas Indonesia",
    kind: "Teaching assistant, five courses",
    period: "Aug 2024 – Jun 2026",
    roles: [
      {
        title: "Systems Programming",
        period: "Jan 2026 – Jun 2026",
        points: ["Taught the Rust programming language and systems-level programming concepts."],
        stack: ["Rust"],
      },
      {
        title: "Programming Foundations 2",
        period: "Jan 2026 – Jun 2026",
        points: ["Guided students through Java fundamentals and unit testing principles."],
        stack: ["Java", "Unit Testing"],
      },
      {
        title: "Software Engineering",
        period: "Jul 2025 – Jan 2026",
        points: [
          "Guided students in hands-on system modeling with UML (Use Case, Class, and Sequence Diagrams), Data Flow Diagrams (DFD), and Business Process Model and Notation (BPMN).",
          "Evaluated individual and group case-study projects with rubrics for structural modeling, behavioral modeling, and software verification.",
        ],
        stack: ["UML", "DFD", "BPMN"],
      },
      {
        title: "Advanced Programming",
        period: "Jan 2025 – Jun 2025",
        points: [
          "Mentored 20+ undergraduate students in enterprise-grade software engineering practices, including SOLID principles, RESTful API design, and software design patterns.",
          "Covered test-driven development, CI/CD, and design patterns through hands-on course modules.",
        ],
        stack: ["Java", "Spring Boot", "Docker", "GCP"],
      },
      {
        title: "Programming Foundations 1",
        period: "Aug 2024 – Jan 2025",
        points: [
          "Supervised laboratory sessions, guiding students through fundamental programming concepts in Python.",
          "Graded assignments for 14 students with timely, accurate feedback to support their progress.",
        ],
        stack: ["Python"],
      },
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-zinc-200">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <Reveal className="mb-12">
          <SectionTitle>Where I&apos;ve worked and taught</SectionTitle>
        </Reveal>

        <div className="flex flex-col gap-4">
          {organizations.map((org) => (
            <Reveal key={org.name}>
              <article className="grid gap-6 rounded-2xl bg-zinc-50 p-6 md:grid-cols-[260px_1fr] md:gap-12 md:p-8">
                <header className="md:sticky md:top-24 md:self-start">
                  <h3 className="text-lg font-semibold leading-snug tracking-tight">{org.name}</h3>
                  <p className="mt-2 text-sm font-medium text-zinc-700">{org.kind}</p>
                  <p className="mt-0.5 text-sm tabular-nums text-zinc-500">{org.period}</p>
                </header>

                <ol className="flex flex-col gap-8">
                  {org.roles.map((role) => (
                    <li key={role.title} className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h4 className="font-semibold">{role.title}</h4>
                        <span className="text-sm tabular-nums text-zinc-500">{role.period}</span>
                      </div>
                      <ul className="flex max-w-[68ch] list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed text-zinc-700 marker:text-zinc-400">
                        {role.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <ul aria-label="Tech stack" className="flex flex-wrap gap-1.5">
                        {role.stack.map((tech) => (
                          <li key={tech} className="rounded-md bg-white px-2 py-0.5 text-[13px] text-zinc-600">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
