import { getImageProps } from "next/image";
import { organizations } from "../../data/experience";
import { projects } from "../../data/projects";
import { toId } from "../../lib/toId";
import type { Places } from "./landmarks";

const optimized = (src: string, width: number, height: number) => getImageProps({ src, alt: "", width, height }).props.src;

const listNames = (items: { name: string }[]) => items.map(({ name }) => name).join(", ");

// Each organization is a building and each project is a screen. New entries show up on the planet on their own.
export const places: Places = {
  offices: organizations.map(({ name, kind, period, logo }) => ({
    id: toId(name),
    label: name,
    note: `${kind}, ${period}`,
    logo: { src: optimized(logo.src, 128, Math.round((128 * logo.height) / logo.width)), tile: logo.tile },
  })),
  screens: projects.map(({ name, detail, image }) => ({ id: toId(name), label: name, note: detail, image: optimized(image, 320, 175) })),
  skills: { id: "skills", label: "Skills", note: "Backend, frontend, data, AI agents, and tools" },
  contact: { id: "contact", label: "Contact", note: "Email, LinkedIn, GitHub, Medium, and CV" },
  stops: [
    { id: "experience", label: "Experience", note: listNames(organizations) },
    { id: "projects", label: "Projects", note: listNames(projects) },
    { id: "skills", label: "Skills", note: "Backend, frontend, data, AI agents, and tools" },
    { id: "contact", label: "Contact", note: "Email, LinkedIn, GitHub, Medium, and CV" },
  ],
  home: { id: "home", label: "Muhammad Rafli Mahesa", note: "Data Engineer and Software Engineer" },
};
