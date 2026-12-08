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
        name: 'Редактор для IT и B2B',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Публикации' }),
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
      'https://habr.com/ru/companies/moysklad/articles/885052/',
    )
    expect(
      screen.getByRole('link', { name: /Написать в Telegram/ }),
    ).toHaveAttribute('href', 'https://t.me/protopunk70')
    expect(screen.getByText('Рассматриваю удалённую работу')).toBeInTheDocument()
    expect(screen.getAllByText('Александр Кузакин')).toHaveLength(1)
    expect(screen.queryByText(/Томск|UTC\+7/)).not.toBeInTheDocument()
    expect(document.querySelector('.photo figcaption')).not.toBeInTheDocument()
    expect(document.querySelector('.mast-mid')).not.toBeInTheDocument()
    expect(document.querySelector('.card-status')).not.toBeInTheDocument()
    expect(screen.getByText('Показатели на 7 декабря 2026')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Короткая CEO-статья — 1–2 дня. Лонгрид с интервью — около недели. Точный срок зависит от задачи и объёма материала.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByText('Срок зависит от задачи')).not.toBeInTheDocument()
    expect(document.querySelector('#process .sheet-head p')).not.toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Версия для AI-автоматизации' }),
    ).toHaveAttribute('href', '/ai/')
  })

  it('рендерит восемь публикаций с форматом, задачей и охватом', () => {
    render(<App />)

    const rows = Array.from(document.querySelectorAll('.ledger-row'))
    const leadRow = document.querySelector(
      '.ledger-row[href="https://habr.com/ru/companies/moysklad/articles/885052/"]',
    )
    const vcRow = document.querySelector(
      '.ledger-row[href="https://vc.ru/services/1891348-kuda-razmestit-video-na-sayte-bez-youtube-i-vk"]',
    )

    expect(rows).toHaveLength(8)
    expect(screen.getByText('Охват')).toBeInTheDocument()

    const expectedRows = [
      ['https://habr.com/ru/companies/moysklad/articles/885052/', '161K'],
      ['https://habr.com/ru/companies/moysklad/articles/957176/', '128K'],
      ['https://habr.com/ru/companies/grangroup/articles/862006/', '111K'],
      ['https://habr.com/ru/companies/grangroup/articles/1016702/', '29K'],
      ['https://habr.com/ru/companies/polzaai/articles/1067314/', '8.5K'],
      ['https://vc.ru/services/1891348-kuda-razmestit-video-na-sayte-bez-youtube-i-vk', '9.7K'],
      ['https://vc.ru/video/1810237-kak-zapustit-sportivnuyu-translyaciyu-samomu-i-zarabotat', '7.6K'],
      ['https://vc.ru/video/1732353-chem-zamenit-youtube-v-rossii-15-variantov-dlya-avtorov-i-biznesa', '22K'],
    ]

    for (const [href, value] of expectedRows) {
      const row = document.querySelector(`.ledger-row[href="${href}"]`)

      expect(row).not.toBeNull()
      expect(within(row as HTMLElement).getByText(value)).toBeInTheDocument()
      expect(row?.querySelector('.ledger-unit')).toBeNull()
      expect(row).toHaveAccessibleName(new RegExp(`Охват: ${value}`))
    }

    expect(leadRow).not.toBeNull()
    expect(
      within(leadRow as HTMLElement).getByText(
        'Интервью с владельцем бизнеса',
      ),
    ).toBeInTheDocument()
    expect(within(leadRow as HTMLElement).getByText('Регистрации')).toBeInTheDocument()
    expect(within(leadRow as HTMLElement).getByText('161K')).toBeInTheDocument()

    expect(vcRow).not.toBeNull()
    expect(within(vcRow as HTMLElement).getByText('SEO-статья')).toBeInTheDocument()
    expect(within(vcRow as HTMLElement).getByText('Регистрации')).toBeInTheDocument()
    expect(within(vcRow as HTMLElement).getByText('9.7K')).toBeInTheDocument()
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
    expect(screen.getAllByText('8 площадок').length).toBeGreaterThan(0)
    expect(
      screen.getByRole('link', { name: 'Версия для контента' }),
    ).toHaveAttribute('href', '/')
    expect(document.querySelector('#works')).not.toBeNull()
  })

  it('keeps the editor lead proof concise and removes unapproved experience', () => {
    render(<App />)

    expect(document.querySelector('.proof-summary')).not.toBeInTheDocument()
    expect(screen.getByText('Фриланс-разработчик')).toBeInTheDocument()
    expect(screen.queryByText('Telegram-каналы')).not.toBeInTheDocument()
    expect(document.querySelector('.cv-row--ongoing')).not.toBeInTheDocument()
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
        /Монтажёр вручную добавляет графику/,
      ),
    ).toBeInTheDocument()
    expect(screen.queryByText('Три репозитория на GitHub')).not.toBeInTheDocument()
    expect(screen.getByText('Веб-разработчик')).toBeInTheDocument()
    expect(screen.getByText('Шеф-редактор')).toBeInTheDocument()
  })

  it('keeps the automation experience note focused on career history', () => {
    render(<App edition="automation" />)

    const experience = document.querySelector('#experience')

    expect(experience).not.toBeNull()
    expect(
      within(experience as HTMLElement).getByText(
        '8 лет веб-разработки · 2 года в редактуре',
      ),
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
    expect(screen.getAllByText(/161K/).length).toBeGreaterThan(0)
  })

  it('removes redundant copy from the automation edition', () => {
    render(<App edition="automation" />)

    expect(screen.getByText('Рассматриваю удалённую работу')).toBeInTheDocument()
    expect(screen.getAllByText('Александр Кузакин')).toHaveLength(1)
    expect(screen.queryByText(/Томск|UTC\+7/)).not.toBeInTheDocument()
    expect(document.querySelector('.photo figcaption')).not.toBeInTheDocument()
    expect(document.querySelector('.mast-mid')).not.toBeInTheDocument()
    expect(document.querySelector('.card-status')).not.toBeInTheDocument()
    expect(document.querySelector('#works .sheet-head p')).not.toBeInTheDocument()
    expect(document.querySelector('#process .sheet-head p')).not.toBeInTheDocument()
    expect(
      screen.getByText('8 лет веб-разработки · 2 года в редактуре'),
    ).toBeInTheDocument()
  })

  it('показывает в первом экране формат и показатель ведущей статьи', () => {
    render(<App />)

    const proof = document.querySelector('.proof')

    expect(proof).not.toBeNull()
    expect(
      within(proof as HTMLElement).getByText('Интервью с владельцем бизнеса'),
    ).toBeInTheDocument()
    expect(
      within(proof as HTMLElement).getByText('Охват и читатели'),
    ).toBeInTheDocument()
    expect(screen.queryByText('просмотров у лучшей статьи')).not.toBeInTheDocument()
    expect(document.querySelector('.statement-note')).not.toBeInTheDocument()
  })

  it('не показывает счётчики публикаций для инструментов', () => {
    render(<App edition="automation" />)

    const works = document.querySelector('#works')

    expect(works).not.toBeNull()
    expect(within(works as HTMLElement).getByText('Результат')).toBeInTheDocument()
    expect(works?.querySelectorAll('.ledger-row')).toHaveLength(3)
    expect(works?.querySelectorAll('.ledger-unit')).toHaveLength(0)
    expect(
      within(works as HTMLElement).queryByText(/просмотров|Охват и читатели/),
    ).not.toBeInTheDocument()
  })
})
