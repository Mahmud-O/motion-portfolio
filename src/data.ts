// All content is real: projects and live URLs come from the original
// portfolio's data file; experience and education come from Mahmoud's CV.
// Images are remote raw.githubusercontent.com URLs pointing at the
// Mahmud-O/my-portfolio repo — this repo stays text-only.

const RAW =
  'https://raw.githubusercontent.com/Mahmud-O/my-portfolio/master/public/img'

export const socials = {
  github: 'https://github.com/Mahmud-O',
  linkedin: 'https://www.linkedin.com/in/ma252002/',
  whatsapp: 'https://wa.me/201016074277',
  facebook: 'https://www.facebook.com/mahmoud.osama.550367',
  email: 'mahmoud4h5@gmail.com',
}

export const portraits = {
  hero: `${RAW}/gen/modern%20style%203.png`,
  footer: `${RAW}/gen/modern%20style%20avatar.png`,
}

export interface Project {
  title: string
  description: string
  tags: string[]
  image: string
  liveUrl: string
  year: number
}

export const projects: Project[] = [
  {
    title: 'PrepYou.ai Waiting List',
    description:
      'Full-pipeline AI interview preparation platform — from CV review and MCQ assessment to live technical interviews with a coding challenge, powered by AI integrations, Shadcn UI and Framer Motion.',
    tags: ['React', 'AI Integration', 'Shadcn UI', 'Framer Motion'],
    image: `${RAW}/projects/project-16.jpg`,
    liveUrl: 'https://prepyouai-waiting-list.vercel.app/',
    year: 2026,
  },
  {
    title: 'XSPEED — Express Logistics',
    description:
      'The fastest regional and international express logistics in Egypt and MENA. Real-time telemetry tracking, competitive freight rates, and 220+ global trade corridors.',
    tags: ['Next.js', 'Redux Toolkit', 'React Query', 'Tailwind CSS'],
    image: `${RAW}/projects/project-18.png`,
    liveUrl: 'https://exspeeds.com',
    year: 2026,
  },
  {
    title: 'ShopFlow-ECommerce',
    description:
      'Production-grade e-commerce platform featuring centralized state via Redux Toolkit, server-state caching with React Query, and a fully responsive storefront styled with Tailwind CSS.',
    tags: ['React', 'Redux Toolkit', 'React Query', 'Tailwind CSS'],
    image: `${RAW}/projects/project-01.png`,
    liveUrl: 'https://shopflow-alpha.vercel.app/',
    year: 2024,
  },
  {
    title: 'Ali-Dynasty-Chronicles',
    description:
      'Interactive bilingual historical platform chronicling the Muhammad Ali Pasha dynasty (1805–1952), featuring scroll-driven GSAP timeline animations and full Arabic/English language support.',
    tags: ['React', 'GSAP', 'TypeScript', 'i18n'],
    image: `${RAW}/projects/project-07.jpg`,
    liveUrl: 'https://ali-dynasty-chronicles.vercel.app',
    year: 2025,
  },
  {
    title: 'Streamflix-Clone',
    description:
      'Feature-rich Netflix clone with secure JWT authentication, protected route guards, dynamic search with debounced queries, and a pixel-perfect responsive UI.',
    tags: ['React', 'JWT Auth', 'Protected Routes', 'TMDB API'],
    image: `${RAW}/projects/project-06.jpg`,
    liveUrl: 'https://stream25flix.vercel.app',
    year: 2025,
  },
  {
    title: 'CreatorPreneur-Landing-Page',
    description:
      'High-conversion landing page powered by Sanity CMS for dynamic content, featuring full RTL/LTR layout support, dark mode theming, and fluid scroll animations via Framer Motion.',
    tags: ['React', 'Sanity CMS', 'Framer Motion', 'RTL'],
    image: `${RAW}/projects/project-03.jpg`,
    liveUrl: 'https://creatorpreneur-academy.netlify.app/',
    year: 2024,
  },
  {
    title: 'Elrouby-World-Template',
    description:
      'Clean agency/portfolio template meticulously converted from PSD to semantic, accessible HTML and modular CSS with responsive breakpoints.',
    tags: ['HTML5', 'CSS3', 'Responsive', 'Accessibility'],
    image: `${RAW}/projects/project-14.jpg`,
    liveUrl: 'https://Mahmud-O.github.io/HTML_And_CSS_Template_Three/',
    year: 2025,
  },
  {
    title: 'Weather-App',
    description:
      'Glassmorphism-styled weather dashboard with real-time API fetching, 5-day forecasts, and geolocation-based city detection — built with Vanilla JavaScript.',
    tags: ['JavaScript', 'REST API', 'Geolocation'],
    image: `${RAW}/projects/project-05.jpg`,
    liveUrl: 'https://Mahmud-O.github.io/Weather-Dashboard/',
    year: 2024,
  },
]

