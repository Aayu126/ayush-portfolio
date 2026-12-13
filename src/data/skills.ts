export interface SkillCategory {
  title: string;
  tag: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Development',
    tag: '01 / UI & CLIENT',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React 18', 'Next.js', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'Backend & APIs',
    tag: '02 / SERVER',
    items: ['Python 3.11+', 'FastAPI (ASGI/Async)', 'Node.js', 'REST APIs', 'Pydantic v2', 'JWT Authentication', 'Microservices'],
  },
  {
    title: 'Database & ORM',
    tag: '03 / DATA',
    items: ['MySQL', 'SQL', 'SQLAlchemy ORM', 'SQLite'],
  },
  {
    title: 'Data Analytics',
    tag: '04 / ANALYTICS',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Power BI'],
  },
  {
    title: 'AI / ML & Payments',
    tag: '05 / INTELLIGENCE',
    items: ['Machine Learning', 'Generative AI', 'Hugging Face', 'Multi-modal AI (LLM, Vision, STT, TTS)', 'Razorpay (UPI/QR)', 'Stripe (3D-Secure)'],
  },
  {
    title: 'Design & Tooling',
    tag: '06 / CRAFT',
    items: ['Figma', 'UI/UX Design', 'Adobe Illustrator', 'Git & GitHub', 'Vercel Edge', 'Render', 'Postman', 'Uvicorn'],
  },
];
