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

const ARTICLE_FILES = import.meta.glob<string>('./media/articles/*.{svg,png,webp,jpg}', {
  eager: true,
  import: 'default',
})

function fileNamed(files: Record<string, string>, id: string): string | undefined {
  const path = Object.keys(files).find((p) => p.split('/').pop()?.startsWith(`${id}.`))
  return path && files[path]
}

/** Any image dropped in media/logos and named after a job id is picked up. */
export const logoFor = (id: string) => fileNamed(LOGO_FILES, id)

/** The same for media/articles and article ids. */
export const pictureFor = (id: string) => fileNamed(ARTICLE_FILES, id)

/** One line in "More about me": the place first, then the role. */
export interface Entry {
  place: string
  role: string
  when: string
  logo?: string
}

export const SCHOOLS: Entry[] = [
  {
    place: 'Queen’s University',
    role: 'Computer Science, AI specialization, Statistics minor',
    when: '2023 – 2028',
    logo: queensCrest,
  },
  {
    place: 'Korea University',
    role: 'Exchange semester',
    when: 'Fall 2025',
    logo: koreaUniversitySymbol,
  },
]

export const EARLIER_JOBS: Entry[] = [
  { place: 'JAM', role: 'Volleyball Coach', when: '2024' },
  { place: 'Digitera.Interactive', role: 'Software Engineer Intern, twice', when: '2022, 2023' },
]

export const CLUBS: Entry[] = [
  {
    place: 'Queen’s Technology & Media Association',
    role: 'Director of Developers, formerly Co-Chair, Developer',
    when: '2024 – now',
  },
  { place: 'Rewriting the Code', role: 'Member', when: '2024 – now' },
  { place: 'Queen’s Startup Consulting', role: 'Technical Consultant', when: '2024 – 2025' },
  { place: 'QMIND', role: 'AI Engineer', when: '2023 – 2024' },
  { place: 'Queen’s University', role: 'Orientation Leader', when: '2024' },
]

export const FUN_FACTS = [
  'Avid birdwatcher',
  'Lived in Seoul for 5 months',
  'Outer Wilds fan',
  '8 years of competitive volleyball',
]

export interface Article {
  /** Also the picture's file name, e.g. media/articles/ucla.webp. */
  id: string
  title: string
  source: string
  href: string
}

/** Newest first. */
export const ARTICLES: Article[] = [
  {
    id: 'queens-journal',
    title: 'Queen’s wins first place in global fintech hackathon',
    source: 'The Queen’s Journal',
    href: 'https://www.queensjournal.ca/queens-wins-first-place-in-global-fintech-hackathon/',
  },
  {
    id: 'hack-snu',
    title: 'Computing student earns top honours at hackathon',
    source: 'Queen’s University',
    href: 'https://www.queensu.ca/artsci/news/computing-student-earns-top-honours-at-hackathon',
  },
  {
    id: 'chengdu-2024',
    title: 'Finding success far from home',
    source: 'Queen’s University',
    href: 'https://www.queensu.ca/artsci/news/finding-success-far-from-home',
  },
  {
    id: 'mckinsey',
    title: 'McKinsey Canada Student Leadership Award winners',
    source: 'McKinsey Canada',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7271848577771966464/',
  },
  {
    id: 'ucla',
    title: 'ICS students win 2024 GenAI Hackathon',
    source: 'UC Irvine',
    href: 'https://ics.uci.edu/2024/07/31/ics-students-win-2024-genai-hackathon/',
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
