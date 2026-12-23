import queensCrest from './media/queens-crest.svg'
import koreaUniversitySymbol from './media/korea-university-symbol.svg'

export const INTRO =
  'I turn “what if” into working software. You can most likely find me on my laptop, birdwatching, or at a hackathon.'

export interface Job {
  /** Also the logo's file name, e.g. media/logos/shopify.svg. */
  id: string
  company: string
  role: string
  when: string
  detail: string
}

/** Hung from the branch, newest first. */
export const JOBS: Job[] = [
  {
    id: 'shopify',
    company: 'Shopify',
    role: 'Software Engineer Intern',
    when: 'Winter 2027',
    detail: 'Incoming',
  },
  {
    id: 'cibc',
    company: 'CIBC',
    role: 'Software Engineer Intern',
    when: 'Fall 2026',
    detail: 'AI applications',
  },
  {
    id: 'chatforce',
    company: 'Chatforce',
    role: 'Software Engineer Intern',
    when: 'Summer 2026',
    detail: 'Agentic game development harness',
  },
  {
    id: 'national-bank',
    company: 'National Bank of Canada',
    role: 'Sales and Trading Intern',
    when: 'Summer 2025',
    detail: 'ETFs and electronic trading',
  },
  {
    id: 'statistics-canada',
    company: 'Statistics Canada',
    role: 'Data Analyst Intern',
    when: 'Summer 2024',
    detail: 'Rail data analysis',
  },
]

const LOGO_FILES = import.meta.glob<string>('./media/logos/*.{svg,png,webp,jpg}', {
  eager: true,
  import: 'default',
})

/** Any image dropped in media/logos and named after a job id is picked up. */
export function logoFor(id: string): string | undefined {
  const path = Object.keys(LOGO_FILES).find((p) => p.startsWith(`./media/logos/${id}.`))
  return path && LOGO_FILES[path]
}

export interface Entry {
  title: string
  place: string
  when: string
  detail?: string
}

export const EARLIER_JOBS: Entry[] = [
  {
    title: 'Volleyball Coach',
    place: 'JAM',
    when: 'Apr – Sep 2024',
    detail: 'Volleyball training for adult athletes',
  },
  {
    title: 'Software Engineer Intern',
    place: 'Digitera.Interactive',
    when: 'Jun – Sep 2023',
    detail: 'Marketplace platform for high school events',
  },
  {
    title: 'Software Engineer Intern',
    place: 'Digitera.Interactive',
    when: 'Feb – Jun 2022',
    detail: 'Co-op, remote',
  },
]

export const SCHOOLS: (Entry & { logo: string })[] = [
  {
    title: 'Bachelor of Computer Science',
    place: 'Queen’s University',
    when: '2023 – 2028',
    detail: 'Minor in Statistics, Specialization in Artificial Intelligence',
    logo: queensCrest,
  },
  {
    title: 'Exchange Semester',
    place: 'Korea University',
    when: 'Fall 2025',
    logo: koreaUniversitySymbol,
  },
]

export const CLUBS: Entry[] = [
  {
    title: 'Director of Developers',
    place: 'Queen’s Technology & Media Association (QTMA)',
    when: 'Mar 2024 – Present',
    detail: 'Previously Co-Chair (2025–2026) and Developer on Team Nucleus (2024–2025)',
  },
  { title: 'Member', place: 'Rewriting the Code', when: 'Jul 2024 – Present' },
  {
    title: 'Technical Consultant',
    place: 'Queen’s Startup Consulting (QSC)',
    when: 'Mar 2024 – Mar 2025',
  },
  {
    title: 'Artificial Intelligence Engineer',
    place: 'QMIND',
    when: 'Oct 2023 – Mar 2024',
    detail:
      'Collaborated with a Fortune 500 company to build a prototype secure AI marketing email tool',
  },
  { title: 'Orientation Leader', place: 'Queen’s University', when: 'Aug 2024' },
]

export const FUN_FACTS = [
  'I am an avid birdwatcher',
  'I lived in Seoul, South Korea for 5 months',
  'I love gaming, and one of my favourites is Outer Wilds',
  'I played competitive volleyball for 8 years',
]

export const ARTICLES = [
  {
    title: 'Finding success far from home',
    source: 'Queen’s Faculty of Arts and Science',
    href: 'https://www.queensu.ca/artsci/news/finding-success-far-from-home',
  },
  {
    title: 'ICS students win 2024 GenAI Hackathon',
    source: 'UC Irvine ICS',
    href: 'https://ics.uci.edu/2024/07/31/ics-students-win-2024-genai-hackathon/',
  },
  {
    title: 'McKinsey Canada Student Leadership Award winners',
    source: 'McKinsey & Company Canada',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7271848577771966464/',
  },
  {
    title: 'Computing student earns top honours at hackathon',
    source: 'Queen’s Faculty of Arts and Science',
    href: 'https://www.queensu.ca/artsci/news/computing-student-earns-top-honours-at-hackathon',
  },
]

/** Technical skills, in resume order. */
export const SKILLS = [
  // Languages
  'Python', 'PHP', 'Java', 'TypeScript', 'JavaScript', 'C++', 'SQL',
  // Frameworks & AI/ML
  'FastAPI', 'Spring Boot', 'Laravel', 'React', 'Next.js', 'PyTorch', 'XGBoost', 'LangChain',
  'Gemini API',
  // Cloud, data & tools
  'AWS', 'S3', 'DynamoDB', 'Redis', 'PostgreSQL', 'Vercel', 'Docker', 'Terraform',
  'GitHub Actions', 'Jest', 'Playwright',
]
