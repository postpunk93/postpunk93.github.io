import { useSection, useSite } from '../content/context'

export function Experience() {
  const { id, title, note } = useSection('experience')
  const { experience } = useSite()

  return (
    <section
      id={id}
      className="sheet sheet--experience"
      aria-labelledby="experience-title"
    >
      <header className="sheet-head">
        <h2 id="experience-title">{title}</h2>
        {note ? <p>{note}</p> : null}
      </header>

      <div className="cv">
        {experience.map((item) => (
          <article
            className={`cv-row${item.ongoing ? ' cv-row--ongoing' : ''}`}
            key={item.title}
          >
            <p className="cv-period">{item.period}</p>
            <div className="cv-body">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
