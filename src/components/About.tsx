import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Sparkles } from 'lucide-react';

const pillars = [
  {
    icon: Code2,
    title: 'Full-Stack Engineering',
    text: 'Building responsive SPAs with React 18, Next.js, and TypeScript paired with FastAPI and MySQL backends.',
  },
  {
    icon: Cpu,
    title: 'AI/ML & Multi-Modal Systems',
    text: 'Integrating LLMs, image generation, Whisper STT, and Web Speech TTS into non-blocking user experiences.',
  },
  {
    icon: Database,
    title: 'Data & Performance',
    text: 'Optimizing Core Web Vitals, in-memory caching, and relational data models for sub-200ms API responses.',
  },
  {
    icon: Sparkles,
    title: 'Design-First Craft',
    text: 'Translating Figma concepts into accessible, WCAG-aligned interfaces with clean component architecture.',
  },
];

export function About() {
  return (
    <section id="about" className="border-b-[1.5px] py-16 sm:py-20" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--blaze)' }}>
            01 // About Me
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
            Engineering practical products with clarity &amp; speed.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="space-y-4 text-base leading-relaxed lg:col-span-6"
            style={{ color: 'var(--muted)' }}
          >
            <p>
              I&apos;m a Computer Science Engineering graduate specializing in{' '}
              <strong style={{ color: 'var(--ink)' }}>Artificial Intelligence and Machine Learning</strong> from Sandip
              University, Nashik. My focus sits at the intersection of modern frontend craft, reliable backend
              architecture, and applied AI.
            </p>
            <p>
              Across internships, client work, and personal builds, I&apos;ve designed and shipped full-stack
              applications using <strong style={{ color: 'var(--ink)' }}>React 18, TypeScript, Python, FastAPI,</strong>{' '}
              and <strong style={{ color: 'var(--ink)' }}>MySQL</strong>—including dual payment gateways (Razorpay &amp;
              Stripe), real-time Forex caching, and multi-modal AI assistants.
            </p>
            <p>
              I care deeply about measurable performance, clean component systems, and solving real-world problems
              through thoughtful software.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="card-editorial rounded-lg p-5"
                >
                  <div
                    className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md border-[1.5px]"
                    style={{
                      backgroundColor: 'var(--paper)',
                      borderColor: 'var(--border)',
                      color: 'var(--blaze)',
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {pillar.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
