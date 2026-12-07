import { useSection, useSite } from '../content/context'
import { Arrow } from './Arrow'

export function Contacts() {
  const { id } = useSection('contacts')
  const { contacts, profile, crossLink } = useSite()
  const telegram = contacts.find((contact) => contact.label === 'Telegram')
  const email = contacts.find((contact) => contact.label === 'Почта')

  return (
    <section id={id} className="card" aria-labelledby="contacts-title">
      <h2 id="contacts-title" className="card-title">
        Написать в Telegram
      </h2>

      {telegram ? (
        <a
          className="card-handle"
          href={telegram.href}
          target="_blank"
          rel="noreferrer"
        >
          {telegram.value}
          <Arrow />
        </a>
      ) : null}

      {email ? (
        <a className="card-mail" href={email.href}>
          {email.value}
        </a>
      ) : null}

      <p className="card-status">
        {profile.location} · {profile.availability}
      </p>

      <p className="card-cross">
        {crossLink.intro}{' '}
        <a href={crossLink.href}>{crossLink.label}</a>
      </p>
    </section>
  )
}
