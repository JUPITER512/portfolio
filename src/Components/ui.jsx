/* eslint-disable react/prop-types */
import { motion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

/** Subtle fade + rise when scrolled into view */
export function Reveal({ children, delay = 0, className, as = "div" }) {
  const Comp = motion[as];
  return (
    <Comp
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
    >
      {children}
    </Comp>
  );
}

/** Consistent section heading: eyebrow, title, optional intro */
export function SectionHeading({ eyebrow, title, intro, dark = false, className = "" }) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <p className={`eyebrow ${dark ? "!text-night-muted" : ""}`}>{eyebrow}</p>
      <h2 className={`h2 mt-3 ${dark ? "!text-night-text" : ""}`}>{title}</h2>
      {intro && (
        <p className={`mt-4 text-lg ${dark ? "text-night-muted" : "text-ink-muted"}`}>{intro}</p>
      )}
    </Reveal>
  );
}

const URL_RE = /(https?:\/\/[^\s)]+)/g;

/** Turns bare URLs in a string into links */
export function Linkify({ text }) {
  return text.split(URL_RE).map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="link text-cobalt">
        {part.replace(/^https?:\/\//, "").replace(/\/$/, "")}
      </a>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export function ArrowUpRight({ className = "size-4" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M5 11L11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
