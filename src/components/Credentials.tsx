import { certifications, education } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function Credentials() {
  return (
    <section className="section-shell">
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              label="Certifications"
              title="Credentials"
              command="vault list secret/certs"
            />
            <ul className="mt-10 space-y-4">
              {certifications.map((cert) => (
                <li key={cert.name} className="card card-hover p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-text transition hover:text-accent"
                        >
                          {cert.name}
                        </a>
                      ) : (
                        <p className="font-medium text-text">{cert.name}</p>
                      )}
                      <p className="mt-1 font-mono text-xs text-text-muted">{cert.issuer}</p>
                    </div>
                    <span className="k8s-label shrink-0 !text-accent">{cert.date}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading
              label="Education"
              title="Academic background"
              command="cat /etc/education"
            />
            <ul className="mt-10 space-y-4">
              {education.map((edu) => (
                <li key={edu.degree} className="card card-hover p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-text">{edu.degree}</p>
                      {edu.institution && (
                        <p className="mt-1 text-sm text-text-muted">{edu.institution}</p>
                      )}
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-xs text-text-muted">{edu.period}</p>
                      <p className="mt-1 font-mono text-sm font-semibold text-accent">
                        {edu.score}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
