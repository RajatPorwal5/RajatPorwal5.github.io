import { skillGroups } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="section-shell">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="Skills"
          title="Tools and technologies"
          command="terraform state list"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <div
              key={group.category}
              className="card card-hover group overflow-hidden"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="border-b border-border/40 bg-surface-overlay/30 px-5 py-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
                  module.{group.category.toLowerCase().replace(/[^a-z]+/g, "_")}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 p-5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border/60 bg-surface/80 px-3 py-1.5 font-mono text-xs text-text-muted transition group-hover:border-accent/25 group-hover:text-text"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
