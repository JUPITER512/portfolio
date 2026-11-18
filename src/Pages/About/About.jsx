import { Brain, Code2, Layers, Rocket } from "lucide-react";
import { Section, Reveal } from "@components/Section";
import { CountUp, Marquee, SpotlightCard } from "@components/Effects";
import DATA from "@data/Data.json";
import { allSkills } from "@data/SkillsData";

const stats = [
  { to: 1, suffix: "+", label: "Years of experience", icon: Rocket },
  { to: DATA.project_cards.length, suffix: "", label: "Featured projects", icon: Layers },
  { to: allSkills.length, suffix: "+", label: "Technologies", icon: Code2 },
  { to: 3, suffix: "", label: "Companies & clients", icon: Brain },
];

const focus = ["AI / ML", "Big Data Analytics", "Data Engineering", "Web Automation", "API Integration", "Full-Stack Apps"];

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About me" title="Engineering with data in mind.">
      <div className="grid gap-4 md:grid-cols-4">
        <Reveal className="md:col-span-2 md:row-span-2">
          <SpotlightCard className="flex h-full flex-col justify-between p-7 md:p-8">
            <p className="text-lg leading-relaxed text-zinc-300">{DATA.descriptionAboutYourSelf}</p>
            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
              <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 font-mono text-sm font-bold text-zinc-950">
                AM
              </span>
              <div>
                <p className="text-sm font-medium text-zinc-100">{DATA.name}</p>
                <p className="text-xs text-zinc-500">{DATA.jobTitle}</p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {stats.map(({ to, suffix, label, icon: Icon }, i) => (
          <Reveal key={label} delay={0.08 * i}>
            <SpotlightCard className="h-full p-6">
              <Icon className="size-5 text-indigo-300" />
              <div className="text-accent-gradient mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
                <CountUp to={to} suffix={suffix} />
              </div>
              <div className="mt-1 text-sm text-zinc-400">{label}</div>
            </SpotlightCard>
          </Reveal>
        ))}

        <Reveal className="md:col-span-4" delay={0.1}>
          <SpotlightCard className="overflow-hidden py-6">
            <p className="mb-4 px-6 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              Currently focused on
            </p>
            <Marquee duration={30}>
              {focus.map((f) => (
                <span
                  key={f}
                  className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm text-zinc-200"
                >
                  <span className="mr-2 text-indigo-400">✦</span>
                  {f}
                </span>
              ))}
            </Marquee>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}
