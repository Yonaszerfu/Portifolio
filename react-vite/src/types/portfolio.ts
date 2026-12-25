import type { CSSProperties } from 'react'

export type ThemeMode = 'light' | 'dark'
export type Language = 'en' | 'am'

export type CSSVarStyle = CSSProperties & Record<`--${string}`, string | number>

export interface MetaContent {
  title: string
  description: string
}

export interface NavContent {
  skip: string
  aria: string
  logo: string
  home: string
  about: string
  education: string
  experience: string
  skills: string
  services: string
  more: string
  projects: string
  certifications: string
  testimonials: string
  contact: string
  themeAria: string
  menuOpenAria: string
  menuCloseAria: string
  langLabel: string
  langAria: string
}

export interface HeroContent {
  hello: string
  status: string
  statusPrefix: string
  statusWords: string[]
  name: string
  roles: string[]
  lede: string
  ctaWork: string
  ctaCv: string
  ctaContact: string
}

export interface AboutContent {
  heading: string
  p1: string
}

export interface EducationItem {
  period: string
  degree: string
  school: string
  details: string
}

export interface EducationContent {
  heading: string
  items: EducationItem[]
  note: string
}

export interface UniversityContent {
  heading: string
  university: string
  subtitle: string
  degree: string
  focus: string
  statusHeading: string
  status: string
  progressLabel: string
  progressAria: string
  graduation: string
  gpa: string
}

export interface CoursesContent {
  title: string
  description: string
  gradeSrPrefix: string
  names: Record<string, string>
}

export interface ServiceItem {
  name: string
  offer: string
}

export interface ServiceTranslationItem {
  name: string
  offer: string
}

export interface WorkContent {
  heading: string
  items: ServiceTranslationItem[]
}

export type SkillCategory = 'Frontend' | 'Backend' | 'Database' | 'Design' | 'ፍሮንትኤንድ' | 'ባክኤንድ' | 'ዳታቤዝ' | 'ዲዛይን'

export interface SkillGroup {
  icon: string
  title: SkillCategory
  label: string
  tags: string[]
}

export interface SkillsContent {
  heading: string
  subheading: string
  intro: string
  groups: SkillGroup[]
}

export interface ProcessCardItem {
  title: string
  text: string
}

export interface ProcessContent {
  heading: string
  cards: ProcessCardItem[]
}

export interface ProjectItem {
  id: string
  title: string
  role: string
  badge?: string
  text: string
  overview: string
  highlights: string[]
  tags: string[]
  image?: string
  github?: string
}

export interface ProjectsContent {
  heading: string
  headingLead: string
  headingAccent: string
  subtitle: string
  viewAll: string
  viewDetails: string
  backToProjects: string
  backHome: string
  overviewLabel: string
  highlightsLabel: string
  techLabel: string
  roleLabel: string
  nextProject: string
  closeLabel: string
  githubLabel: string
  items: ProjectItem[]
  note: string
}

export interface CertificationItem {
  provider: string
  course: string
}

export interface CertificationsContent {
  heading: string
  items: CertificationItem[]
}

export interface TestimonialItem {
  quote: string
  name: string
  role: string
}

export interface TestimonialsContent {
  heading: string
  prevAria: string
  nextAria: string
  carouselAria: string
  tablistAria: string
  dotLabel: string
  items: TestimonialItem[]
}

export interface ContactContent {
  heading: string
  intro: string
  nameLabel: string
  namePlaceholder: string
  emailLabel: string
  emailPlaceholder: string
  messageLabel: string
  messagePlaceholder: string
  submit: string
  sending: string
  errName: string
  errEmail: string
  errMessage: string
  errForm: string
  success: string
  errSend: string
}

export interface FooterContent {
  owner: string
  built: string
  backTopAria: string
}

export interface NotFoundContent {
  title: string
  eyebrow: string
  heading: string
  text: string
  home: string
  contact: string
}

export interface IntroContent {
  loading: string
}

export interface ScrollNavContent {
  aria: string
  available: string
  backTopAria: string
  sections: Record<string, string>
}

export interface TranslationContent {
  meta: MetaContent
  nav: NavContent
  hero: HeroContent
  about: AboutContent
  education: EducationContent
  university: UniversityContent
  courses: CoursesContent
  work: WorkContent
  skills: SkillsContent
  process: ProcessContent
  projects: ProjectsContent
  certifications: CertificationsContent
  testimonials: TestimonialsContent
  contact: ContactContent
  footer: FooterContent
  notFound: NotFoundContent
  intro: IntroContent
  scrollNav: ScrollNavContent
}

export type TranslationsMap = Record<Language, TranslationContent>

export type SocialIconName = 'telegram' | 'github' | 'email' | 'phone' | 'linkedin'

export interface SocialLink {
  label: string
  href: string
  icon: SocialIconName
  ariaLabel: string
  title: string
  external?: boolean
}
