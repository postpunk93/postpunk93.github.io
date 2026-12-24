import { useEffect } from 'react'
import { editor } from './content/Editor'
import { automation } from './content/Automation'

const telegram = 'https://t.me/protopunk70'
const email = 'kuzakin.work@gmail.com'
const editions = { editor, automation }
type Edition = keyof typeof editions

export default function App({ edition }: { edition?: Edition } = {}) {
  const selected =
    edition ??
    (document.documentElement.dataset.edition === 'automation'
      ? 'automation'
      : 'editor')
  const site = editions[selected]
  const other = selected === 'editor' ? 'automation' : 'editor'

  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    const frame = requestAnimationFrame(() => target.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="desk" id="top">
      <a className="skip" href="#main">
        Перейти к содержанию
      </a>
      <header>
        Александр Кузакин<a href={telegram}>Telegram</a>
      </header>
      <main id="main">
        <div className="spread opening">
          <div className="bio">
            <div className="portrait-row">
              <h1>{site.role}</h1>
              <img src="/portrait.png" alt="Александр Кузакин" />
            </div>
            {site.lead.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          {site.featured}
        </div>
        <div className="spread">{site.columns}</div>
        <section className="closing" id="contacts">
          {site.contact}
          <p>
            <a href={telegram}>Написать в Telegram</a> ·{' '}
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        </section>
      </main>
      <footer>
        <a href={other === 'editor' ? '/' : '/ai/'}>{editions[other].role}</a>
        <a href="#top">Наверх</a>
      </footer>
    </div>
  )
}
