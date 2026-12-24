import type { TechKey } from "../lib/tech";
import type { Point } from "./point";

export type Role = { title: string; period: string; points: Point[]; stack: TechKey[] };

export type Organization = {
  name: string;
  kind: string;
  period: string;
  // tile: draw the logo on a dark square, for marks that are light on transparent.
  logo: { src: string; width: number; height: number; tile?: boolean };
  roles: Role[];
};

// Roles are listed newest first within each organization.
export const organizations: Organization[] = [
  {
    name: "Paragon Technology and Innovation",
    kind: "Industry internship",
    period: "Aug 2026 to now",
    logo: { src: "/logos/paragon.png", width: 208, height: 180 },
    roles: [
      {
        title: "Data Engineer",
        period: "Aug 2026 to now",
        points: [
          ["Built ETL pipelines", " that move data from Snowflake to ClickHouse with Airflow."],
          ["Built features for the internal analytics assistant", ", including chat memory, access per division, and usage and cost tracking."],
          ["Built the MCP server", " that lets Claude and other platforms list and ask the analytics agents, with Microsoft sign-in."],
          ["Set table guardrails for each agent", ", so it only queries what it should."],
        ],
        stack: ["python", "airflow", "snowflake", "clickhouse", "postgresql", "googleadk", "mcp", "nextjs"],
      },
    ],
  },
  {
    name: "Otoritas Jasa Keuangan",
    kind: "Industry internship",
    period: "Jul to Nov 2025",
    logo: { src: "/logos/ojk.png", width: 600, height: 261 },
    roles: [
      {
        title: "Data Engineer",
        period: "Jul 2025 to Nov 2025",
        points: [
          ["Developed a CSV importing system", " with automated metadata extraction using LLM models (Groq and Ollama) to analyze multi-row headers, infer column semantics, and recommend SQL data types."],
          ["Designed a Django-based web interface", " for file upload, preview, and verification to keep the import flow smooth for users."],
        ],
        stack: ["python", "django", "groq", "ollama", "sqlserver"],
      },
    ],
  },
  {
    name: "Universitas Indonesia",
    kind: "Teaching assistant, five courses",
    period: "Aug 2024 to Jun 2026",
    logo: { src: "/logos/universitas-indonesia.png", width: 255, height: 256, tile: true },
    roles: [
      {
        title: "Systems Programming",
        period: "Jan 2026 to Jun 2026",
        points: [["Taught the Rust programming language", " and systems-level programming concepts."]],
        stack: ["rust"],
      },
      {
        title: "Programming Foundations 2",
        period: "Jan 2026 to Jun 2026",
        points: [["Guided students through Java fundamentals", " and unit testing principles."]],
        stack: ["java", "unittesting"],
      },
      {
        title: "Software Engineering",
        period: "Jul 2025 to Jan 2026",
        points: [
          ["Guided students in hands-on system modeling", " with UML (Use Case, Class, and Sequence Diagrams), Data Flow Diagrams (DFD), and Business Process Model and Notation (BPMN)."],
          ["Evaluated individual and group case-study projects", " with rubrics for structural modeling, behavioral modeling, and software verification."],
        ],
        stack: ["uml", "dfd", "bpmn"],
      },
      {
        title: "Advanced Programming",
        period: "Jan 2025 to Jun 2025",
        points: [
          ["Mentored 20+ undergraduate students", " in enterprise-grade software engineering practices, including SOLID principles, RESTful API design, and software design patterns."],
          ["Covered test-driven development, CI/CD, and design patterns", " through hands-on course modules."],
        ],
        stack: ["java", "springboot", "docker", "googlecloud"],
      },
      {
        title: "Programming Foundations 1",
        period: "Aug 2024 to Jan 2025",
        points: [
          ["Supervised laboratory sessions", ", guiding students through fundamental programming concepts in Python."],
          ["Graded assignments for 14 students", " with timely, accurate feedback to support their progress."],
        ],
        stack: ["python"],
      },
    ],
  },
];
