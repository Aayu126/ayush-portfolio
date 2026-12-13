import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';

export function Education() {
  return (
    <section id="education" className="border-b-[1.5px] py-16 sm:py-20" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--blaze)' }}>
            05 // Education
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
            Academic foundation.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="card-editorial mt-8 rounded-lg p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border-[1.5px]"
                style={{
                  backgroundColor: 'var(--paper)',
                  borderColor: 'var(--border)',
                  color: 'var(--blaze)',
                }}
              >
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold" style={{ color: 'var(--ink)' }}>
                  {profile.education.degree}
                </h3>
                <p className="mt-1 text-base font-medium" style={{ color: 'var(--muted)' }}>
                  {profile.education.university}
                </p>
              </div>
            </div>
            <span className="tag-mono self-start rounded sm:self-center">{profile.education.period}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
