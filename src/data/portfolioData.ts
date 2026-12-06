import type {
  FeaturedCaseStudy,
  NavLinkItem,
  PersonalInfo,
  Project,
  SelectedWorkIndexItem,
  ServiceItem,
  SocialLink,
  ToolTile,
  VibeIndexItem,
  VibeStep,
} from '../types/portfolio'

const contactEmail = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() ?? ''
const rawWhatsapp = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') ?? ''
const whatsappNumber = rawWhatsapp.length === 10 ? `91${rawWhatsapp}` : rawWhatsapp

export const personalInfo: PersonalInfo = {
  name: 'Nilesh Bagul',
  initials: 'NB',
  availability: 'Available for new projects',
  aboutBio:
    "I'm an aspiring DevOps Engineer and AI-assisted developer who enjoys building real-world applications. I focus on modern web technologies, cloud deployment, automation and continuously improving how software is built and delivered.",
  aboutExtendedBio: [
    'My journey is fueled by curiosity about how software delivers tangible value to people and communities.',
    'Rather than focusing on theoretical concepts alone, I build hands-on applications—from civic reporting tools to environmental advocacy platforms. I actively leverage modern AI workflows to accelerate design-to-deployment while diving deep into Linux, system infrastructure, and automation pipelines.',
    'I believe that great software is grounded in empathy, simplicity, and rock-solid reliability.',
  ],
  email: contactEmail,
  whatsappNumber,
  location: 'India, remote-ready',
}

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/nileshsonar00002-eng',
    ariaLabel: 'Nilesh Bagul on GitHub (opens in new tab)',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/nileshbagul',
    ariaLabel: 'Nilesh Bagul on LinkedIn (opens in new tab)',
    icon: 'linkedin',
  },
]

export const navLinks: NavLinkItem[] = [
  { name: 'Work', href: '#work' },
  { name: 'Services', href: '#services' },
  { name: 'Tools', href: '#tools' },
  { name: 'Contact', href: '#contact' },
]

export const selectedWorkIndex: SelectedWorkIndexItem[] = [
  {
    number: '01',
    title: 'O2CITY',
    category: 'Air quality',
    href: '#featured-case-study',
  },
  {
    number: '02',
    title: 'RoadTok',
    category: 'Civic tech',
    href: '#project-roadtok',
  },
  {
    number: '03',
    title: 'Save Sahyadri',
    category: 'Awareness',
    href: '#project-save-sahyadri',
  },
  {
    number: '04',
    title: 'quitzZ',
    category: 'Health app',
    href: '#project-quitzz',
  },
]

export const marqueeTools: string[] = [
  'React',
  'TypeScript',
  'Vite',
  'Firebase',
  'Supabase',
  'Vercel',
  'Cron Job',
  'GitHub',
  'Antigravity',
  'Claude',
  'Groq',
  'Mappls',
]

export const featuredCaseStudy: FeaturedCaseStudy = {
  label: 'Featured case study',
  title: 'O2CITY: live air quality for all of India',
  problem:
    'Air quality apps show a number but not what to do about it, and the official data is spread across hundreds of stations.',
  solution:
    'A live map and dashboard on CPCB station data, AQI calculated the CPCB way, weather, and an AI assistant that turns data into advice.',
  // TODO: Replace with real user metrics and adoption numbers once available
  result:
    "Live data for 577 stations, nearest-station lookup from the user's location, and a public deployed site.",
  technologies: ['React', 'TypeScript', 'Firebase', 'Vercel', 'Mappls', 'AI assistant'],
  liveUrl: 'https://o2city.vercel.app/',
  githubUrl: 'https://github.com/nileshsonar00002-eng/O2CITY',
}

