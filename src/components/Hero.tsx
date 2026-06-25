import Image from "next/image";
import { profile } from "@/data/profile";
import { CareerRollout } from "./CareerRollout";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="pointer-events-none absolute inset-x-0 top-32 mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <div className="animate-fade-up mb-8 flex flex-wrap items-center gap-3">
          <span className="status-pill status-pill--live">
            <span className="h-1.5 w-1.5 rounded-full bg-success pulse-dot" />
            Open to opportunities
          </span>
          <span className="k8s-label">company=cloudera</span>
          <span className="k8s-label">exp=10y</span>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="animate-fade-up min-w-0">
            <p className="section-label mb-5">{profile.title}</p>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-text md:text-5xl xl:text-[3.4rem]">
              Engineering{" "}
              <span className="gradient-text">reliable</span>
              <br />
              cloud-native platforms
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted md:text-xl">
              Hi, I&apos;m{" "}
              <span className="font-semibold text-text">{profile.name}</span> —{" "}
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-text-muted">
              <span className="flex items-center gap-1.5">
                <LocationIcon />
                {profile.location}
              </span>
              <span className="hidden text-border sm:inline">|</span>
              <span className="flex items-center gap-1.5">
                <MicIcon />
                CNCF Speaker · KubeCon
              </span>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary">
                Get in Touch
                <ArrowIcon />
              </a>
              <a
                href={profile.resumePath}
                download="Rajat_Porwal_Resume.pdf"
                className="btn-ghost"
              >
                <DownloadIcon />
                Resume
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[280px] shrink-0 animate-fade-up lg:mx-0 xl:max-w-[320px]">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/15 via-transparent to-violet/10 blur-md" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-accent/20 bg-surface-raised/80 p-1.5 shadow-[0_24px_80px_rgba(6,182,212,0.12)] backdrop-blur-sm">
                <Image
                  src={profile.avatarImage}
                  alt={profile.name}
                  width={320}
                  height={320}
                  priority
                  className="aspect-square w-full rounded-[1.4rem] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { value: "10+", label: "Years Experience", code: "EXP" },
            { value: "2", label: "Conference Talks", code: "TALK" },
            { value: "4+", label: "Tech Articles", code: "BLOG" },
            { value: "CNCF", label: "Community Speaker", code: "OSS" },
          ].map((stat) => (
            <div key={stat.label} className="card card-hover group p-5">
              <p className="font-mono text-[10px] tracking-widest text-accent/60 transition group-hover:text-accent">
                {stat.code}
              </p>
              <p className="mt-2 font-mono text-2xl font-bold text-accent">{stat.value}</p>
              <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        <CareerRollout />
      </div>
    </section>
  );
}

function LocationIcon() {
  return (
    <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg className="h-4 w-4 text-warm" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  );
}