export interface ExperienceItem {
  role: string
  org: string
  location: string
  period: string
  current?: boolean
  points: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Freelance Full Stack Developer',
    org: 'Self-Employed',
    location: 'Cairo, Egypt',
    period: '2025 — Present',
    current: true,
    points: [
      'SaaS student & teacher management dashboard in Next.js, TypeScript, Zustand and Apache ECharts with NextAuth, plus a companion Flutter app.',
      'Modernized a bilingual Arabic/English logistics platform from WordPress to Next.js with a Laravel backend.',
      'XSPEED blog and SEO work, plus a Shopify product page.',
    ],
  },
  {
    role: 'Full Stack Developer Trainee',
    org: 'Digital Pioneers Initiative (Digilians) — Egyptian Military Academy',
    location: 'Cairo, Egypt',
    period: 'Jan 2026 — Jun 2026',
    points: [
      'Full-stack training with the Digital Pioneers Initiative at the Egyptian Military Academy.',
    ],
  },
  {
    role: 'Front-End Developer Trainee',
    org: 'Information Technology Institute (ITI)',
    location: 'Benha, Egypt',
    period: 'Aug 2025 — Sep 2025',
    points: [
      'Built StreamFlix — a Netflix-style streaming app that achieved 1st place among the graduation training projects.',
    ],
  },
  {
    role: "BSc Mathematics and Computer Science",
    org: 'Faculty of Science, Benha University',
    location: 'Benha, Egypt',
    period: 'Sep 2021 — Jun 2025',
    points: ['Bachelor’s degree in Mathematics and Computer Science.'],
  },
]

export const skills = [
  'Next.js',
  'React 19',
  'TypeScript',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'GraphQL',
  'Socket.io',
  'Redux Toolkit',
  'Zustand',
  'TanStack Query',
  'Tailwind CSS',
  'shadcn/ui',
  'Supabase',
  'Firebase',
  'Docker',
  'GitHub Actions',
]

export interface Service {
  title: string
  description: string
  image: string
  tags: string[]
}

export const services: Service[] = [
  {
    title: 'Full-Stack Web Apps',
    description:
      'Complete products from database to deployment — dashboards, SaaS platforms and stores built with the MERN stack and Next.js.',
    image: `${RAW}/services/fullstack.png`,
    tags: ['Next.js', 'MERN', 'SaaS'],
  },
  {
    title: 'Front-End Development',
    description:
      'Fast, responsive interfaces in React and TypeScript — smooth motion, accessible markup and pixel-clean layouts on every screen.',
    image: `${RAW}/services/frontend.png`,
    tags: ['React 19', 'TypeScript', 'Tailwind'],
  },
  {
    title: 'Back-End & APIs',
    description:
      'Node.js and Express APIs, authentication, real-time features with Socket.io and GraphQL — the engine behind the interface.',
    image: `${RAW}/services/backend.png`,
    tags: ['Node.js', 'Express', 'GraphQL'],
  },
  {
    title: 'Databases & Data',
    description:
      'Data models that scale — MongoDB and PostgreSQL, plus Supabase and Firebase when the project needs to move fast.',
    image: `${RAW}/services/database.png`,
    tags: ['MongoDB', 'PostgreSQL', 'Supabase'],
  },
  {
    title: 'UI / UX Design',
    description:
      'Interfaces designed around the visitor: clear hierarchy, honest copy and flows that turn visits into messages and sales.',
    image: `${RAW}/services/uiux.png`,
    tags: ['shadcn/ui', 'Figma', 'Responsive'],
  },
  {
    title: 'Performance & SEO',
    description:
      'Sites that load fast and rank — Core Web Vitals, Lighthouse and on-page SEO baked in from the first commit, not bolted on later.',
    image: `${RAW}/services/performance.png`,
    tags: ['Lighthouse', 'SEO', 'Core Web Vitals'],
  },
]

export const scenes = [
  { id: 'intro', label: '01 · Intro' },
  { id: 'about', label: '02 · About' },
  { id: 'work', label: '03 · Work' },
  { id: 'journey', label: '04 · Journey' },
  { id: 'services', label: '05 · Services' },
  { id: 'contact', label: '06 · Contact' },
]
