import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { handleDownload } from "@utils/CvDownloader";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-canvas/85 shadow-[0_1px_0_#E2E0DA] backdrop-blur-md" : ""
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid size-8 place-items-center rounded-lg bg-ink text-[13px] font-semibold tracking-tight text-white">
            AM
          </span>
          <span className="text-[15px] font-medium text-ink">Ali Murtaza</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-[15px] text-ink-body transition-colors hover:bg-panel hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={handleDownload}
            className="rounded-full px-4 py-2 text-[15px] text-ink-body transition-colors hover:bg-panel hover:text-ink"
          >
            Résumé
          </button>
          <a href="#contact" className="btn-primary ml-2 !min-h-[40px]">
            Let&apos;s talk
          </a>
        </nav>

        <button
          className="btn-secondary !min-h-[40px] !px-4 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-line md:hidden"
          >
            <ul className="wrap flex flex-col py-3">
              {[...links, { href: "#contact", label: "Contact" }].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[48px] items-center text-lg text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <button onClick={handleDownload} className="btn-secondary w-full">
                  Download résumé
                </button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
