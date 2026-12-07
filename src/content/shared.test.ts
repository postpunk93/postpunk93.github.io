import { describe, expect, it } from 'vitest'
import { contacts, texts, tools } from './shared'

describe('shared facts', () => {
  it('держит четыре самые читаемые публикации, все с просмотрами', () => {
    expect(texts).toHaveLength(4)
    for (const text of texts) {
      expect(text.value).toMatch(/^\d+\s*тыс\.$/)
      expect(text.href).toMatch(/^https:\/\/habr\.com\//)
      expect(text.source).toBe('Хабр')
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
