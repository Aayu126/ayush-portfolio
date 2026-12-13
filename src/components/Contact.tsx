import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { sendContactEmail } from '../services/emailjs';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOLDOWN_MS = 15_000;

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck || status === 'submitting') return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
      setStatus('error');
      setFeedback('Please fill in all required fields.');
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (cleanMessage.length < 10 || cleanMessage.length > 5000) {
      setStatus('error');
      setFeedback('Message must be between 10 and 5000 characters.');
      return;
    }

    if (Date.now() - lastSubmittedAt < COOLDOWN_MS) {
      setStatus('error');
      setFeedback('Please wait a few seconds before sending another message.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      await sendContactEmail({
        user_name: cleanName,
        user_email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
      });

      setLastSubmittedAt(Date.now());
      setStatus('success');
      setFeedback('Message sent successfully! Thank you for reaching out.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        `Unable to send message right now. Please try again or email me directly at ${profile.email}.`,
      );
    }
  };

  return (
    <section id="contact" className="border-b-[1.5px] py-16 sm:py-20" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--blaze)' }}>
            09 // Contact
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
            Have an Idea? Let&apos;s Build Something Great.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Info */}
          <div className="space-y-4 lg:col-span-5">
            <div className="card-editorial rounded-lg p-6">
              <h3 className="text-lg font-bold" style={{ color: 'var(--ink)' }}>
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                Have an opportunity or project in mind? I&apos;d be happy to connect. Send me a message and I&apos;ll
                get back to you.
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn-secondary rounded-md px-3.5 py-2 text-xs sm:text-sm"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-secondary rounded-md px-3 py-2 text-xs"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check className="h-4 w-4" style={{ color: 'var(--blaze)' }} /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary rounded-md px-3.5 py-2 text-xs"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary rounded-md px-3.5 py-2 text-xs"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Web3Forms Contact Form */}
          <form onSubmit={handleSubmit} noValidate className="card-editorial space-y-4 rounded-lg p-6 sm:p-8 lg:col-span-7">
            {/* Honeypot spam protection */}
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink)' }}>
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-md border-[1.5px] px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                  style={{
                    backgroundColor: 'var(--paper)',
                    borderColor: 'var(--border)',
                    color: 'var(--ink)',
                  }}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink)' }}>
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-md border-[1.5px] px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                  style={{
                    backgroundColor: 'var(--paper)',
                    borderColor: 'var(--border)',
                    color: 'var(--ink)',
                  }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink)' }}>
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project inquiry or role opportunity"
                className="mt-1.5 w-full rounded-md border-[1.5px] px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                style={{
                  backgroundColor: 'var(--paper)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink)',
                }}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block font-mono text-xs font-semibold uppercase" style={{ color: 'var(--ink)' }}>
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or opportunity..."
                className="mt-1.5 w-full rounded-md border-[1.5px] px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2"
                style={{
                  backgroundColor: 'var(--paper)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink)',
                }}
              />
            </div>

            {feedback && (
              <p
                role="status"
                className="rounded-md border px-3.5 py-2.5 text-sm font-medium"
                style={{
                  borderColor: status === 'success' ? 'var(--border)' : 'var(--blaze)',
                  backgroundColor: 'var(--paper)',
                  color: status === 'success' ? 'var(--ink)' : 'var(--blaze)',
                }}
              >
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary rounded-md px-5 py-3 text-sm disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{status === 'submitting' ? 'Sending Message...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
