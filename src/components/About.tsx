import { experiences, profile } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

const currentRole = experiences.find((exp) => exp.current)?.role ?? profile.title;

const facts = [
  { key: "role", label: "Current Role", value: currentRole },
  { key: "company", label: "Company", value: "Cloudera" },
  { key: "location", label: "Location", value: profile.location },
  {
    key: "focus",
    label: "Focus Areas",
    value: "SRE · DevOps · Platform Engineering · Kubernetes · GitOps",
  },
];

export function About() {
  return (
    <section id="about" className="section-shell">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="About"
          title="Engineering reliable cloud platforms"
          command="kubectl describe engineer --namespace=platform"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="glass-panel p-6 md:p-8">
              <p className="text-lg leading-relaxed text-text-muted">{profile.summary}</p>
              <p className="mt-5 leading-relaxed text-text-muted">
              Currently at{" "}
              <span className="font-medium text-accent">Cloudera</span>, I focus on site
              reliability, Kubernetes platform operations, and AI-augmented automation —
              integrating LLM and agentic AI into CI/CD while using tools like Cursor and
              GitHub Copilot to accelerate platform engineering. Previously at{" "}
                <span className="font-medium text-accent">Expedia Group</span>, I led
                multi-cluster GitOps initiatives, progressive delivery, and significant
                cloud cost optimizations.
              </p>
            </div>
          </div>

          <div className="glass-panel overflow-hidden lg:col-span-2">
            <div className="terminal-bar">
              <span className="terminal-dot bg-red-400/80" />
              <span className="terminal-dot bg-warm/80" />
              <span className="terminal-dot bg-success/80" />
              <span className="ml-1 font-mono text-[10px] text-text-muted">metadata.yaml</span>
            </div>
            <dl className="space-y-4 p-6">
              {facts.map((fact) => (
                <div key={fact.key} className="border-b border-border/40 pb-4 last:border-0 last:pb-0">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {fact.key}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-text">{fact.value}</dd>
                  <dd className="mt-0.5 text-xs text-text-muted">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
