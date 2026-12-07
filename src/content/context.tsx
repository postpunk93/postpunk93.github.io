import { createContext, useContext, type ReactNode } from 'react'
import { sectionMeta } from './index'
import type { SectionId, SectionMeta, SiteContent } from './types'

const SiteContext = createContext<SiteContent | null>(null)

export function SiteProvider({
  site,
  children,
}: {
  site: SiteContent
  children: ReactNode
}) {
  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>
}

export function useSite(): SiteContent {
  const site = useContext(SiteContext)
  if (!site) throw new Error('useSite must be used inside SiteProvider')
  return site
}

export function useSection(id: SectionId): SectionMeta & { id: SectionId } {
  const site = useSite()
  return { id, ...sectionMeta(site, id) }
}
