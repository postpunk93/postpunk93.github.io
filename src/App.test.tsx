import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import App from './App'

it.each([
  ['editor', 'Пишущий редактор для IT и B2B', '/ai/'],
  ['automation', 'Специалист по автоматизации с ИИ', '/'],
] as const)(
  'показывает роль, контакты и навигацию: %s',
  (edition, title, other) => {
    document.documentElement.dataset.edition = edition
    const { container } = render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title)
    expect(
      screen.getByRole('link', { name: 'Написать в Telegram' }),
    ).toHaveAttribute('href', 'https://t.me/protopunk70')
    expect(
      screen.getByRole('link', { name: 'kuzakin.work@gmail.com' }),
    ).toHaveAttribute('href', 'mailto:kuzakin.work@gmail.com')
    expect(container.querySelector(`footer a[href="${other}"]`)).toBeTruthy()
    for (const id of [
      'top',
      'main',
      'works',
      'process',
      'experience',
      'contacts',
    ]) {
      expect(container.querySelectorAll(`#${id}`)).toHaveLength(1)
    }
    expect(screen.getAllByRole('img')).toHaveLength(3)
    expect(container).not.toHaveTextContent(
      /Только текст|С графикой|ремонт в лифте/i,
    )
    expect(container.querySelector('video')).toBeNull()
  },
)

it('показывает пять публикаций и отдельно правку заголовка', () => {
  const { container } = render(<App edition="editor" />)
  expect(container).toHaveTextContent('7 декабря 2026 года')
  for (const [id, views] of [
    ['1016702', '29'],
    ['862006', '111'],
    ['957176', '128'],
    ['885052', '161'],
    ['1067314', '8,5'],
  ]) {
    const article = container.querySelector(`a[href$="/${id}/"]`)
    expect(article?.closest('section')).toHaveTextContent(
      `${views} тыс. просмотров`,
    )
  }
  expect(container.querySelector('a[href$="/825732/"]')).toHaveTextContent(
    'любителях пассивного дохода',
  )
  expect(container).not.toHaveTextContent('Vacancy Hunter')
})

it('показывает текущую работу инструмента и три репозитория', () => {
  const { container } = render(<App edition="automation" />)
  expect(container).toHaveTextContent('Раньше коллега вручную верстала')
  expect(container).toHaveTextContent('Коллега проверяет')
  expect(container).toHaveTextContent('четыре рабочих дня вместо пяти')
  for (const repo of ['article-layout', 'video-factory', 'vacancy-hunter']) {
    expect(
      container.querySelector(
        `a[href="https://github.com/postpunk93/${repo}"]`,
      ),
    ).toBeTruthy()
  }
  expect(container).not.toHaveTextContent('тыс. просмотров')
})
