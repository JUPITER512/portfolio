import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Section, Reveal } from "@components/Section";
import { SpotlightCard } from "@components/Effects";
import { experience } from "@data/ExperienceData";

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="Where I've worked."
      subtitle="A timeline of the teams and clients I've built software with."
    >
      <div ref={ref} className="relative">
        {/* Track + scroll-driven beam */}
        <div aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10" />
        <motion.div
          aria-hidden
          style={{ scaleY }}
          className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-indigo-400 via-violet-400 to-cyan-400 shadow-[0_0_14px_2px_rgba(129,140,248,0.6)]"
        />

        <ol className="space-y-8">
          {experience.map((job, i) => (
            <li key={job.company} className="relative pl-10 sm:pl-14">
              <motion.span
                aria-hidden
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="absolute left-0 top-8 grid size-[15px] place-items-center rounded-full border border-indigo-400/60 bg-zinc-950 shadow-[0_0_12px_rgba(129,140,248,0.7)]"
              >
                <span className="size-[5px] rounded-full bg-indigo-300" />
              </motion.span>

              <Reveal>
                <SpotlightCard as="article" className="overflow-hidden p-6 md:p-8">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-6 select-none font-mono text-8xl font-bold text-white/[0.03]"
                  >
                    0{i + 1}
                  </span>

                  <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={job.logo}
                        alt={`${job.company} logo`}
                        width={52}
                        height={52}
                        loading="lazy"
                        className="size-[52px] shrink-0 rounded-xl border border-white/10 bg-white object-cover"
                      />
                      <div>
                        <h3 className="text-lg font-semibold text-zinc-100">{job.role}</h3>
                        <p className="text-sm text-indigo-300">{job.company}</p>
                      </div>
                    </div>
                    <span className="self-start rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-400">
                      {job.period}
                    </span>
                  </header>

                  <p className="mt-5 leading-relaxed text-zinc-300">{job.description}</p>

                  {job.highlights.length > 0 && (
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {job.highlights.map((h, j) => (
                        <motion.li
                          key={h}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.05 }}
                          className="flex gap-2.5 text-sm text-zinc-400"
                        >
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                          <span>{h}</span>
                        </motion.li>
                      ))}
                    </ul>
                  )}

                  {job.tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {job.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
};

export default Experience;
