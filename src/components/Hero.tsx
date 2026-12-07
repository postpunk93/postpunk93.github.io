import { useSite } from '../content/context'
import { Arrow } from './Arrow'

export function Hero() {
  const { profile, headline, deck, lead, contacts } = useSite()
  const telegram = contacts.find((contact) => contact.label === 'Telegram')
  const email = contacts.find((contact) => contact.label === 'Почта')

  return (
    <section id="top" className="hero">
      <div className="hero-grid">
        <figure className="photo">
          <img
            src="/portrait.png"
            alt={`${profile.name} — фотография`}
            width={600}
            height={800}
          />
          <figcaption>
            <span>{profile.name}</span>
            <span>{profile.location}</span>
          </figcaption>
        </figure>

        <div className="statement">
          <h1 className="statement-title" aria-label={profile.role}>
            {headline.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="statement-deck">{deck}</p>

          <p className="statement-note">
            <b>{lead.value}</b>{' '}
            {lead.kind === 'text'
              ? 'просмотров у лучшей статьи'
              : 'на раскладку статьи'}
          </p>

          <div className="statement-actions">
            {telegram ? (
              <a
                className="cta"
                href={telegram.href}
                target="_blank"
                rel="noreferrer"
              >
                <span>Написать в Telegram</span>
                <Arrow />
              </a>
            ) : null}
            {email ? (
              <a className="statement-mail" href={email.href}>
                {email.value}
              </a>
            ) : null}
          </div>

          <p className="statement-status">{profile.availability}</p>
        </div>

        <a
          className={`proof${lead.kind === 'tool' ? ' proof--tool' : ''}`}
          href={lead.href}
          target="_blank"
          rel="noreferrer"
        >
          <span className="proof-mast">
            <span>{lead.source}</span>
            <span>{lead.kind === 'text' ? 'лонгрид' : 'инструмент'}</span>
          </span>
          <span className="proof-rule" aria-hidden="true" />
          <span className="proof-title">{lead.title}</span>
          {lead.summary ? (
            <span className="proof-summary">{lead.summary}</span>
          ) : null}
          <span className="proof-bottom">
            <span className="proof-value">{lead.value}</span>
            <span className="proof-caption">
              {lead.kind === 'text' ? 'просмотров' : lead.meta}
            </span>
          </span>
          <span className="proof-open">
            открыть
            <Arrow />
          </span>
        </a>
      </div>
    </section>
  )
}
