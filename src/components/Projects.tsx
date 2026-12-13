import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, type ProjectItem } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-project-card]', {
        y: 22,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="border-b-[1.5px] py-16 sm:py-20" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--blaze)' }}>
              03 // Featured Projects
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
              Selected builds &amp; case studies.
            </h2>
          </div>
          <p className="max-w-md text-sm" style={{ color: 'var(--muted)' }}>
            Verified full-stack applications, AI assistants, and developer tools. Click any project for architecture &amp;
            implementation details.
          </p>
        </motion.div>

        <div ref={gridRef} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              data-project-card
              className="card-editorial group flex flex-col justify-between overflow-hidden rounded-lg"
            >
              <div>
                {/* Real Project Screenshot */}
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden border-b-[1.5px]"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--paper)' }}
                >
                  {project.liveUrl && (
                    <span
                      className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 border-[1.5px] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: '#ff5a36',
                        color: '#111111',
                        borderColor: '#111111',
                      }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                      LIVE
                    </span>
                  )}
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.category} screenshot`}
                    className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--blaze)' }}
                    >
                      {project.category}
                    </span>
                    {project.featured && (
                      <span
                        className="rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase"
                        style={{
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--paper)',
                          color: 'var(--ink)',
                        }}
                      >
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-xl font-extrabold tracking-tight" style={{ color: 'var(--ink)' }}>
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 5).map((t) => (
                      <span key={t} className="tag-mono rounded text-[11px]">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="tag-mono rounded text-[11px]">+{project.tech.length - 5}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mx-6 mb-6 mt-6 flex flex-wrap items-center gap-2.5 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary rounded-md px-3 py-1.5 text-xs"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary rounded-md px-3 py-1.5 text-xs"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="ml-auto inline-flex items-center gap-1 font-mono text-xs font-semibold underline decoration-2 underline-offset-4 transition-colors hover:opacity-80"
                  style={{ color: 'var(--ink)', textDecorationColor: 'var(--blaze)' }}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Details</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="card-editorial relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-lg p-5 sm:p-8"
              style={{ backgroundColor: 'var(--paper)' }}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="btn-secondary absolute right-4 top-4 h-8 w-8 rounded-md p-0"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--blaze)' }}>
                {selectedProject.category}
              </span>
              <h3 className="mt-1.5 text-2xl font-extrabold" style={{ color: 'var(--ink)' }}>
                {selectedProject.title}
              </h3>

              <div className="mt-5 space-y-4 text-sm leading-relaxed">
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase" style={{ color: 'var(--ink)' }}>
                    Problem
                  </h4>
                  <p className="mt-1" style={{ color: 'var(--muted)' }}>
                    {selectedProject.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase" style={{ color: 'var(--ink)' }}>
                    My Contribution
                  </h4>
                  <p className="mt-1" style={{ color: 'var(--muted)' }}>
                    {selectedProject.contribution}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase" style={{ color: 'var(--ink)' }}>
                    Key Implemented Features
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1.5 pl-5" style={{ color: 'var(--muted)' }}>
                    {selectedProject.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase" style={{ color: 'var(--ink)' }}>
                    Tech Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="tag-mono rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary rounded-md px-4 py-2 text-sm"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary rounded-md px-4 py-2 text-sm"
                >
                  <Github className="h-4 w-4" />
                  <span>View Repository</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
