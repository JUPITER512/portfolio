/* eslint-disable react/prop-types */

// One technology badge. Used by the Skills and AI Engineering sections so both look the same.
export function SkillPill({ Icon, name, color = "#a1a1aa", note }) {
  return (
    <li
      style={{ "--c": color }}
      className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-300 transition-colors hover:border-[color:var(--c)] hover:text-white"
    >
      {Icon && (
        <Icon
          className="size-4 shrink-0 transition-[filter] duration-300 group-hover:drop-shadow-[0_0_6px_var(--c)]"
          style={{ color }}
          aria-hidden="true"
        />
      )}
      <span>
        {name}
        {note && <span className="text-zinc-500"> · {note}</span>}
      </span>
    </li>
  );
}
