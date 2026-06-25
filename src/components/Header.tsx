"use client";

import Image from "next/image";
import { useState } from "react";
import { navLinks, profile } from "@/data/profile";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-surface/70 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a href="#" className="group flex items-center gap-3">
          <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-accent/25 transition group-hover:ring-accent/50">
            <Image
              src={profile.avatarImage}
              alt={profile.name}
              width={36}
              height={36}
              className="h-full w-full object-cover object-top"
            />
          </span>
          <div className="hidden sm:block">
            <span className="block text-sm font-semibold text-text">{profile.name}</span>
            <span className="block font-mono text-[10px] text-text-muted">sre · devops · platform engineering</span>
          </div>
        </a>

        <nav className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 font-mono text-xs text-text-muted transition hover:bg-surface-overlay/80 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 text-text-muted md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-border-subtle px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 font-mono text-sm text-text-muted transition hover:bg-surface-overlay hover:text-accent"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
