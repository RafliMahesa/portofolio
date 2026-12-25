import SectionTitle from "./SectionTitle";
import SkillGroups from "./SkillGroups";

export default function SkillsSection() {
  return (
    <section id="skills" className="border-t border-line pb-4 section-x min-[900px]:py-24">
      <div className="sky-gap" />
      <SectionTitle>Skills</SectionTitle>

      <SkillGroups />
    </section>
  );
}
