/* eslint-disable react/prop-types */
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ease } from "@components/ui";
import { handleDownload } from "@utils/CvDownloader";
import DATA from "@data/Data.json";

const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

const shots = ["WebX AI Chat Bot", "ExpenseQL", "CRM"].map((t) => DATA.project_cards.find((p) => p.title === t));

/** One framed screenshot; depth controls how far it drifts with the mouse */
function Shot({ project, depth, mx, my, className, delay }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease }}
      className={`absolute ${className}`}
    >
      <motion.div style={{ x, y }} className="overflow-hidden rounded-xl bg-white p-1.5 shadow-lift ring-1 ring-black/5">
        <img
          src={project.src}
          alt={`${project.title} screenshot`}
          className="aspect-[4/3] w-full rounded-lg object-cover object-top"
        />
        <figcaption className="flex items-center justify-between px-1.5 pb-0.5 pt-2 text-[12px]">
          <span className="font-medium text-ink">{project.title}</span>
          <span className="text-ink-muted">{project.context}</span>
        </figcaption>
      </motion.div>
    </motion.figure>
  );
}

export default function Hero() {
  const mx = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="wrap grid items-center gap-14 pb-20 md:pb-28 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <motion.p
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-2.5 pr-3.5 text-[13px] text-ink-body ring-1 ring-inset ring-line"
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            Open to new opportunities
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="mt-6 text-[clamp(2.4rem,4.3vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.035em]"
          >
            Full-stack engineer building <span className="em text-cobalt">data&#8209;heavy</span> web apps and
            the automation behind them.
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-muted">
            I&apos;m {DATA.name}. I&apos;ve built client dashboards, internal tools, data-mining scripts and
            Discord bots, mostly with React, Node and Python.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">
              View my work
              <span aria-hidden>→</span>
            </a>
            <button onClick={handleDownload} className="btn-secondary">
              Download résumé
            </button>
          </motion.div>

          <motion.dl {...rise(0.32)} className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
            <div>
              <dt className="eyebrow">Previously</dt>
              <dd className="mt-1.5 text-[15px] text-ink">Systems Limited · Bitbash · Upwork</dd>
            </div>
            <div>
              <dt className="eyebrow">Stack</dt>
              <dd className="mt-1.5 text-[15px] text-ink">React · Node · MongoDB · Python</dd>
            </div>
          </motion.dl>
        </div>

        {/* Layered real project screenshots with gentle mouse parallax */}
        <div
          onMouseMove={onMove}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          className="relative mx-auto aspect-[1/0.9] w-full max-w-[560px]"
          aria-label="Screenshots of selected projects"
          role="img"
        >
          <div aria-hidden className="absolute inset-[8%] rounded-[40px] bg-cobalt-soft" />
          <Shot project={shots[2]} depth={-6} mx={mx} my={my} delay={0.35} className="right-0 top-0 w-[58%] rotate-[4deg]" />
          <Shot project={shots[1]} depth={-10} mx={mx} my={my} delay={0.45} className="bottom-[2%] left-0 w-[56%] -rotate-[5deg]" />
          <Shot project={shots[0]} depth={-16} mx={mx} my={my} delay={0.55} className="left-[18%] top-[20%] w-[64%]" />
        </div>
      </div>
    </section>
  );
}
