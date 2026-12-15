import { organizations } from "../data/experience";
import OrgLogo from "./OrgLogo";
import SectionTitle from "./SectionTitle";
import Stack from "./Stack";

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-line py-24 section-x">
      <SectionTitle>Experience</SectionTitle>

      <div>
        {organizations.map((org) => (
          <article
            key={org.name}
            className="reveal rule flex flex-wrap gap-x-12 gap-y-6 border-t border-rule py-12 last:border-b"
          >
            <header className="flex-[0_0_15rem] self-start min-[900px]:sticky min-[900px]:top-12">
              <OrgLogo organization={org} />
              <h3 className="text-[1.75rem] font-medium leading-tight tracking-[-0.01em]">{org.name}</h3>
              <p className="mt-3 text-xl font-medium leading-snug">{org.kind}</p>
              <p className="mt-1 text-xl leading-snug text-muted">{org.period}</p>
            </header>

            <ol className="flex min-w-0 flex-[1_1_25rem] flex-col gap-14">
              {org.roles.map((role) => (
                <li key={role.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4 className="text-[1.375rem] font-medium leading-snug">{role.title}</h4>
                    {org.roles.length > 1 && <span className="text-xl text-muted">{role.period}</span>}
                  </div>
                  <ul className="mt-4 flex max-w-[58ch] list-disc flex-col gap-3 pl-6 text-xl leading-[1.55]">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <Stack items={role.stack} className="mt-5" />
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
