import { experiences } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="Experience"
          title="Where I've built and scaled"
          command="helm list --all-namespaces"
        />

        <div className="relative mt-14">
          <div className="absolute left-[9px] top-3 hidden h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-accent/40 via-border to-transparent md:block" />

          <div className="space-y-8">
            {experiences.map((exp) => (
              <article key={exp.company} className="relative md:pl-12">
                <div
                  className={`absolute left-0 top-5 hidden h-5 w-5 items-center justify-center rounded-full border-2 md:flex ${
                    exp.current
                      ? "border-accent bg-accent/20 shadow-[0_0_16px_rgba(34,211,238,0.35)]"
                      : "border-border bg-surface-raised"
                  }`}
                >
                  {exp.current && (
                    <span className="h-2 w-2 rounded-full bg-accent pulse-dot" />
                  )}
                </div>

                <div className="card card-hover overflow-hidden">
                  <div className="border-b border-border/40 bg-surface-overlay/40 px-6 py-4 md:px-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-semibold text-text">{exp.role}</h3>
                          {exp.current && (
                            <span className="status-pill status-pill--live !py-0.5">
                              running
                            </span>
                          )}
                        </div>
                        <p className="mt-1 font-mono text-sm text-accent">{exp.company}</p>
                      </div>
                      <div className="shrink-0 sm:text-right">
                        <p className="font-mono text-xs text-accent">{exp.period}</p>
                        <p className="mt-0.5 text-sm text-text-muted">{exp.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-5 md:px-8">
                    <ul className="space-y-3">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-text-muted"
                        >
                          <span className="mt-0.5 font-mono text-accent">▸</span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/40 pt-4">
                      <span className="k8s-label !text-accent/80">stack</span>
                      {exp.environment.split(", ").map((tech) => (
                        <span key={tech} className="k8s-label">
                          {tech.toLowerCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
