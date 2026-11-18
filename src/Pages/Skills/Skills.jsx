import { Section, Reveal } from "@components/Section";
import { Marquee, SpotlightCard } from "@components/Effects";
import { allSkills, skillGroups } from "@data/SkillsData";

function SkillPill({ Icon, name, color, large }) {
  return (
    <span
      style={{ "--c": color }}
      className={
        large
          ? "group inline-flex items-center gap-3 whitespace-nowrap rounded-2xl border border-white/10 bg-zinc-900/60 px-5 py-3 text-base text-zinc-200 transition-colors hover:border-[color:var(--c)]"
          : "group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-300 transition-colors hover:border-[color:var(--c)] hover:text-white"
      }
    >
      <Icon
        className={`${large ? "size-6" : "size-4"} transition-[filter] duration-300 group-hover:drop-shadow-[0_0_8px_var(--c)]`}
        style={{ color }}
      />
      {name}
    </span>
  );
}

const half = Math.ceil(allSkills.length / 2);

export default function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      eyebrow="Skills"
      title="My toolkit."
      subtitle="The languages, frameworks and tools I reach for day to day."
    >
      <Reveal className="-mx-4 mb-12 space-y-4 sm:-mx-6">
        <Marquee duration={45}>
          {allSkills.slice(0, half).map((s) => (
            <SkillPill key={s.name} {...s} large />
          ))}
        </Marquee>
        <Marquee duration={45} reverse>
          {allSkills.slice(half).map((s) => (
            <SkillPill key={s.name} {...s} large />
          ))}
        </Marquee>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.08}>
            <SpotlightCard className="h-full p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="font-semibold text-zinc-100">{group.title}</h3>
                <span className="font-mono text-xs text-zinc-600">{group.skills.length}</span>
              </div>
              <p className="mt-1 text-sm text-zinc-500">{group.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <SkillPill key={s.name} {...s} />
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
