import { automation } from './automation'
import { editor } from './editor'
import type { Edition, SectionId, SectionMeta, SiteContent } from './types'

export type {
  Contact,
  Edition,
  ExperienceItem,
  ProcessBlock,
  ProcessStep,
  Profile,
  SectionId,
  SectionMeta,
  SiteContent,
  Work,
} from './types'
export { editionYear } from './shared'

export const editions: Record<Edition, SiteContent> = { editor, automation }

export function contentFor(edition: Edition): SiteContent {
  return editions[edition]
}

export function sectionMeta(site: SiteContent, id: SectionId): SectionMeta {
  return site.sections[id]
}

export function getEdition(): Edition {
  return document.documentElement.dataset.edition === 'automation'
    ? 'automation'
    : 'editor'
}
