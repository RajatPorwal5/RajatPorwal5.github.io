import { careerRollout } from "@/data/profile";

export function CareerRollout() {
  return (
    <div className="relative mt-16 lg:mt-20">
      <div className="mb-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-accent/25" />
        <span className="section-label shrink-0">Career pipeline</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-border to-accent/25" />
      </div>

      <div className="glass-panel overflow-hidden rounded-2xl p-6 md:p-8">
        <div className="mb-6 border-b border-border/40 pb-5">
          <p className="font-mono text-[10px] text-text-muted/70">
            <span className="text-success">$</span> git log --oneline --follow ~/career
          </p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
            Career rollout · 2016 → present
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[2.75rem] hidden h-px bg-gradient-to-r from-border via-accent/30 to-border lg:block"
          />

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:items-stretch">
            {careerRollout.map((stage, index) => (
              <li key={stage.company} className="relative flex">
                <article
                  className={`flex h-full w-full flex-col rounded-xl border px-4 py-3.5 ${
                    stage.current
                      ? "border-accent/40 bg-accent/10 shadow-[0_0_20px_rgba(34,211,238,0.1)]"
                      : "border-border/70 bg-surface/50"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-accent/80">{stage.version}</span>
                    {stage.current ? (
                      <span className="status-pill status-pill--live shrink-0 !px-2 !py-0.5 !text-[9px]">
                        active
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] text-text-muted/50">
                        rev-{careerRollout.length - index}
                      </span>
                    )}
                  </div>

                  <p className="font-semibold text-base text-text">{stage.company}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-accent">{stage.year}</p>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-text-muted">
                    {stage.role}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
