import { organizations } from "../data/experience";
import { toId } from "../lib/toId";
import OrganizationEntry from "./OrganizationEntry";
import SectionTitle from "./SectionTitle";

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-line pb-4 section-x min-[900px]:py-24">
      <div className="sky-gap" />
      <SectionTitle>Experience</SectionTitle>

      <div className="@container">
        {organizations.map((org) => (
          <OrganizationEntry key={org.name} id={toId(org.name)} organization={org} />
        ))}
      </div>
    </section>
  );
}
