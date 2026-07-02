import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="animate-rise py-8 [animation-delay:0.2s]">
      <h2 className="m-0 mb-1.5 font-heading text-[28px] font-bold tracking-tight">
        What I work with
      </h2>
      <p className="m-0 mb-7 text-muted">
        My everyday toolkit — and the AI copilots that make it faster.
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className={
              group.accent
                ? "rounded-2xl border border-ring bg-accent-soft p-5.5"
                : "rounded-2xl border border-line bg-surface p-5.5"
            }
          >
            <div className="mb-3 font-mono text-[13px] text-accent-fg">
              {group.label}
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className={
                    group.accent
                      ? "rounded-lg bg-surface px-3 py-1.5 text-[14.5px] font-medium"
                      : "rounded-lg bg-chip-bg px-3 py-1.5 text-[14.5px] font-medium"
                  }
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
