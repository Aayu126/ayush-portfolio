import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Sparkles } from 'lucide-react';

const pillars = [
  {
    icon: Code2,
    title: 'Frontend Development',
    text: 'Built responsive web interfaces using React.js, TypeScript, HTML5, CSS3, and Tailwind CSS.',
  },
  {
    icon: Cpu,
    title: 'AI & Machine Learning',
    text: 'Integrated Generative AI, LLM chat, image generation, and voice tools into practical web apps.',
  },
  {
    icon: Database,
    title: 'Backend & Databases',
    text: 'Developed REST APIs with Python, FastAPI, Node.js, MySQL, and SQLAlchemy ORM.',
  },
  {
    icon: Sparkles,
    title: 'UI Design & Tooling',
    text: 'Designed clean layouts in Figma and deployed projects using Git, GitHub, Vercel, and Render.',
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
            Building useful software with clear code.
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
              I hold a <strong style={{ color: 'var(--ink)' }}>B.Tech in Computer Science Engineering (AI &amp; ML)</strong>{' '}
              from Sandip University, Nashik. I enjoy building websites and full-stack web applications that are easy to
              use and reliable.
            </p>
            <p>
              Through internships, client projects, and personal builds, I have worked with{' '}
              <strong style={{ color: 'var(--ink)' }}>React.js, JavaScript, TypeScript, Python, FastAPI,</strong> and{' '}
              <strong style={{ color: 'var(--ink)' }}>MySQL</strong>. My work includes e-commerce stores with Razorpay
              and Stripe payments, AI assistants, and responsive booking platforms.
            </p>
            <p>
              I am focused on writing clean code, learning from real-world projects, and growing as a Frontend, Full
              Stack, or AI/ML Developer.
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
