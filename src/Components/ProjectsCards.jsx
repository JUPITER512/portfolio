/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock, Star, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Reveal } from "@components/Section";
import { SpotlightCard } from "@components/Effects";
import { cards } from "@data/ProjectsData";
import { cn } from "@utils/utils";

const URL_RE = /(https?:\/\/[^\s)]+)/g;

// Turn plain URLs inside project descriptions into links
function Linkify({ text }) {
  return text.split(URL_RE).map((part, i) =>
    i % 2 === 1 ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-indigo-300 underline decoration-indigo-300/30 underline-offset-2 hover:decoration-indigo-300"
      >
        {part.replace(/^https?:\/\//, "")}
      </a>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function TechList({ items, max }) {
  const shown = max ? items.slice(0, max) : items;
  const rest = items.length - shown.length;
  return (
    <div className="flex flex-wrap gap-1.5">
      {shown.map((t) => (
        <span key={t} className="chip">
          {t}
        </span>
      ))}
      {rest > 0 && <span className="chip text-zinc-500">+{rest}</span>}
    </div>
  );
}

function ProjectLink({ project }) {
  if (project.isPrivate) {
    return (
      <span className="btn-ghost cursor-not-allowed opacity-60">
        <Lock className="size-4" />
        Private repository
      </span>
    );
  }
  return (
    <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary">
      <FaGithub className="size-4" />
      View repository
      <ArrowUpRight className="size-4" />
    </a>
  );
}

function ProjectCard({ card, featured, onOpen }) {
  return (
    <SpotlightCard
      as="button"
      type="button"
      onClick={onOpen}
      className="group flex h-full w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
    >
      <div className="flex h-full flex-col">
        <div
          className={cn(
            "relative overflow-hidden border-b border-white/10 bg-zinc-900",
            featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[300px] lg:flex-1" : "aspect-[16/10]"
          )}
        >
          <img
            src={card.src}
            alt={card.title}
            loading="lazy"
            className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/10 to-transparent" />
          {featured && (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/70 px-3 py-1 text-xs text-zinc-200 backdrop-blur">
              <Star className="size-3 fill-amber-300 text-amber-300" />
              Featured
            </span>
          )}
          <span className="absolute bottom-4 right-4 grid size-9 translate-y-2 place-items-center rounded-full bg-white text-zinc-950 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <div className="flex flex-col p-5 md:p-6">
          <h3 className={cn("font-semibold text-zinc-100", featured ? "text-xl" : "text-base")}>{card.title}</h3>
          <p
            className={cn(
              "mt-2 text-sm leading-relaxed text-zinc-400",
              featured ? "line-clamp-3 md:line-clamp-4" : "line-clamp-2"
            )}
          >
            {card.content}
          </p>
          <div className="mt-5">
            <TechList items={card.tech} max={featured ? 7 : 3} />
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export function ProjectCards() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e) => e.key === "Escape" && setActive(null);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <>
      {/* Bento: first project spans 2x2 */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, i) => (
          <Reveal
            key={card.title}
            delay={(i % 3) * 0.08}
            className={cn(i === 0 && "sm:col-span-2 lg:row-span-2")}
          >
            <ProjectCard card={card} featured={i === 0} onOpen={() => setActive(card)} />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center p-0 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md" onClick={() => setActive(null)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              initial={{ opacity: 0, y: 40, scale: 0.96, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 40, scale: 0.96, filter: "blur(8px)" }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="relative flex h-full w-full max-w-2xl flex-col overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl shadow-indigo-950/50 sm:h-auto sm:max-h-[90vh] sm:rounded-2xl"
            >
              <button
                aria-label="Close"
                onClick={() => setActive(null)}
                className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-zinc-950/70 text-zinc-300 backdrop-blur transition hover:rotate-90 hover:text-white"
              >
                <X className="size-4" />
              </button>
              <div className="overflow-y-auto">
                <div className="relative">
                  <img
                    src={active.src}
                    alt={active.title}
                    className="aspect-video w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
                </div>
                <div className="-mt-10 relative p-6 md:p-8">
                  <h3 className="text-3xl font-semibold tracking-tight text-white">{active.title}</h3>
                  <div className="mt-4">
                    <TechList items={active.tech} />
                  </div>
                  <p className="mt-6 leading-relaxed text-zinc-300">
                    <Linkify text={active.content} />
                  </p>
                  <div className="mt-8">
                    <ProjectLink project={active} />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
