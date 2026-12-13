import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { certifications } from '../data/projects';

export function Certifications() {
  return (
    <section
      id="certifications"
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
            06 // Certifications
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
            Verified credentials.
          </h2>
        </motion.div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="card-editorial group rounded-lg p-5"
              style={{ backgroundColor: 'var(--paper)' }}
            >
              <div className="flex items-center justify-between">
                <Award className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" style={{ color: 'var(--blaze)' }} />
                <span className="tag-mono rounded text-[10px]">{cert.tag}</span>
              </div>
              <h3 className="mt-4 text-base font-bold leading-snug" style={{ color: 'var(--ink)' }}>
                {cert.title}
              </h3>
              <p className="mt-1 font-mono text-xs" style={{ color: 'var(--muted)' }}>
                Issued by {cert.issuer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
