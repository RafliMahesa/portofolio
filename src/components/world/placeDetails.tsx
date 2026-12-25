import type { ReactNode } from "react";
import { contactLinks } from "../../data/contact";
import { organizations } from "../../data/experience";
import { projects } from "../../data/projects";
import { toId } from "../../lib/toId";
import ContactRow from "../ContactRow";
import OrganizationEntry from "../OrganizationEntry";
import ProjectCard from "../ProjectCard";
import SkillGroups from "../SkillGroups";

const jobs = organizations.map((org) => <OrganizationEntry key={org.name} organization={org} />);
const work = projects.map((project, i) => <ProjectCard key={project.name} project={project} flipped={false} separated={i > 0} />);

/** What the pop-up shows for each place on the planet. The same components as the page, so the two never differ. */
export const placeDetails: Record<string, ReactNode> = {
  ...Object.fromEntries(organizations.map(({ name }, i) => [toId(name), jobs[i]])),
  ...Object.fromEntries(projects.map((project) => [toId(project.name), <ProjectCard key={project.name} project={project} flipped={false} separated={false} />])),
  experience: jobs,
  projects: <div className="flex flex-col gap-14">{work}</div>,
  skills: <SkillGroups />,
  contact: (
    <ul>
      {contactLinks.map((link) => (
        <ContactRow key={link.label} link={link} />
      ))}
    </ul>
  ),
};
