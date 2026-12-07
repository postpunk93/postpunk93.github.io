import { describe, expect, it } from 'vitest'
import { contacts, texts, tools } from './shared'

describe('shared facts', () => {
  it('держит восемь публикаций с метриками площадок', () => {
    expect(texts).toHaveLength(8)
    expect(texts.map(({ source, value, metricLabel }) => [
      source,
      value,
      metricLabel,
    ])).toEqual([
      ['Хабр', '161K', 'Охват и читатели'],
      ['Хабр', '128K', 'Охват и читатели'],
      ['Хабр', '111K', 'Охват и читатели'],
      ['Хабр', '29K', 'Охват и читатели'],
      ['Хабр', '8.5K', 'Охват и читатели'],
      ['VC', '9.7K', 'Счётчик страницы'],
      ['VC', '7.6K', 'Счётчик страницы'],
      ['VC', '22K', 'Счётчик страницы'],
    ])
    for (const text of texts) {
      expect(text.href).toMatch(/^https:\/\/(habr\.com|vc\.ru)\//)
    }
  })

  it('держит три инструмента в публичных репозиториях', () => {
    expect(tools).toHaveLength(3)
    for (const tool of tools) {
      expect(tool.href).toMatch(/^https:\/\/github\.com\/postpunk93\//)
      expect(tool.source).toBe('GitHub')
    }
  })

  it('оставляет два канала связи без телефона', () => {
    expect(contacts.map((contact) => contact.label)).toEqual([
      'Telegram',
      'Почта',
    ])
    const copy = JSON.stringify(contacts)
    expect(copy).not.toContain('+7')
  })
})
