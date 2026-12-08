import { useSection, useSite } from '../content/context'

export function Process() {
  const { id, title, note } = useSection('process')
  const { process } = useSite()

  return (
    <section
      id={id}
      className="sheet sheet--process"
      aria-labelledby="process-title"
    >
      <header className="sheet-head">
        <h2 id="process-title">{title}</h2>
        {note ? <p>{note}</p> : null}
      </header>

      {process.lead ? <p className="process-lead">{process.lead}</p> : null}

      <ol className="steps">
        {process.steps.map((step, index) => (
          <li className="step" key={step.title}>
            <span className="step-no" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="step-body">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="sheet-foot">{process.note}</p>
    </section>
  )
}
