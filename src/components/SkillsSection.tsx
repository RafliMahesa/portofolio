import { skillGroups } from "../data/skills";
import SectionTitle from "./SectionTitle";
import Stack from "./Stack";

export default function SkillsSection() {
  return (
    <section id="skills" className="border-t border-line px-6 py-24 min-[900px]:px-20">
      <SectionTitle>Skills</SectionTitle>

      <div>
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="reveal flex flex-wrap gap-x-6 gap-y-5 border-t border-ink py-8 last:border-b"
          >
            <h3 className="flex-[0_0_240px] text-2xl font-medium leading-snug">{group.label}</h3>
            <Stack items={group.skills} iconSize={28} className="min-w-0 flex-[999_1_400px] gap-x-9 gap-y-5" />
          </div>
        ))}
      </div>
    </section>
  );
}
