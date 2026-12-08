import { useSite } from '../content/context'

export function Footer() {
  const { edition } = useSite()
  const other = edition === 'editor' ? '/ai/' : '/'
  const otherLabel =
    edition === 'editor' ? 'версия для AI' : 'версия для контента'

  return (
    <footer className="foot">
      <p className="foot-side">
        <a href={other}>{otherLabel}</a>
        <span aria-hidden="true">·</span>
        <a href="#top">наверх</a>
      </p>
    </footer>
  )
}
