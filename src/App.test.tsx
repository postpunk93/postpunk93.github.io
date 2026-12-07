import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

const sectionIds = () =>
  Array.from(document.querySelectorAll('main > section')).map(
    (element) => element.id,
  )

beforeEach(() => {
  delete document.documentElement.dataset.edition
})

describe('App', () => {
  it('по умолчанию показывает версию редактора', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Редактор лонгридов для IT и B2B',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Что читают' }),
    ).toBeInTheDocument()
    expect(sectionIds()).toEqual([
      'top',
      'works',
      'process',
      'experience',
      'contacts',
    ])

    expect(document.querySelector('.proof')).toHaveAttribute(
      'href',
      'https://habr.com/ru/companies/moysklad/articles/957176/',
    )
    expect(
      screen.getByRole('link', { name: /Написать в Telegram/ }),
    ).toHaveAttribute('href', 'https://t.me/protopunk70')
    expect(
      screen.getByRole('link', { name: 'Версия для AI-автоматизации' }),
    ).toHaveAttribute('href', '/ai/')
  })

  it('в версии автоматизатора показывает инструменты', () => {
    render(<App edition="automation" />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'AI-автоматизатор' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Что внедрил' }),
    ).toBeInTheDocument()
    expect(screen.getAllByText('article-layout').length).toBeGreaterThan(0)
    expect(screen.getAllByText('4 ч → 10 мин').length).toBeGreaterThan(0)
    expect(
      screen.getByRole('link', { name: 'Версия для контента' }),
    ).toHaveAttribute('href', '/')
    expect(document.querySelector('#works')).not.toBeNull()
  })

  it('does not render a summary for the editor lead and separates current activity', () => {
    render(<App />)

    expect(document.querySelector('.proof-summary')).not.toBeInTheDocument()

    const ongoingRow = screen.getByText('Telegram-каналы').closest('.cv-row')
    const datedRow = screen.getByText('Шеф-редактор').closest('.cv-row')

    expect(ongoingRow).toHaveClass('cv-row--ongoing')
    expect(datedRow).not.toHaveClass('cv-row--ongoing')
  })

  it('places the automation lead summary in the proof, not its Works row', () => {
    render(<App edition="automation" />)

    const summary =
      'Раскладывает статью на восемь площадок: VC, DTF, Пикабу, Хабр, Смартлаб, Дзен, ЖЖ и WordPress. Коллега пишет «разложи статью» и получает черновики без кода.'
    const proof = document.querySelector('.proof')
    const firstWorkRow = document.querySelector('.ledger-row')

    expect(proof).not.toBeNull()
    expect(firstWorkRow).not.toBeNull()
    expect(within(proof as HTMLElement).getByText(summary)).toBeInTheDocument()
    expect(within(firstWorkRow as HTMLElement).queryByText(summary)).not.toBeInTheDocument()
  })

  it('keeps secondary automation summaries and separates projects from experience', () => {
    render(<App edition="automation" />)

    expect(
      screen.getByText(
        'Черновой монтаж интервью: расшифровка, поиск реплик по сценарию, резка по паузам и таймлайн для DaVinci Resolve и Final Cut.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByText('Три репозитория на GitHub')).not.toBeInTheDocument()
    expect(screen.getByText('Восемь лет веб-разработки')).toBeInTheDocument()
    expect(screen.getByText('Два года шеф-редактором')).toBeInTheDocument()
  })

  it('keeps the automation experience note focused on career history', () => {
    render(<App edition="automation" />)

    const experience = document.querySelector('#experience')

    expect(experience).not.toBeNull()
    expect(
      within(experience as HTMLElement).getByText('веб · редакция'),
    ).toBeInTheDocument()
    expect(
      within(experience as HTMLElement).queryByText(/репозитории/),
    ).not.toBeInTheDocument()
  })

  it('держит фото и одно ведущее доказательство в первом экране', () => {
    render(<App />)

    expect(
      screen.getByRole('img', { name: /Александр Кузакин/ }),
    ).toHaveAttribute('src', '/portrait.png')
    expect(screen.getAllByText(/141 тыс\./).length).toBeGreaterThan(0)
  })
})
