import type { Contact, Work } from './types'

export const profileName = 'Александр Кузакин'

export const profileLocation = 'Томск · UTC+7'

export const editionYear = new Date().getFullYear()

// Четыре самые читаемые публикации. Площадка — без названия компании-заказчика.
export const texts: Work[] = [
  {
    title:
      'Мое производство на 90 млн началось с двух болгарок и чужого заказа',
    source: 'Хабр',
    value: '141 тыс.',
    href: 'https://habr.com/ru/companies/moysklad/articles/957176/',
    kind: 'text',
  },
  {
    title:
      'Я нашел золотую жилу в кабине грузовика. Сейчас продаю на 340 млн в год',
    source: 'Хабр',
    value: '88 тыс.',
    href: 'https://habr.com/ru/companies/moysklad/articles/885052/',
    kind: 'text',
  },
  {
    title:
      'Как устроен китайский завод электроники глазами русского инженера',
    source: 'Хабр',
    value: '71 тыс.',
    href: 'https://habr.com/ru/companies/grangroup/articles/862006/',
    kind: 'text',
  },
  {
    title:
      'Дефект в 8 микрон отправил в брак тысячи готовых плат. Рассказываю, как мы его нашли',
    source: 'Хабр',
    value: '18 тыс.',
    href: 'https://habr.com/ru/companies/grangroup/articles/1016702/',
    kind: 'text',
  },
]

export const tools: Work[] = [
  {
    title: 'article-layout',
    source: 'GitHub',
    value: '4 ч → 10 мин',
    meta: 'Python · Playwright · тесты · 220 коммитов',
    summary:
      'Раскладывает статью на восемь площадок: VC, DTF, Пикабу, Хабр, Смартлаб, Дзен, ЖЖ и WordPress. Коллега пишет «разложи статью» и получает черновики без кода.',
    href: 'https://github.com/postpunk93/article-layout',
    kind: 'tool',
  },
  {
    title: 'video-factory',
    source: 'GitHub',
    value: '5 дней → 4',
    meta: 'Python · ffmpeg · тесты',
    summary:
      'Черновой монтаж интервью: расшифровка, поиск реплик по сценарию, резка по паузам и таймлайн для DaVinci Resolve и Final Cut.',
    href: 'https://github.com/postpunk93/video-factory',
    kind: 'tool',
  },
  {
    title: 'vacancy-hunter',
    source: 'GitHub',
    value: 'рутина → 1 клик',
    meta: 'Python · SQLite · тесты',
    summary:
      'Собирает вакансии с hh.ru, superjob и rabota.ru, оценивает по профилю и складывает в таблицу с черновиками откликов. Им я ищу работу.',
    href: 'https://github.com/postpunk93/vacancy-hunter',
    kind: 'tool',
  },
]

export const contacts: Contact[] = [
  {
    label: 'Telegram',
    value: '@protopunk70',
    href: 'https://t.me/protopunk70',
  },
  {
    label: 'Почта',
    value: 'kuzakin.work@gmail.com',
    href: 'mailto:kuzakin.work@gmail.com',
  },
]
