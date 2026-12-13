import suedoImg from '../assets/images/projects/suedo-atelier.png';
import calyxImg from '../assets/images/projects/calyx-ai.png';
import securityImg from '../assets/images/projects/ai-security-engineer.png';
import cineoraImg from '../assets/images/projects/cineora.png';
import interiorImg from '../assets/images/projects/interior-design-studio.png';
import flyeliteImg from '../assets/images/projects/flyelite.png';
import vedhaImg from '../assets/images/projects/vedha-style.png';
import courseAppImg from '../assets/images/projects/course-app.png';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  contribution: string;
  tech: string[];
  features: string[];
  image: string;
  liveUrl?: string;
  githubUrl: string;
  featured?: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: 'suedo-atelier',
    title: 'Suedo Atelier',
    category: 'Full-Stack Luxury E-Commerce',
    summary:
      'High-performing, customizable luxury online store built with React 18 and FastAPI, featuring sub-200ms API responses, dual payment gateways, and a real-time multi-currency Forex converter.',
    problem:
      'Luxury e-commerce requires fast page loads, secure international and local payment flows, and real-time currency conversion without hitting external exchange-rate API rate limits.',
    contribution:
      'Architected and built both the React 18 + Tailwind CSS frontend and the FastAPI + MySQL backend, deployed with CI/CD on Vercel and Render.',
    tech: ['React 18', 'Vite', 'Python', 'FastAPI', 'MySQL', 'SQLAlchemy ORM', 'Razorpay', 'Stripe', 'JWT', 'Tailwind CSS'],
    features: [
      'Automated payment processing with Razorpay (UPI, QR) for local customers and Stripe 3D-Secure (HMAC-SHA256) for overseas clients.',
      'Real-time multi-currency Forex converter for 10 world currencies using a 2-tier in-memory cache.',
      'Stateless JWT authentication with Bcrypt password encryption and relational database personalization.',
    ],
    liveUrl: 'https://jacket-store-blue.vercel.app',
    githubUrl: 'https://github.com/Aayu126/jacket_store',
    image: suedoImg,
    featured: true,
  },
  {
    id: 'calyx-ai',
    title: 'Calyx AI',
    category: 'Multi-Modal AI Assistant',
    summary:
      'A multi-modal AI assistant combining LLM chat interaction, text-to-image generation, and bidirectional voice recognition with an accessible, audio-visualizing frontend.',
    problem:
      'Integrating multiple AI modalities (chat, vision/image generation, speech-to-text, and text-to-speech) into a single responsive interface without blocking the main UI thread.',
    contribution:
      'Built the React.js frontend, orchestrated non-blocking AI microservices, and designed optimized API request pipelines with automatic model switching.',
    tech: ['React.js', 'JavaScript', 'Generative AI APIs', 'Whisper STT', 'Web Speech TTS', 'REST APIs'],
    features: [
      'LLM-powered conversational chat and text-to-image generation.',
      'Bidirectional voice interaction using Whisper STT and Web Speech TTS with audio visualization.',
      'Non-blocking AI microservice orchestration with graceful error handling and instant prompt construction.',
    ],
    liveUrl: 'https://calyx-ai-project.vercel.app',
    githubUrl: 'https://github.com/Aayu126/calyx-ai-project',
    image: calyxImg,
    featured: true,
  },
  {
    id: 'ai-security-engineer',
    title: 'Ai_Security_Engineer',
    category: 'Security Auditing CLI',
    summary:
      'Open-source, local-first application security auditing CLI built in Python to help developers inspect codebases for common security issues.',
    problem:
      'Developers need a fast, local-first way to run security audits on application codebases without sending proprietary code to external cloud scanners.',
    contribution:
      'Designed and implemented the Python CLI architecture and local-first auditing workflows.',
    tech: ['Python', 'CLI', 'Application Security', 'Open Source'],
    features: [
      'Local-first execution — keeps source code on the developer machine.',
      'Automated security auditing workflows via command-line interface.',
      'Open-source repository on GitHub.',
    ],
    githubUrl: 'https://github.com/Aayu126/Ai_Security_Engineer',
    image: securityImg,
    featured: true,
  },
  {
    id: 'cineora',
    title: 'CINEORA',
    category: '3D Ticket Booking Platform',
    summary:
      'Interactive 3D cinema ticket booking web platform delivering an immersive seat selection and booking experience.',
    problem:
      'Traditional 2D ticket booking interfaces lack spatial context for theater seating and screen angles.',
    contribution:
      'Built the interactive frontend and booking flow, deployed on Vercel.',
    tech: ['JavaScript', 'React', '3D Web UI', 'Vercel'],
    features: [
      'Interactive 3D ticket booking interface.',
      'Streamlined movie and seat selection workflow.',
      'Responsive deployment on Vercel.',
    ],
    liveUrl: 'https://cineora-3d-ticket-booking-plateform.vercel.app',
    githubUrl: 'https://github.com/Aayu126/CINEORA_3D-TicketBooking-plateform',
    image: cineoraImg,
  },
  {
    id: 'interior-design-studio',
    title: 'Interior Design Studio',
    category: 'Creative Agency Website',
    summary:
      'Modern TypeScript web application for an interior design studio showcasing spatial projects, services, and visual storytelling.',
    problem:
      'Design studios need a clean, high-contrast digital showcase that highlights photography and architectural aesthetics without visual clutter.',
    contribution:
      'Developed the responsive TypeScript frontend with structured project galleries and smooth navigation.',
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
    features: [
      'Clean editorial layout tailored for architectural and interior photography.',
      'Responsive multi-device navigation and project showcase.',
      'Type-safe component architecture.',
    ],
    liveUrl: 'https://interior-design-website-gray.vercel.app',
    githubUrl: 'https://github.com/Aayu126/InteriorDesignWebsite-',
    image: interiorImg,
  },
  {
    id: 'flyelite',
    title: 'FlyElite',
    category: 'Flight Booking Frontend',
    summary:
      'TypeScript-powered flight booking frontend featuring route search, clean travel UI, and responsive booking flows.',
    problem:
      'Flight booking interfaces often overwhelm users with cluttered forms and poor mobile responsiveness.',
    contribution:
      'Engineered the TypeScript frontend with a focus on clarity, responsive layout, and intuitive search.',
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
    features: [
      'Clean flight search and booking interface.',
      'Type-safe state management and component structure.',
      'Mobile-responsive travel UI.',
    ],
    liveUrl: 'https://fly-elite-frontend.vercel.app',
    githubUrl: 'https://github.com/Aayu126/FlyElite-Frontend-',
    image: flyeliteImg,
  },
  {
    id: 'vedha-style',
    title: 'Vedha Style',
    category: 'Fashion & Style Studio',
    summary:
      'TypeScript-powered fashion and style studio web application featuring curated lookbooks, responsive collections, and modern editorial presentation.',
    problem:
      'Fashion and style brands need a fast, visually cohesive storefront that highlights collections cleanly across desktop and mobile.',
    contribution:
      'Built the TypeScript + React frontend with responsive layout architecture and deployed on Vercel.',
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
    features: [
      'Editorial collection and style showcase.',
      'Type-safe React component architecture.',
      'Responsive mobile-first layout deployed on Vercel.',
    ],
    liveUrl: 'https://vedha-style-studio.vercel.app',
    githubUrl: 'https://github.com/Aayu126/vedha-style-studio',
    image: vedhaImg,
  },
  {
    id: 'course-app',
    title: 'Course App',
    category: 'Learning & Course Platform',
    summary:
      'JavaScript web application for browsing and exploring structured courses with a clean, responsive user interface.',
    problem:
      'Learners benefit from a distraction-free interface to discover and navigate course offerings.',
    contribution:
      'Developed the frontend application in JavaScript and deployed it to Vercel.',
    tech: ['JavaScript', 'React', 'CSS3', 'Vercel'],
    features: [
      'Structured course browsing and discovery UI.',
      'Responsive layout for desktop and mobile learners.',
      'Deployed on Vercel.',
    ],
    liveUrl: 'https://course-app-theta-two.vercel.app/login',
    githubUrl: 'https://github.com/Aayu126/course-app',
    image: courseAppImg,
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  website?: string;
  period: string;
  type: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: 'Frontend Developer Intern',
    company: 'The Bin Tech',
    website: 'https://thebin.tech',
    period: 'Jun 2026 – Jul 2026',
    type: 'Internship',
    highlights: [
      'Completed a frontend developer internship, demonstrating strong technical skills, professionalism, and dedication.',
    ],
  },
  {
    role: 'Front End Developer (Client)',
    company: 'Neelambari Estate Stays',
    website: 'https://neelambariestatestays.com',
    period: 'Nov 2025 – Jan 2026',
    type: 'Client Project',
    highlights: [
      'Re-designed and developed a responsive online "stay and experience" system incorporating a searchable database of properties and bespoke booking functionality.',
      'Optimized mobile-first UI with component code splitting, lazy loading, and asset compression, increasing page speed by 40%.',
      'Constructed a reusable component kit to standardize UI and minimize code redundancy, accelerating feature creation.',
      'Improved online purchasing functionality through clear step-by-step booking procedures, easy navigation, and strong client-side validation.',
    ],
  },
];

export const certifications = [
  {
    title: 'Frontend Web Development',
    issuer: 'Coursevita',
    tag: 'WEB DEV',
  },
  {
    title: 'Technology & Analytics Job Sim',
    issuer: 'Deloitte',
    tag: 'ANALYTICS',
  },
  {
    title: 'Data Analytics & AI Fundamentals',
    issuer: 'Oneroadmap',
    tag: 'AI / DATA',
  },
] as const;
