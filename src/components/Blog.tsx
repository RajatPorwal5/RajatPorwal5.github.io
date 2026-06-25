import { blogs, profile } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function Blog() {
  return (
    <section id="blog" className="section-shell">
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            label="Writing"
            title="Blog & articles"
            command="cat ~/medium/posts/*.md"
          />
          <a
            href={profile.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost !px-4 !py-2 !text-xs"
          >
            View all on Medium →
          </a>
        </div>

        <p className="mt-6 max-w-2xl text-text-muted">
          Technical deep-dives on Kubernetes, multi-cluster orchestration, networking,
          and cloud-native platform engineering.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {blogs.map((post) => (
            <article key={post.title} className="card card-hover group flex flex-col overflow-hidden">
              <div className="flex items-center justify-between border-b border-border/40 bg-surface-overlay/30 px-5 py-3">
                <span className="font-mono text-[10px] text-text-muted">{post.date}</span>
                {post.external && (
                  <span className="k8s-label">{post.platform ?? "medium"}</span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-text transition group-hover:text-accent">
                  <a href={post.url} target="_blank" rel="noopener noreferrer">
                    {post.title}
                  </a>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                  {post.excerpt}
                </p>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent transition hover:text-accent-dim"
                >
                  read --article →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
