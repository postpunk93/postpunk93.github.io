import { editionYear } from '../content'
import { useSite } from '../content/context'

export function Footer() {
  const { profile, edition } = useSite()
  const other = edition === 'editor' ? '/ai/' : '/'
  const otherLabel =
    edition === 'editor' ? 'версия для AI' : 'версия для контента'

  return (
    <footer className="foot">
      <p>
        {profile.name} · {editionYear} · {profile.location}
      </p>
      <p className="foot-side">
        <a href={other}>{otherLabel}</a>
        <span aria-hidden="true">·</span>
        <a href="#top">наверх</a>
      </p>
    </footer>
  )
}
