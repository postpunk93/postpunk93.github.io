import { useEffect } from 'react'
import { Contacts } from './components/Contacts'
import { Cutter } from './components/Cutter'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Process } from './components/Process'
import { Works } from './components/Works'
import { contentFor, getEdition } from './content'
import { SiteProvider } from './content/context'
import type { Edition } from './content/types'

export default function App({ edition }: { edition?: Edition } = {}) {
  const site = contentFor(edition ?? getEdition())

  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return

    const target = document.getElementById(id)
    if (!target) return

    const frame = requestAnimationFrame(() => {
      target.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <SiteProvider site={site}>
      <a className="skip" href="#main">
        Перейти к содержанию
      </a>
      <Cutter />
      <Header />
      <main id="main">
        <Hero />
        <Works />
        <Process />
        <Experience />
        <Contacts />
      </main>
      <Footer />
    </SiteProvider>
  )
}
