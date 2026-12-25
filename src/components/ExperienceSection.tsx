import { organizations } from "../data/experience";
import { toId } from "../lib/toId";
import OrgLogo from "./OrgLogo";
import { CollapsedRole, OpenRole } from "./RoleDetails";
import SectionTitle from "./SectionTitle";
import SkyGap from "./world/SkyGap";

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-line pb-16 section-x min-[900px]:py-24">
      <SkyGap />
      <SectionTitle>Experience</SectionTitle>

      <div className="@container">
        {organizations.map((org) => (
          <article
            key={org.name}
            id={toId(org.name)}
            className="reveal rule flex flex-wrap gap-x-12 gap-y-6 border-t border-rule py-10 min-[900px]:py-12 last:border-b"
          >
            <header className="flex-[1_0_100%] self-start @min-[44rem]:sticky @min-[44rem]:top-12 @min-[44rem]:flex-[0_0_15rem]">
              <OrgLogo organization={org} />
              <h3 className="text-[1.75rem] font-medium leading-tight tracking-[-0.01em]">{org.name}</h3>
              <p className="mt-3 text-xl font-medium leading-snug">{org.kind}</p>
              <p className="mt-1 text-xl leading-snug text-muted">{org.period}</p>
            </header>

            <div className="min-w-0 flex-[1_1_25rem]">
              {org.roles.length === 1 ? (
                <OpenRole role={org.roles[0]} />
              ) : (
                org.roles.map((role) => <CollapsedRole key={role.title} role={role} />)
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
