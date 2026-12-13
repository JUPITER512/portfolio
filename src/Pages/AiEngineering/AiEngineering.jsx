import { Section, Reveal } from "@components/Section";
import { SkillPill } from "@components/SkillPill";
import { aiDomains, aiFocusAreas } from "@data/AiSkillsData";

export default function AiEngineering() {
  return (
    <Section
      id="ai-engineering"
      eyebrow="Always learning"
      title="Generative & Agentic AI."
      subtitle="I'm continuously learning LLM engineering, retrieval and agent workflows alongside my M.Sc. in Natural Language Processing. These are the tools and concepts I'm studying and practising right now."
    >
      <Reveal className="-mt-4 mb-10 flex flex-wrap items-center gap-2 md:-mt-8">
        <span className="mr-1 inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          Currently learning
        </span>
        {aiFocusAreas.map((area) => (
          <span
            key={area}
            className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3.5 py-1.5 font-mono text-xs text-indigo-200"
          >
            {area}
          </span>
        ))}
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-3">
        {aiDomains.map(({ title, Icon, description, groups }, i) => (
          <Reveal key={title} delay={i * 0.08} className="card flex flex-col p-6 md:p-7">
            <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-zinc-950">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-zinc-100">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{description}</p>

            <div className="mt-6 space-y-6">
              {groups.map((group) => (
                <div key={group.label}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                    {group.label}
                  </p>
                  {group.tools && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {group.tools.map((tool) => (
                        <SkillPill key={tool.name} {...tool} />
                      ))}
                    </ul>
                  )}
                  {group.concepts && (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {group.concepts.map((c) => (
                        <li key={c} className="chip">
                          {c}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
