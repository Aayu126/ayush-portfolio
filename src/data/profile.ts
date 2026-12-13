export const profile = {
  name: 'Ayush Chavan',
  fullName: 'Ayush Vijay Chavan',
  handle: 'ayush.dev',
  role: 'Full Stack Developer & AI/ML Engineer',
  location: 'Mumbai, Maharashtra',
  availability: 'Open to Frontend & Full-Stack Developer Opportunities',
  email: 'ayushchavan1980@gmail.com',
  phone: '+91-842166308',
  github: 'https://github.com/Aayu126',
  linkedin: 'https://linkedin.com/in/ayush-chavan-b2557335b',
  resumeUrl: '/Ayush_Chavan_Resume.pdf',
  hero: {
    heading: "Hi, I'm Ayush Chavan.",
    subheading: 'Full Stack Developer building fast web apps and AI-powered tools.',
    description:
      'I am a Computer Science (AI & ML) graduate who builds responsive web applications with React.js, TypeScript, Python, FastAPI, and MySQL.',
  },
  education: {
    degree: 'B.Tech in Computer Science Engineering (AI/ML)',
    university: 'Sandip University, Nashik, Maharashtra',
    period: '2022 – 2026',
  },
} as const;

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const;
