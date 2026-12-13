import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import { profile } from '../data/profile';

export function Resume() {
  return (
    <section
      id="resume"
      className="border-b-[1.5px] py-16 sm:py-20"
      style={{ backgroundColor: 'var(--paper-alt)', borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="card-editorial flex flex-col items-start justify-between gap-6 rounded-lg p-6 sm:flex-row sm:items-center sm:p-8"
          style={{ backgroundColor: 'var(--paper)' }}
        >
          <div className="flex items-start gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border-[1.5px]"
              style={{
                backgroundColor: 'var(--paper-alt)',
                borderColor: 'var(--border)',
                color: 'var(--blaze)',
              }}
            >
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--blaze)' }}>
                08 // Resume
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: 'var(--ink)' }}>
                Want the full PDF summary?
              </h2>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                Download my latest resume covering my B.Tech CSE (AI/ML) education, internship &amp; client work,
                full-stack projects, and technical skills.
              </p>
            </div>
          </div>

          <a
            href={profile.resumeUrl}
            download="Ayush_Chavan_Resume.pdf"
            className="btn-primary shrink-0 rounded-md px-5 py-3 text-sm sm:text-base"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