export const projects: Project[] = [
  {
    id: 'roadtok',
    title: 'RoadTok',
    category: 'Road & Civic Technology',
    description:
      'A road and pothole reporting platform designed to make local road problems easier to report and visualize.',
    longDescription:
      'RoadTok bridges the communication gap between everyday commuters and municipal road maintenance. Using geospatial mapping and instant image reporting, citizens can log road hazards and pothole clusters in seconds. The platform provides localized status tracking and clean spatial data visualization.',
    image: '/images/roadtok-live.webp',
    imageWidth: 1280,
    imageHeight: 800,
    imageAlt: 'RoadTok live website interface showing road hazard and pothole reporting system',
    logo: '/images/roadtok-logo.webp',
    logoAlt: 'RoadTok Official Logo',
    technologies: ['Firebase', 'Firestore', 'JavaScript', 'Google Maps API', 'Vercel'],
    liveUrl: 'https://www.roadtok.in/',
    githubUrl: 'https://github.com/nileshsonar00002-eng/gaddhemeparty',
    highlights: [
      'Interactive geospatial pinpoints and coordinate clustering with Google Maps API',
      'Real-time pothole submission database synced with Cloud Firestore',
      'Mobile-optimized photo submission for fast field reporting',
      'Automated deployment pipelines configured on Vercel',
    ],
    featured: true,
  },
  {
    id: 'save-sahyadri',
    title: 'SAVE SAHYADRI',
    category: 'Environmental Awareness',
    description:
      'A digital awareness platform focused on the conservation of the Sahyadri region and public participation.',
    longDescription:
      'The Western Ghats (Sahyadri) are one of the world’s eight hottest biodiversity hotspots. SAVE SAHYADRI serves as an educational and mobilization hub to highlight ecological threats, track grassroots conservation initiatives, and engage nature enthusiasts in ethical trekking and ecosystem protection.',
    image: '/images/sahyadri-live.webp',
    imageWidth: 1280,
    imageHeight: 800,
    imageAlt:
      'SAVE SAHYADRI live website interface showing environmental conservation advocacy and biodiversity protection',
    logo: '/images/sahyadri-logo.webp',
    logoAlt: 'SAVE SAHYADRI Official Logo',
    technologies: ['Web', 'Firebase', 'Interactive UI', 'Deployment'],
    liveUrl: 'https://www.savesahyadri.online/',
    githubUrl: 'https://github.com/nileshsonar00002-eng/save-the-sahyadri',
    highlights: [
      'Interactive ecological storytelling and biodiversity exploration modules',
      'Community participation forms for reporting illegal dumping or forest degradation',
      'Zero-latency content delivery backed by Firebase hosting infrastructure',
      'Clean typography and earth-conscious visual hierarchy',
    ],
    featured: true,
  },
  {
    id: 'quitzz',
    title: 'quitzZ',
    category: 'Health & Lifestyle App',
    description:
      'A modern smoke-free journey application designed around motivation, progress tracking and interactive experiences.',
    longDescription:
      'quitzZ transforms smoking cessation into a measurable, rewarding, and supportive journey. By combining milestone achievements, financial savings calculators, and physiological recovery timelines with intelligent streak monitoring, it keeps users engaged during crucial habit transitions.',
    image: '/images/quitzz-live.webp',
    imageWidth: 1280,
    imageHeight: 800,
    imageAlt:
      'quitzZ smoke-free application interface showing real-time biological recovery and progress tracking',
    logo: '/images/quitzz-logo.webp',
    logoAlt: 'quitzZ Official App Logo',
    technologies: ['Firebase', 'AI', 'JavaScript', 'App UI'],
    liveUrl: 'https://quitzz-web.vercel.app/',
    githubUrl: 'https://github.com/nileshsonar00002-eng/quitzz-web',
    highlights: [
      'Dynamic health recovery milestones calculated from cessation timestamp',
      'Real-time financial savings calculator based on custom consumption metrics',
      'AI-assisted motivational prompts and craving relapse intervention tips',
      'Cross-device authentication and profile persistence via Firebase Auth & Firestore',
    ],
    featured: true,
  },
]

export const servicesList: ServiceItem[] = [
  {
    number: '01',
    title: 'Business website',
    description: 'Fast responsive site that brings enquiries',
  },
  {
    number: '02',
    title: 'Web app and dashboard',
    description: 'Login, data, maps and charts',
  },
  {
    number: '03',
    title: 'Cloud deployment',
    description: 'Firebase and Vercel setup with secure keys and sensible limits',
  },
  {
    number: '04',
    title: 'CI and DevOps basics',
    description: 'Automated build, lint and tests so releases stay reliable',
  },
]

export const toolTiles: ToolTile[] = [
  { monogram: 'RE', name: 'React', description: 'UI and components' },
  { monogram: 'TS', name: 'TypeScript', description: 'Typed, safer code' },
  { monogram: 'VI', name: 'Vite', description: 'Fast builds' },
  { monogram: 'FB', name: 'Firebase', description: 'Auth, Firestore, rules' },
  { monogram: 'VC', name: 'Vercel', description: 'Hosting, serverless APIs' },
  { monogram: 'GH', name: 'GitHub', description: 'Code, history, CI' },
  { monogram: 'MP', name: 'Mappls', description: 'Maps for India' },
  { monogram: 'OX', name: 'oxlint', description: 'Lint, zero warnings' },
]

export const vibeIndexItems: VibeIndexItem[] = [
  { number: '01', name: 'Antigravity', role: 'AI IDE' },
  { number: '02', name: 'Claude', role: 'Plan, review, debug' },
  { number: '03', name: 'Groq', role: 'LLM API in O2CITY' },
]

export const vibeSteps: VibeStep[] = [
  {
    number: '01',
    title: 'Prompt',
    description: 'Clear brief, constraints and examples',
  },
  {
    number: '02',
    title: 'Review',
    description: 'Read every change, no blind merges',
  },
  {
    number: '03',
    title: 'Test',
    description: 'Lint, build and tests before release',
  },
  {
    number: '04',
    title: 'Deploy',
    description: 'Ship on Vercel, watch, then improve',
  },
]
