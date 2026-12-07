import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), 'utf8')

describe('pages', () => {
  const editor = read('../index.html')
  const automation = read('../ai/index.html')

  it('помечает версии и задаёт разные заголовки', () => {
    expect(editor).toContain('data-edition="editor"')
    expect(automation).toContain('data-edition="automation"')
    expect(editor).toContain(
      '<title>Александр Кузакин — редактор лонгридов для IT и B2B</title>',
    )
    expect(automation).toContain(
      '<title>Александр Кузакин — AI-автоматизатор</title>',
    )
  })

  it('даёт разные описания под роль', () => {
    expect(editor).toContain('Четыре лонгрида в месяц для Хабра и VC')
    expect(automation).toContain('AI-автоматизатор')
    expect(automation).toContain('4 ч → 10 мин')
    expect(editor).not.toContain('AI-автоматизатор.')
  })

  it('красит системную строку в цвет коврика версии', () => {
    expect(editor).toContain('content="#3b5641"')
    expect(editor).not.toContain('content="#2c3a46"')
    expect(automation).toContain('content="#2c3a46"')
    expect(automation).not.toContain('content="#3b5641"')
  })

  it('не тащит скрипт тем и грузит общий код из корня', () => {
    for (const html of [editor, automation]) {
      expect(html).not.toContain('localStorage')
      expect(html).not.toContain('data-theme')
      expect(html).toContain('src="/src/main.tsx"')
    }
  })

  it('раздаёт каждой версии свою иконку', () => {
    expect(editor).toContain('href="/favicon.svg"')
    expect(editor).not.toContain('href="/favicon-ai.svg"')
    expect(automation).toContain('href="/favicon-ai.svg"')
    expect(automation).not.toContain('href="/favicon.svg"')
    expect(read('../public/favicon.svg')).toContain('#3b5641')
    expect(read('../public/favicon-ai.svg')).toContain('#2c3a46')
  })
})
