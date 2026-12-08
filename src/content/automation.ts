import { contacts, profileName, tools } from './shared'
import type { SiteContent } from './types'

export const automation: SiteContent = {
  edition: 'automation',
  profile: {
    name: profileName,
    role: 'AI-автоматизатор',
    availability: 'Рассматриваю удалённую работу',
  },
  headline: ['AI-', 'автоматизатор'],
  deck: 'Наблюдаю за работой команды, нахожу повторяющиеся задачи и собираю для них инструменты. Проверяю их вместе с коллегами, которые будут ими пользоваться.',
  lead: tools[0],
  works: tools,
  worksFoot:
    'Все инструменты используют коллеги без технического бэкграунда',
  process: {
    steps: [
      {
        title: 'Разбираю процесс',
        text: 'Что делают руками, сколько это занимает, где ошибки.',
      },
      {
        title: 'Собираю инструмент',
        text: '',
      },
      {
        title: 'Проверяю на реальных данных',
        text: 'Смотрю результат, правлю и прогоняю снова.',
      },
      {
        title: 'Передаю пользователю',
        text: 'Понятный запуск, понятные ошибки, короткая инструкция.',
      },
    ],
    note: 'Стек: Claude Code, Python, Playwright, SQLite, Docker, REST API и вебхуки, Telegram Bot API. n8n и Make — на уровне простых сценариев.',
  },
  experience: [
    {
      title: 'Шеф-редактор',
      period: '2024—2026',
      text: 'Автоматизировал редакционные процессы в агентстве контент-маркетинга.',
    },    
    {
      title: 'Веб-разработчик',
      period: '2016—2024',
      text: 'Разрабатывал сайты на Wordpress и Yii2.',
    },
  ],
  contacts,
  sections: {
    works: { title: 'Что внедрил' },
    process: { title: 'Как работаю' },
    experience: {
      title: 'Опыт',
      note: '8 лет веб-разработки · 2 года в редактуре',
    },
    contacts: { title: 'Контакты' },
  },
  crossLink: {
    label: 'Открыть портфолио',
    intro: 'Нужен автор лонгридов для IT и B2B?',
    href: '/',
  },
}
