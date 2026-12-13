import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';

export function Skills() {
  return (
    <section
      id="skills"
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
            02 // Technical Skills
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
            Tools &amp; technologies I build with.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="card-editorial rounded-lg p-6"
              style={{ backgroundColor: 'var(--paper)' }}
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--blaze)' }}>
                {category.tag}
              </span>
              <h3 className="mt-1.5 text-lg font-bold" style={{ color: 'var(--ink)' }}>
                {category.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span key={item} className="tag-mono rounded">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
