import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Copy,
  CornerDownLeft,
  Download,
  FolderGit2,
  Home,
  Mail,
  Search,
  User,
  Wrench,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import toast from "react-hot-toast";
import { handleDownload } from "@utils/CvDownloader";
import { cn } from "@utils/utils";
import { typeWriterJsonObject } from "@data/Data.json";

const { contactMe } = typeWriterJsonObject;

export const OPEN_PALETTE_EVENT = "open-command-palette";
export const openCommandPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));

const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const commands = [
  { group: "Navigate", label: "Home", icon: Home, run: go("home") },
  { group: "Navigate", label: "About", icon: User, run: go("about") },
  { group: "Navigate", label: "Experience", icon: Briefcase, run: go("experience") },
  { group: "Navigate", label: "Projects", icon: FolderGit2, run: go("projects") },
  { group: "Navigate", label: "Skills", icon: Wrench, run: go("skills") },
  { group: "Navigate", label: "Contact", icon: Mail, run: go("contact") },
  { group: "Actions", label: "Download CV", icon: Download, run: handleDownload },
  {
    group: "Actions",
    label: "Copy email address",
    icon: Copy,
    run: () =>
      navigator.clipboard
        ?.writeText(contactMe.email)
        .then(() => toast.success("Email copied to clipboard"))
        .catch(() => toast.error("Couldn't copy email")),
  },
  { group: "Links", label: "GitHub", icon: FaGithub, run: () => window.open(contactMe.github, "_blank", "noopener") },
  { group: "Links", label: "LinkedIn", icon: FaLinkedin, run: () => window.open(contactMe.linkedin, "_blank", "noopener") },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)) : commands;
  }, [query]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const run = (cmd) => {
    setOpen(false);
    setTimeout(cmd.run, 120);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (i + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (i - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter" && results[index]) {
      run(results[index]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center px-4 pt-[15vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-zinc-950/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/95 shadow-2xl shadow-black/60 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search className="size-4 text-zinc-500" />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type a command or search..."
                className="h-14 flex-1 bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
              />
              <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">ESC</kbd>
            </div>

            <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
              {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-zinc-500">No results found.</li>}
              {results.map((cmd, i) => {
                const header = cmd.group !== lastGroup ? cmd.group : null;
                lastGroup = cmd.group;
                const Icon = cmd.icon;
                return (
                  <li key={cmd.label}>
                    {header && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">{header}</p>
                    )}
                    <button
                      role="option"
                      aria-selected={i === index}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => run(cmd)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                        i === index ? "bg-white/[0.08] text-white" : "text-zinc-400"
                      )}
                    >
                      <Icon className="size-4" />
                      <span className="flex-1">{cmd.label}</span>
                      {i === index && <CornerDownLeft className="size-3.5 text-zinc-500" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
