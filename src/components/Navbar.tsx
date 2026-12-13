import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks, profile } from '../data/profile';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('#home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.querySelector(navLinks[i].href);
        if (el && (el as HTMLElement).offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <header
      className="sticky top-0 z-50 border-b-[1.5px] transition-colors duration-200"
      style={{
        backgroundColor: 'var(--paper)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand / Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2 font-mono text-base font-bold tracking-tight"
          style={{ color: 'var(--ink)' }}
        >
          <span
            className="inline-block h-2.5 w-2.5 rounded-none border border-current transition-transform duration-200 group-hover:rotate-45"
            style={{ backgroundColor: 'var(--blaze)' }}
          />
          <span>{profile.handle}</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className="relative px-3 py-1.5 text-sm font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--ink)' : 'var(--muted)',
                }}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px]"
                    style={{ backgroundColor: 'var(--blaze)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="btn-secondary h-9 w-9 rounded-md p-0"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <a
            href={profile.resumeUrl}
            download="Ayush_Chavan_Resume.pdf"
            className="btn-primary rounded-md px-3.5 py-2 text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="btn-secondary h-9 w-9 rounded-md p-0"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="btn-secondary h-9 w-9 rounded-md p-0"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t-[1.5px] md:hidden"
            style={{
              backgroundColor: 'var(--paper-alt)',
              borderColor: 'var(--border)',
            }}
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-2.5 text-sm font-semibold transition-colors"
                    style={{
                      backgroundColor: isActive ? 'var(--paper)' : 'transparent',
                      color: isActive ? 'var(--ink)' : 'var(--muted)',
                      border: isActive ? '1px solid var(--border)' : '1px solid transparent',
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href={profile.resumeUrl}
                download="Ayush_Chavan_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-2 rounded-md px-4 py-2.5 text-sm"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
