import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Code2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences, projects } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

const journeyProjectIds = new Set([
  'calyx-ai',
  'suedo-atelier',
  'ai-security-engineer',
  'cineora',
  'vedha-style',
  'course-app',
]);

export function Experience() {
  const independentProjects = projects.filter((p) => journeyProjectIds.has(p.id));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-timeline-track]').forEach((track) => {
        gsap.from(track, {
          scaleY: 0,
          transformOrigin: 'top center',
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: track,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="border-b-[1.5px] py-16 sm:py-20"
      style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--blaze)' }}>
            04 // Experience &amp; Building Journey
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
            Experience &amp; Building Journey
          </h2>
        </motion.div>

        {/* Category A — Professional Experience */}
        <div className="mt-10">
          <div className="mb-6 flex items-center gap-2.5">
            <Briefcase className="h-4 w-4" style={{ color: 'var(--blaze)' }} />
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--ink)' }}>
              Category A — Professional Experience
            </h3>
          </div>

          <div data-timeline-track className="relative space-y-6 border-l-[1.5px] pl-6 sm:pl-8" style={{ borderColor: 'var(--border)' }}>
            {experiences.map((exp, idx) => (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="card-editorial relative rounded-lg p-6"
                style={{ backgroundColor: 'var(--paper)' }}
              >
                <span
                  className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-[1.5px] sm:-left-[39px]"
                  style={{ backgroundColor: 'var(--blaze)', borderColor: 'var(--border)' }}
                />

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h4 className="text-lg font-extrabold" style={{ color: 'var(--ink)' }}>
                      {exp.role}
                    </h4>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-sm font-semibold" style={{ color: 'var(--muted)' }}>
                      <span>{exp.company}</span>
                      {exp.website && (
                        <>
                          <span>•</span>
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 underline decoration-1 underline-offset-4 hover:opacity-80"
                            style={{ color: 'var(--ink)' }}
                          >
                            <span>{exp.website.replace(/^https?:\/\//, '')}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <span className="tag-mono rounded">{exp.type}</span>
                    <span className="font-mono text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                      {exp.period}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Category B — Independent Projects & Development */}
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-2.5">
            <Code2 className="h-4 w-4" style={{ color: 'var(--blaze)' }} />
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--ink)' }}>
              Category B — Independent Projects &amp; Development
            </h3>
          </div>

          <div className="relative space-y-5 border-l-[1.5px] pl-6 sm:pl-8" style={{ borderColor: 'var(--border)' }}>
            {independentProjects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="card-editorial relative rounded-lg p-5 sm:p-6"
                style={{ backgroundColor: 'var(--paper)' }}
              >
                <span
                  className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-[1.5px] sm:-left-[39px]"
                  style={{ backgroundColor: 'var(--paper)', borderColor: 'var(--border)' }}
                />

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h4 className="text-base font-extrabold sm:text-lg" style={{ color: 'var(--ink)' }}>
                      {proj.title}
                    </h4>
                    <p className="font-mono text-xs" style={{ color: 'var(--blaze)' }}>
                      {proj.category}
                    </p>
                  </div>

                  <a
                    href={proj.liveUrl || proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary self-start rounded-md px-3 py-1.5 text-xs sm:self-center"
                  >
                    <span>{proj.liveUrl ? 'View Live' : 'View Repo'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {proj.summary}
                </p>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink)' }}>
                  <strong>Contribution:</strong> {proj.contribution}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.tech.slice(0, 6).map((t) => (
                    <span key={t} className="tag-mono rounded text-[11px]">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
