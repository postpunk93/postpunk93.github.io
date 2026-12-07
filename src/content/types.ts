export type Edition = 'editor' | 'automation'

export type SectionId = 'works' | 'process' | 'experience' | 'contacts'

export interface Profile {
  name: string
  role: string
  location: string
  availability: string
}

export interface Work {
  title: string
  source: string
  value: string
  format?: string
  task?: string
  metricLabel?: string
  meta?: string
  summary?: string
  href: string
  kind: 'text' | 'tool'
}

export interface ProcessStep {
  title: string
  text: string
}

export interface ProcessBlock {
  lead?: string
  steps: ProcessStep[]
  note: string
}

export interface ExperienceItem {
  title: string
  period: string
  text: string
  ongoing?: boolean
}

export interface Contact {
  label: string
  value: string
  href: string
}

export interface SectionMeta {
  title: string
  note: string
}

export interface SiteContent {
  edition: Edition
  profile: Profile
  headline: string[]
  deck: string
  lead: Work
  works: Work[]
  worksFoot?: string
  process: ProcessBlock
  experience: ExperienceItem[]
  contacts: Contact[]
  sections: Record<SectionId, SectionMeta>
  crossLink: { label: string; intro: string; href: string }
}
