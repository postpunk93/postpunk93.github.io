import { describe, expect, it } from 'vitest'
import { automation } from './content/automation'
import { editor } from './content/editor'
import { contacts, texts, tools } from './content/shared'

const companyNames = ['МойСклад', 'ГРАН', 'RuminLab', 'СИБУР', 'Rumin']

const visibleText = (site: typeof editor) =>
  [
    ...site.works.flatMap((work) => [
      work.title,
      work.source,
      work.summary ?? '',
      work.meta ?? '',
    ]),
    site.deck,
    site.worksFoot,
    ...site.experience.flatMap((item) => [item.title, item.text]),
  ].join(' ')

describe('content', () => {
  it('держит четыре публикации и три инструмента', () => {
    expect(texts).toHaveLength(4)
    expect(tools).toHaveLength(3)
    expect(texts.map((text) => text.value)).toEqual([
      '141 тыс.',
      '88 тыс.',
      '71 тыс.',
      '18 тыс.',
    ])
    expect(tools.map((tool) => tool.value)).toEqual([
      '4 ч → 10 мин',
      '5 дней → 4',
      'рутина → 1 клик',
    ])
  })

  it('ставит ведущим доказательством свою работу каждой версии', () => {
    expect(editor.lead).toBe(texts[0])
    expect(automation.lead).toBe(tools[0])
  })

  it('не называет компании-заказчики в видимом тексте', () => {
    for (const site of [editor, automation]) {
      const text = visibleText(site)
      for (const name of companyNames) {
        expect(text).not.toContain(name)
      }
    }
  })

  it('держит контакты и соседнюю версию', () => {
    expect(contacts.map((contact) => contact.label)).toEqual([
      'Telegram',
      'Почта',
    ])
    expect(editor.crossLink.href).toBe('/ai/')
    expect(automation.crossLink.href).toBe('/')
  })

  it('описывает процесс на пять и четыре шага', () => {
    expect(editor.process.steps).toHaveLength(5)
    expect(automation.process.steps).toHaveLength(4)
    expect(editor.process.note).toContain('Нейросеть')
    expect(automation.process.note).toContain('Claude Code')
  })
})
