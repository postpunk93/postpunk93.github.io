import { contacts, profileLocation, profileName, tools } from './shared'
import type { SiteContent } from './types'

export const automation: SiteContent = {
  edition: 'automation',
  profile: {
    name: profileName,
    role: 'AI-автоматизатор',
    location: profileLocation,
    availability: 'Открыт к роли AI-автоматизатора · удалённо',
  },
  headline: ['AI-', 'автоматизатор'],
  deck: 'Разбираю рабочий процесс, собираю инструмент на Claude Code и LLM API и проверяю его на реальных данных. Инструментами пользуются коллеги без кода: пишут запрос по-русски.',
  lead: tools[0],
  works: tools,
  worksFoot:
    'Все три — публичные репозитории с тестами и историей коммитов. article-layout и video-factory запускают нетехнические коллеги.',
  process: {
    steps: [
      {
        title: 'Разбираю процесс',
        text: 'Что делают руками, сколько это занимает, где ошибки.',
      },
      {
        title: 'Собираю инструмент',
        text: 'Первая версия решает мою собственную задачу: так видно, работает он или нет.',
      },
      {
        title: 'Проверяю на реальных данных',
        text: 'Смотрю результат, правлю и прогоняю снова.',
      },
      {
        title: 'Передаю человеку без кода',
        text: 'Понятный запуск, понятные ошибки, короткая инструкция.',
      },
    ],
    note: 'Стек: Claude Code и Claude API, Python, Playwright, SQLite, Docker, REST API и вебхуки, Telegram Bot API. n8n и Make — на уровне простых сценариев.',
  },
  experience: [
    {
      title: 'Три репозитория на GitHub',
      period: 'GitHub',
      text: 'article-layout, video-factory и vacancy-hunter — с тестами и историей коммитов.',
    },
    {
      title: 'Восемь лет веб-разработки',
      period: '2016—2024',
      text: 'Фриланс на PHP и Yii2. Код, который пишет модель, читаю и тестирую сам.',
    },
    {
      title: 'Два года шеф-редактором',
      period: '2024—2026',
      text: 'Агентство контент-маркетинга. Инструменты появились там, из ежедневной редакционной работы.',
    },
  ],
  contacts,
  sections: {
    works: { title: 'Что внедрил', note: '3 инструмента · 3 репозитория' },
    process: { title: 'Как работаю', note: 'прототип → продакшен' },
    experience: { title: 'Опыт', note: 'репозитории · веб · редакция' },
    contacts: { title: 'Контакты', note: 'Томск · удалённо' },
  },
  crossLink: {
    label: 'Версия для контента',
    intro: 'Нужен автор лонгридов для IT и B2B?',
    href: '/',
  },
}
