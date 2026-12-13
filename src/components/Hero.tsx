import { useEffect, useRef } from 'react';
import { ArrowRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import gsap from 'gsap';
import profilePhoto from '../assets/images/ayush-profile.jpg';
import { profile } from '../data/profile';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('[data-hero-stagger]', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
      }).from(
        '[data-hero-photo]',
        {
          clipPath: 'inset(0 0 100% 0)',
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
        },
        '-=0.35',
      );
    }, heroRef);

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (pointer: fine)', () => {
      const photo = heroRef.current?.querySelector('[data-hero-photo]') as HTMLElement | null;
      if (!photo) return;
      const xTo = gsap.quickTo(photo, 'x', { duration: 0.4, ease: 'power2.out' });
      const yTo = gsap.quickTo(photo, 'y', { duration: 0.4, ease: 'power2.out' });
      const onMove = (e: MouseEvent) => {
        const rect = heroRef.current!.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        xTo(nx * 10);
        yTo(ny * 10);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };
      const el = heroRef.current!;
      el.addEventListener('mousemove', onMove, { passive: true });
      el.addEventListener('mouseleave', onLeave);
      return () => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      };
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden border-b-[1.5px] pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20"
      style={{
        borderColor: 'var(--border)',
        backgroundImage: 'radial-gradient(var(--border-subtle) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.22fr_1fr] lg:gap-12">
          {/* Left Column (~55%) — Editorial Intro */}
          <div>
            {/* Availability Badge */}
            <div
              data-hero-stagger
              className="mb-6 inline-flex items-center gap-2.5 rounded-md border-[1.5px] px-3 py-1.5 font-mono text-xs font-medium"
              style={{
                backgroundColor: 'var(--paper-alt)',
                borderColor: 'var(--border)',
                color: 'var(--ink)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  style={{ backgroundColor: 'var(--blaze)' }}
                />
                <span
                  className="relative inline-flex h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--blaze)' }}
                />
              </span>
              <span>{profile.availability}</span>
            </div>

            {/* Main Heading */}
            <h1
              data-hero-stagger
              className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight"
              style={{ color: 'var(--ink)' }}
            >
              {profile.hero.heading}
            </h1>

            {/* Supporting Headline */}
            <p
              data-hero-stagger
              className="mt-4 text-xl font-bold leading-snug sm:text-2xl"
              style={{ color: 'var(--blaze)' }}
            >
              {profile.hero.subheading}
            </p>

            {/* Short Description */}
            <p
              data-hero-stagger
              className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--muted)' }}
            >
              {profile.hero.description}
            </p>

            {/* Location & Role Metadata */}
            <div
              data-hero-stagger
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-sm"
              style={{ color: 'var(--muted)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" style={{ color: 'var(--blaze)' }} />
                {profile.location}
              </span>
              <span>•</span>
              <span>{profile.role}</span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div data-hero-stagger className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#projects" className="btn-primary rounded-md px-5 py-3 text-sm sm:text-base">
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={profile.resumeUrl}
                download="Ayush_Chavan_Resume.pdf"
                className="btn-secondary rounded-md px-5 py-3 text-sm sm:text-base"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ayush Chavan on GitHub"
                className="btn-secondary rounded-md px-3.5 py-3 text-sm"
              >
                <Github className="h-4 w-4" />
                <span className="hidden sm:inline">GitHub</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ayush Chavan on LinkedIn"
                className="btn-secondary rounded-md px-3.5 py-3 text-sm"
              >
                <Linkedin className="h-4 w-4" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column (~45%) — Uploaded Photograph in Large Editorial Frame */}
          <div className="flex justify-center lg:justify-end">
            <div data-hero-photo className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]">
              <div className="card-editorial overflow-hidden rounded-lg p-2.5">
                <div
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-md border-[1.5px] lg:h-[430px]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <img
                    src={profilePhoto}
                    alt="Ayush Vijay Chavan — Full-Stack Developer and AI/ML Engineer"
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Tilted Editorial Name Sticker (BugBlazer-style) */}
              <div
                className="absolute -bottom-3 -left-2 z-10 -rotate-3 rounded-md border-2 px-3.5 py-1.5 font-mono text-xs font-bold sm:text-sm"
                style={{
                  backgroundColor: 'var(--paper)',
                  color: 'var(--ink)',
                  borderColor: 'var(--border)',
                  boxShadow: '3px 3px 0 var(--shadow)',
                }}
              >
                {profile.name}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
