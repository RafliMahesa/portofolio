import type { TechKey } from "../lib/tech";

export const skillGroups: { label: string; skills: TechKey[] }[] = [
  { label: "Backend", skills: ["python", "django", "java", "springboot", "rust"] },
  { label: "Frontend", skills: ["react", "nextjs", "typescript", "javascript", "tailwind", "html", "css"] },
  { label: "Data", skills: ["postgresql", "sqlserver", "clickhouse", "snowflake", "supabase", "airflow"] },
  { label: "AI agents", skills: ["googleadk", "mcp", "ollama", "groq"] },
  { label: "Tools and practices", skills: ["docker", "googlecloud", "git", "github", "solid", "unittesting", "uml"] },
];
