import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Database, Download, Mail, Sparkles, Zap } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TypewriterEffect } from "@components/TypeWriterEffect";
import { SocialLink } from "@components/Footer";
import { BlurWords, Magnetic, Tilt } from "@components/Effects";
import { handleDownload } from "@utils/CvDownloader";
import DATA from "@data/Data.json";

const { contactMe } = DATA.typeWriterJsonObject;
const roles = [DATA.jobTitle, "Full-Stack Developer", "MERN Stack Specialist", "Data Enthusiast"];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] },
});

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden pb-1 align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i]}
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-accent-gradient whitespace-nowrap"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function FloatingBadge({ icon: Icon, label, className, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className={`absolute z-10 hidden sm:block ${className}`}
    >
      <div
        className="animate-float flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/80 px-3 py-2 text-xs font-medium text-zinc-200 shadow-xl backdrop-blur-md"
        style={{ animationDelay: `${delay}s` }}
      >
        <Icon className="size-3.5 text-indigo-300" />
        {label}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28">
      {/* Aurora background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-white/[0.04] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="animate-aurora absolute -top-32 left-[10%] h-[420px] w-[520px] rounded-full bg-indigo-600/25 blur-[120px]" />
        <div
          className="animate-aurora absolute right-[5%] top-[20%] h-[380px] w-[420px] rounded-full bg-cyan-500/15 blur-[120px]"
          style={{ animationDelay: "-7s" }}
        />
        <div
          className="animate-aurora absolute bottom-0 left-[35%] h-[300px] w-[500px] rounded-full bg-violet-600/20 blur-[120px]"
          style={{ animationDelay: "-13s" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-zinc-950" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0"
      >
        <div className="text-center lg:text-left">
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-xs text-emerald-200"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Open to new opportunities
          </motion.div>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
            <BlurWords text={`Hi, I'm ${DATA.name}.`} wordClassName="text-gradient" delay={0.1} />
            <br />
            <motion.span {...fadeUp(0.5)} className="inline-block">
              <RotatingRole />
            </motion.span>
          </h1>

          <motion.p
            {...fadeUp(0.6)}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg lg:mx-0"
          >
            {DATA.tagline}
          </motion.p>

          <motion.div {...fadeUp(0.7)} className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Magnetic>
              <a
                href="#projects"
                className="btn-primary group relative overflow-hidden shadow-[0_0_40px_-8px_rgba(129,140,248,0.6)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-indigo-200/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">View my work</span>
                <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <button onClick={handleDownload} className="btn-ghost">
                <Download className="size-4" />
                Download CV
              </button>
            </Magnetic>
          </motion.div>

          <motion.div {...fadeUp(0.8)} className="mt-8 flex items-center justify-center gap-1 lg:justify-start">
            <SocialLink href={contactMe.github} label="GitHub">
              <FaGithub className="size-5" />
            </SocialLink>
            <SocialLink href={contactMe.linkedin} label="LinkedIn">
              <FaLinkedin className="size-5" />
            </SocialLink>
            <SocialLink href={`mailto:${contactMe.email}`} label="Email">
              <Mail className="size-5" />
            </SocialLink>
            <span className="ml-3 hidden items-center gap-1.5 text-xs text-zinc-500 sm:inline-flex">
              Press
              <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                Ctrl K
              </kbd>
              to navigate
            </span>
          </motion.div>
        </div>

        <div className="relative">
          <FloatingBadge icon={Zap} label="MERN Stack" className="-left-6 -top-6" delay={1.2} />
          <FloatingBadge icon={Database} label="Data Pipelines" className="-bottom-5 -right-4" delay={1.5} />
          <FloatingBadge icon={Sparkles} label="AI Integrations" className="-bottom-5 left-6" delay={1.8} />
          <Tilt max={6}>
            <TypewriterEffect />
          </Tilt>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-2">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-zinc-300"
          />
        </span>
      </motion.a>
    </section>
  );
}
