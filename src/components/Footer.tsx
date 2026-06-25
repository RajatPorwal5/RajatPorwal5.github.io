import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-surface-raised/60 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm text-text-muted">
              © {year} {profile.name}
            </p>
            <p className="mt-1 font-mono text-[10px] text-text-muted/70">
              built with Next.js 16 · React 19 · deployed via CI/CD
            </p>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-text-muted transition hover:text-accent"
            >
              linkedin
            </a>
            <a
              href={profile.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-text-muted transition hover:text-accent"
            >
              medium
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-xs text-text-muted transition hover:text-accent"
            >
              email
            </a>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono text-[10px] text-text-muted/50">
          <span>career.since: 2016</span>
          <span>·</span>
          <span>releases: 4</span>
          <span>·</span>
          <span>current: cloudera</span>
        </div>
      </div>
    </footer>
  );
}
