import { talks } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function Talks() {
  return (
    <section id="talks" className="section-shell">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="Speaking"
          title="Conference talks"
          command="cfp list --speaker=rajat-porwal"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {talks.map((talk) => (
            <article key={talk.title} className="card card-hover group overflow-hidden">
              <div className="flex items-center justify-between border-b border-border/40 bg-surface-overlay/30 px-5 py-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-warm">
                  {talk.org}
                </span>
                <span className="k8s-label">{talk.year}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-text transition group-hover:text-accent">
                  {talk.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-text-muted">{talk.event}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
