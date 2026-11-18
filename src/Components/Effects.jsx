/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";
import { cn } from "@utils/utils";

/** Card with a glowing border + soft fill that follows the cursor */
export function SpotlightCard({ children, className, glow = "129,140,248", as: Tag = "div", ...props }) {
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const fill = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(${glow},0.10), transparent 65%)`;
  const ring = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(${glow},0.75), transparent 70%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <Tag
      onMouseMove={onMove}
      className={cn(
        "group/spot relative rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-sm",
        className
      )}
      {...props}
    >
      <motion.div
        aria-hidden
        className="spotlight-ring pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: ring }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: fill }}
      />
      <div className="relative h-full">{children}</div>
    </Tag>
  );
}

/** 3D tilt that follows the cursor */
export function Tilt({ children, className, max = 8 }) {
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Element gently pulled toward the cursor */
export function Magnetic({ children, strength = 0.25, className }) {
  const x = useSpring(0, { stiffness: 220, damping: 15 });
  const y = useSpring(0, { stiffness: 220, damping: 15 });

  return (
    <motion.div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x, y }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-violet-400 to-cyan-400"
    />
  );
}

/** Large soft light that trails the mouse (desktop only) */
export function CursorGlow() {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 120, damping: 25 });
  const sy = useSpring(y, { stiffness: 120, damping: 25 });
  const bg = useMotionTemplate`radial-gradient(600px circle at ${sx}px ${sy}px, rgba(99,102,241,0.07), transparent 45%)`;

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-30" style={{ background: bg }} />;
}

/** Seamless infinite horizontal scroller; pauses on hover */
export function Marquee({ children, reverse, duration = 40, className }) {
  return (
    <div
      className={cn(
        "marquee flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className
      )}
    >
      <div
        className={cn("marquee-track flex w-max shrink-0", reverse && "marquee-reverse")}
        style={{ "--duration": `${duration}s` }}
      >
        <div className="flex gap-4 pr-4">{children}</div>
        <div className="flex gap-4 pr-4" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Number that counts up when scrolled into view */
export function CountUp({ to, suffix = "", duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

/** Words fade + un-blur in one after another */
export function BlurWords({ text, className, wordClassName, delay = 0, inView = false }) {
  const trigger = inView
    ? { whileInView: { opacity: 1, y: 0, filter: "blur(0px)" }, viewport: { once: true, amount: 0.6 } }
    : { animate: { opacity: 1, y: 0, filter: "blur(0px)" } };

  return (
    <span className={className}>
      {text.split(" ").map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
          {...trigger}
          transition={{ duration: 0.6, delay: delay + i * 0.07, ease: [0.21, 0.47, 0.32, 0.98] }}
          className={cn("mr-[0.25em] inline-block last:mr-0", wordClassName)}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
