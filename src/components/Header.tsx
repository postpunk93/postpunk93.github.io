import { useSite } from '../content/context'

export function Header() {
  const { profile, edition } = useSite()
  const editor = edition === 'editor'

  return (
    <header className="mast">
      <div className="mast-inner">
        <a className="mast-name" href="#top">
          {profile.name}
        </a>
        <p className="mast-mid">портфолио · 2026</p>
        <nav className="mast-nav" aria-label="Версия страницы">
          <a href="/" aria-current={editor ? 'page' : undefined}>
            контент
          </a>
          <span aria-hidden="true">·</span>
          <a href="/ai/" aria-current={editor ? undefined : 'page'}>
            AI
          </a>
        </nav>
      </div>
    </header>
  )
}
