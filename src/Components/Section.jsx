/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { cn } from "@utils/utils";
import { BlurWords } from "@components/Effects";

export function Reveal({ children, delay = 0, className, as = "div" }) {
  const Comp = motion[as];
  return (
    <Comp
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </Comp>
  );
}

export function Section({ id, index, eyebrow, title, subtitle, children, className }) {
  return (
    <section id={id} className={cn("relative py-24 md:py-32", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {(eyebrow || title) && (
          <div className="mb-12 max-w-2xl md:mb-16">
            {eyebrow && (
              <Reveal className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-indigo-300">
                {index && <span className="text-zinc-600">{index}</span>}
                <span className="h-px w-8 bg-gradient-to-r from-indigo-400 to-transparent" />
                {eyebrow}
              </Reveal>
            )}
            {title && (
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                <BlurWords text={title} inView />
              </h2>
            )}
            {subtitle && (
              <Reveal delay={0.15}>
                <p className="mt-4 text-base leading-relaxed text-zinc-400 md:text-lg">{subtitle}</p>
              </Reveal>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
