import { Section, Reveal } from "@components/Section";
import { skillGroups } from "@data/SkillsData";
import { SkillPill } from "@components/SkillPill";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="My toolkit."
      subtitle="The languages, frameworks and tools I reach for day to day."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.08} className="card p-6">
            <h3 className="font-semibold text-zinc-100">{group.title}</h3>
            <p className="mt-1 text-sm text-zinc-500">{group.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <SkillPill key={skill.name} {...skill} />
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
