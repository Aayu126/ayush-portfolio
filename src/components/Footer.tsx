import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { navLinks, profile } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10" style={{ backgroundColor: 'var(--paper-alt)' }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-base font-bold" style={{ color: 'var(--ink)' }}>
              {profile.name}
            </p>
            <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
              {profile.role} • {profile.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-4 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:underline"
                style={{ color: 'var(--muted)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-secondary h-9 w-9 rounded-md p-0"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="btn-secondary h-9 w-9 rounded-md p-0"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="btn-primary h-9 w-9 rounded-md p-0"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          className="mt-8 border-t pt-6 font-mono text-xs"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--muted)' }}
        >
          © {year} {profile.fullName}. Built with React, TypeScript &amp; Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
