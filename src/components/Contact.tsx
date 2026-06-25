import { profile } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="section-shell">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="Contact"
          title="Let's connect"
          command="ping rajatporwal5@gmail.com"
        />

        <div className="mt-12 glass-panel overflow-hidden">
          <div className="terminal-bar bg-surface-overlay/50">
            <span className="terminal-dot bg-red-400/80" />
            <span className="terminal-dot bg-warm/80" />
            <span className="terminal-dot bg-success/80" />
            <span className="ml-1 font-mono text-[10px] text-text-muted">
              contact-endpoints.yaml
            </span>
          </div>
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-10">
              <p className="leading-relaxed text-text-muted">
                Open to conversations about cloud-native platform engineering, SRE
                practices, conference speaking, and collaboration on open-source tooling.
              </p>

              <div className="mt-8 space-y-3">
                <ContactLink
                  href={`mailto:${profile.email}`}
                  label="Email"
                  value={profile.email}
                  icon="mail"
                />
                <ContactLink
                  href={profile.linkedin}
                  label="LinkedIn"
                  value="linkedin.com/in/rporwal5"
                  icon="linkedin"
                  external
                />
                <ContactLink
                  href={profile.medium}
                  label="Medium"
                  value="@rajatporwal5"
                  icon="medium"
                  external
                />
                <ContactLink
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  label="Phone"
                  value={profile.phone}
                  icon="phone"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center border-t border-border/40 bg-surface-overlay/30 p-8 md:border-l md:border-t-0 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                artifact
              </p>
              <h3 className="mt-2 font-semibold text-text">Download Resume</h3>
              <p className="mt-2 text-sm text-text-muted">
                Updated PDF with Cloudera experience and full professional history.
              </p>
              <a
                href={profile.resumePath}
                download="Rajat_Porwal_Resume.pdf"
                className="btn-primary mt-6 justify-center"
              >
                <DownloadIcon />
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ContactLinkProps {
  href: string;
  label: string;
  value: string;
  icon: "mail" | "linkedin" | "medium" | "phone";
  external?: boolean;
}

function ContactLink({ href, label, value, icon, external }: ContactLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-4 rounded-xl border border-transparent p-3 transition hover:border-border/60 hover:bg-surface/50"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20 transition group-hover:bg-accent/15">
        <ContactIcon type={icon} />
      </span>
      <span>
        <span className="block font-mono text-[10px] uppercase tracking-wider text-text-muted">
          {label}
        </span>
        <span className="text-sm font-medium text-text transition group-hover:text-accent">
          {value}
        </span>
      </span>
    </a>
  );
}

function DownloadIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  );
}

function ContactIcon({ type }: { type: ContactLinkProps["icon"] }) {
  const className = "h-4 w-4";

  switch (type) {
    case "mail":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "medium":
      return (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24">
          <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
        </svg>
      );
    case "phone":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      );
  }
}
