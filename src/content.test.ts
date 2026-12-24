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
      work.format ?? '',
      work.task ?? '',
      work.metricLabel ?? '',
    ]),
    site.deck,
    site.worksFoot ?? '',
    ...site.experience.flatMap((item) => [item.title, item.text]),
  ].join(' ')

describe('content', () => {
  it('держит восемь публикаций и три инструмента', () => {
    expect(texts.map(({ title, href, value, format, task, metricLabel }) => ({
      title,
      href,
      value,
      format,
      task,
      metricLabel,
    }))).toEqual([
      {
        title: 'Я нашёл золотую жилу в кабине грузовика. Сейчас продаю на 340 млн в год',
        href: 'https://habr.com/ru/companies/moysklad/articles/885052/',
        value: '161K',
        format: 'Интервью с владельцем бизнеса',
        task: 'Регистрации',
        metricLabel: 'Охват и читатели',
      },
      {
        title: 'Моё производство на 90 млн началось с двух болгарок и чужого заказа. Но сегодня я думаю, как выжить',
        href: 'https://habr.com/ru/companies/moysklad/articles/957176/',
        value: '128K',
        format: 'Интервью с владельцем бизнеса',
        task: 'Регистрации',
        metricLabel: 'Охват и читатели',
      },
      {
        title: 'Как устроен китайский завод электроники глазами русского инженера',
        href: 'https://habr.com/ru/companies/grangroup/articles/862006/',
        value: '111K',
        format: 'Интервью с инженером',
        task: 'Подписки на Telegram-канал',
        metricLabel: 'Охват и читатели',
      },
      {
        title: 'Дефект в 8 микрон отправил в брак тысячи готовых плат. Рассказываю, как мы его нашли',
        href: 'https://habr.com/ru/companies/grangroup/articles/1016702/',
        value: '29K',
        format: 'Интервью с инженером',
        task: 'Подписки на Telegram-канал',
        metricLabel: 'Охват и читатели',
      },
      {
        title: 'Claude API: что нужно знать и как подключить из России',
        href: 'https://habr.com/ru/companies/polzaai/articles/1067314/',
        value: '8.5K',
        format: 'SEO-статья',
        task: 'Подписки в чат и переходы на сайт',
        metricLabel: 'Охват и читатели',
      },
      {
        title: 'Куда разместить видео на сайте без YouTube и VK',
        href: 'https://vc.ru/services/1891348-kuda-razmestit-video-na-sayte-bez-youtube-i-vk',
        value: '9.7K',
        format: 'SEO-статья',
        task: 'Регистрации',
        metricLabel: 'Счётчик страницы',
      },
      {
        title: 'Как запустить спортивную трансляцию самому и заработать',
        href: 'https://vc.ru/video/1810237-kak-zapustit-sportivnuyu-translyaciyu-samomu-i-zarabotat',
        value: '7.6K',
        format: 'SEO-статья',
        task: 'Регистрации',
        metricLabel: 'Счётчик страницы',
      },
      {
        title: 'Чем заменить YouTube в России: 15 вариантов для авторов и бизнеса',
        href: 'https://vc.ru/video/1732353-chem-zamenit-youtube-v-rossii-15-variantov-dlya-avtorov-i-biznesa',
        value: '22K',
        format: 'SEO-статья',
        task: 'Регистрации',
        metricLabel: 'Счётчик страницы',
      },
    ])
    expect(tools).toHaveLength(3)
    expect(tools.map((tool) => tool.value)).toEqual([
      'Автовёрстка',
      'Черновой таймлайн',
      'Снял рутину',
    ])
    expect(tools.map((tool) => tool.meta)).toEqual([
      'Python · Playwright',
      'Python · ffmpeg · Claude',
      'Python · SQLite',
    ])
    expect(tools[2].summary).toContain('черновики откликов')
    expect(tools[2].summary).not.toContain('отправляет отклики')
  })

  it('фиксирует согласованную роль и предложение каждой версии', () => {
    expect(editor.profile.role).toBe('Редактор для IT и B2B')
    expect(editor.deck).toBe(
      'Пишу статьи под задачи бизнеса. Помогаю привлекать заявки, регистрации и подписки.',
    )
    expect(editor.sections.works).toEqual({
      title: 'Публикации',
      note: 'Показатели на 7 декабря 2026',
    })
    expect(editor.sections.process.note).toBeUndefined()
    expect(automation.sections.works.note).toBeUndefined()
    expect(automation.sections.process.note).toBeUndefined()
    expect(editor.worksFoot).toBeUndefined()
    expect(automation.deck).toBe(
      'Наблюдаю за работой команды, нахожу повторяющиеся задачи и собираю для них инструменты. Проверяю их вместе с коллегами, которые будут ими пользоваться.',
    )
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

  it('описывает редакторский процесс с интервью и исследованием', () => {
    expect(editor.process.steps).toHaveLength(5)
    expect(automation.process.steps).toHaveLength(4)
    expect(editor.process.note).toContain('Нейросеть')
    expect(automation.process.note).toContain('Claude Code')
    expect(editor.process.lead).toBe(
      'Сначала оцениваю тему, объём и материалы. Срок и этапы согласуем до начала работы.',
    )
    expect(editor.process.lead).not.toMatch(/\d+\s*(день|дня|дней|недел)/)

    expect(editor.process.steps.map(({ title }) => title)).toEqual([
      'Разбираюсь в теме',
      'Собираю материал',
      'Собираю структуру и пишу',
      'Сверяю факты',
      'Работаю над выпуском',
    ])
    const processText = editor.process.steps.map(({ text }) => text).join(' ')
    expect(editor.process.steps[0].text).toContain('Для интервью')
    expect(editor.process.steps[0].text).toContain(
      'Если тема интервью размыта, начинаю с ознакомительного разговора',
    )
    expect(editor.process.steps[0].text).toContain(
      'Если тема уже есть, готовлю вопросы к подробному интервью',
    )
    expect(processText).toContain('или сам ищу источники')
    expect(processText).toContain('сам пишу первый черновик')
    expect(processText).toContain('вместе с экспертом')
    expect(processText).toContain('Дистрибуция — отдельный этап')
    expect(processText).toContain('публикую статью')
    const processCopy = [
      editor.process.lead,
      ...editor.process.steps.flatMap(({ title, text }) => [title, text]),
      editor.process.note,
    ].join(' ').toLowerCase()
    for (const internalDetail of [
      /заказчик/iu,
      /клиент/iu,
      /бриф/iu,
      /главред|главн[а-яё]*\s+редактор/iu,
      /правк/iu,
      /\bctr\b/iu,
      /discover/iu,
      /скрипт/iu,
      /выстрел/iu,
    ]) {
      expect(processCopy).not.toMatch(internalDetail)
    }
    expect(editor.process.note).toContain('Чистовик и проверка фактов остаются за мной')
    expect(editor.process.note).not.toContain('проверку фактов делаю сам')
  })

  it('оставляет в опыте только согласованные роли и периоды', () => {
    expect(editor.experience.map(({ title, period }) => [title, period])).toEqual([
      ['Шеф-редактор', '2024—2026'],
      ['Фриланс-разработчик', '2016—2024'],
    ])
    expect(automation.experience.map(({ period }) => period)).toEqual([
      '2024—2026',
      '2016—2024',
    ])
    expect(automation.experience.map(({ title }) => title)).toEqual([
      'Шеф-редактор',
      'Веб-разработчик',
    ])
    expect(editor.sections.experience.note).toBe(
      '8 лет веб-разработки · 2 года в редактуре',
    )
    expect(editor.experience[1].text).toBe(
      'Разрабатывал сайты на WordPress и простые приложения на Yii2.',
    )
    expect(automation.sections.experience.note).toBe(
      '8 лет веб-разработки · 2 года в редактуре',
    )
    expect(automation.experience.map(({ text }) => text).join(' ')).not.toContain(
      'Код, который пишет модель',
    )
  })
})
