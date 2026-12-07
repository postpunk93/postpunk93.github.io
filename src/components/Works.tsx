import { useSection, useSite } from '../content/context'
import { Arrow } from './Arrow'

export function Works() {
  const { id, title, note } = useSection('works')
  const { lead, works, worksFoot } = useSite()
  const unit = works[0]?.kind === 'tool' ? 'эффект' : 'просмотры'

  return (
    <section id={id} className="sheet sheet--works" aria-labelledby="works-title">
      <header className="sheet-head">
        <h2 id="works-title">{title}</h2>
        <p>{note}</p>
      </header>

      <div className="ledger">
        <div className="ledger-head" aria-hidden="true">
          <span>№</span>
          <span>материал</span>
          <span>площадка</span>
          <span>{unit}</span>
          <span />
        </div>

        {works.map((work, index) => (
          <a
            className={`ledger-row${work.kind === 'tool' ? ' ledger-row--tool' : ''}`}
            href={work.href}
            target="_blank"
            rel="noreferrer"
            key={work.href}
          >
            <span className="ledger-no">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="ledger-body">
              <span className="ledger-title">{work.title}</span>
              {work.summary && work.href !== lead.href ? (
                <span className="ledger-summary">{work.summary}</span>
              ) : null}
              {work.meta ? (
                <span className="ledger-meta">{work.meta}</span>
              ) : null}
            </span>
            <span className="ledger-source">{work.source}</span>
            <span className="ledger-value">
              {work.value}
              {work.kind === 'text' ? (
                <span className="ledger-unit">просмотров</span>
              ) : null}
            </span>
            <Arrow className="ledger-arrow" />
          </a>
        ))}
      </div>

      <p className="sheet-foot">{worksFoot}</p>
    </section>
  )
}
