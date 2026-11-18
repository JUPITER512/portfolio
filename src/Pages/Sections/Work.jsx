/* eslint-disable react/prop-types */
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Linkify, Reveal, SectionHeading, ease } from "@components/ui";
import { project_cards as projects } from "@data/Data.json";

function ProjectCard({ p, onOpen, featured }) {
  return (
    <article className="group">
      <button type="button" onClick={onOpen} className="block w-full rounded-2xl text-left" aria-haspopup="dialog">
        <div
          className={`relative overflow-hidden rounded-2xl bg-panel px-6 pt-6 sm:px-8 sm:pt-8 ${
            featured ? "aspect-[16/11]" : "aspect-[4/3]"
          }`}
        >
          <img
            src={p.src}
            alt=""
            loading="lazy"
            className="h-full w-full rounded-t-lg object-cover object-top shadow-frame transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
          />
          <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white text-ink opacity-0 shadow-frame transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <ArrowUpRight />
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-medium tracking-[-0.01em] transition-colors group-hover:text-cobalt">
              {p.title}
            </h3>
            <p className="mt-1 text-[15px] text-ink-muted">{p.summary}</p>
          </div>
          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[12px] text-ink-muted ring-1 ring-inset ring-line">
            {p.context}
          </span>
        </div>
      </button>
    </article>
  );
}

function ProjectSheet({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.5, ease }}
        className="absolute inset-y-0 right-0 flex w-full max-w-[600px] flex-col bg-canvas shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4 sm:px-8">
          <p className="eyebrow">{project.context}</p>
          <button ref={closeRef} onClick={onClose} className="btn-secondary !min-h-[40px] !px-4">
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-10 pt-6 sm:px-8">
          <div className="rounded-2xl bg-panel px-5 pt-5">
            <img
              src={project.src}
              alt={`${project.title} screenshot`}
              className="aspect-[4/3] w-full rounded-t-lg object-cover object-top shadow-frame"
            />
          </div>
          <h2 id="project-title" className="mt-8 text-3xl font-medium tracking-[-0.02em]">
            {project.title}
          </h2>
          <p className="mt-2 text-ink-muted">{project.summary}</p>
          <p className="mt-6 leading-relaxed">
            <Linkify text={project.content} />
          </p>

          <p className="eyebrow mt-8">Built with</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.description.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            {project.ctaLink ? (
              <a href={project.ctaLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                View code on GitHub
                <ArrowUpRight />
              </a>
            ) : (
              <p className="text-[15px] text-ink-muted">The code for this project is private.</p>
            )}
          </div>
        </div>
      </motion.aside>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="wrap">
        <SectionHeading
          eyebrow={`Selected work · ${projects.length}`}
          title={
            <>
              Things I&apos;ve <span className="em">built</span>
            </>
          }
          intro="Client dashboards, internal tools and a few personal projects. Open any of them for the details."
        />

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <ProjectCard p={p} featured={i < 2} onOpen={() => setActive(p)} />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>{active && <ProjectSheet project={active} onClose={close} />}</AnimatePresence>
    </section>
  );
}
