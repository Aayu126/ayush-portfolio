import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Star } from 'lucide-react';
import { profile } from '../data/profile';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
}

const fallbackRepos: Repo[] = [
  {
    id: 1,
    name: 'Ai_Security_Engineer',
    description: 'Open-source, local-first application security auditing CLI',
    html_url: 'https://github.com/Aayu126/Ai_Security_Engineer',
    language: 'Python',
    stargazers_count: 1,
  },
  {
    id: 2,
    name: 'jacket_store',
    description: 'Suedo Atelier — Full-stack luxury online store with React 18 & FastAPI',
    html_url: 'https://github.com/Aayu126/jacket_store',
    language: 'JavaScript',
    stargazers_count: 0,
  },
  {
    id: 3,
    name: 'calyx-ai-project',
    description: 'Calyx AI — Multi-modal AI assistant (LLM, Vision, STT, TTS)',
    html_url: 'https://github.com/Aayu126/calyx-ai-project',
    language: 'JavaScript',
    stargazers_count: 0,
  },
  {
    id: 4,
    name: 'CINEORA_3D-TicketBooking-plateform',
    description: 'Interactive 3D cinema ticket booking platform',
    html_url: 'https://github.com/Aayu126/CINEORA_3D-TicketBooking-plateform',
    language: 'JavaScript',
    stargazers_count: 0,
  },
  {
    id: 5,
    name: 'InteriorDesignWebsite-',
    description: 'Editorial interior design studio website',
    html_url: 'https://github.com/Aayu126/InteriorDesignWebsite-',
    language: 'TypeScript',
    stargazers_count: 0,
  },
  {
    id: 6,
    name: 'FlyElite-Frontend-',
    description: 'TypeScript flight booking frontend application',
    html_url: 'https://github.com/Aayu126/FlyElite-Frontend-',
    language: 'TypeScript',
    stargazers_count: 0,
  },
];

export function GithubSection() {
  const [repos, setRepos] = useState<Repo[]>(fallbackRepos);

  useEffect(() => {
    let active = true;
    fetch('https://api.github.com/users/Aayu126/repos?sort=updated&per_page=6')
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Repo[]) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setRepos(data);
        }
      })
      .catch(() => {
        // Keep verified static fallback on rate-limit or offline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="github" className="border-b-[1.5px] py-16 sm:py-20" style={{ borderColor: 'var(--border)' }}>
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
              07 // GitHub &amp; Open Source
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
              Recent repositories.
            </h2>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary self-start rounded-md px-4 py-2 text-sm sm:self-auto"
          >
            <Github className="h-4 w-4" />
            <span>Explore My GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, idx) => (
            <motion.a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="card-editorial flex flex-col justify-between rounded-lg p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate font-mono text-sm font-bold" style={{ color: 'var(--ink)' }}>
                    {repo.name}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0" style={{ color: 'var(--muted)' }} />
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {repo.description || 'Public repository on GitHub.'}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between pt-3 font-mono text-xs" style={{ color: 'var(--muted)' }}>
                <span>{repo.language || 'Code'}</span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5" style={{ color: 'var(--blaze)' }} />
                  {repo.stargazers_count}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
