import { skillGroups } from "../data/skills";
import SectionTitle from "./SectionTitle";
import Stack from "./Stack";
import SkyGap from "./world/SkyGap";

export default function SkillsSection() {
  return (
    <section id="skills" className="border-t border-line pb-16 section-x min-[900px]:py-24">
      <SkyGap />
      <SectionTitle>Skills</SectionTitle>

      <div>
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="reveal rule flex flex-wrap gap-x-6 gap-y-5 border-t border-rule py-8 last:border-b"
          >
            <h3 className="flex-[0_0_15rem] text-2xl font-medium leading-snug">{group.label}</h3>
            <Stack items={group.skills} iconSize={1.75} className="min-w-0 flex-[999_1_25rem] gap-x-9 gap-y-5" />
          </div>
        ))}
      </div>
    </section>
  );
}
