import type { Contact, Work } from './types'

export const profileName = 'Александр Кузакин'

export const profileLocation = 'Томск · UTC+7'

export const editionYear = new Date().getFullYear()

// Публичные публикации с текущими показателями площадок. Компании-заказчики в тексте не называются.
export const texts: Work[] = [
  {
    title: 'Я нашёл золотую жилу в кабине грузовика. Сейчас продаю на 340 млн в год',
    source: 'Хабр',
    value: '161K',
    format: 'Интервью с владельцем бизнеса',
    task: 'Регистрации',
    metricLabel: 'Охват и читатели',
    href: 'https://habr.com/ru/companies/moysklad/articles/885052/',
    kind: 'text',
  },
  {
    title: 'Моё производство на 90 млн началось с двух болгарок и чужого заказа. Но сегодня я думаю, как выжить',
    source: 'Хабр',
    value: '128K',
    format: 'Интервью с владельцем бизнеса',
    task: 'Регистрации',
    metricLabel: 'Охват и читатели',
    href: 'https://habr.com/ru/companies/moysklad/articles/957176/',
    kind: 'text',
  },
  {
    title: 'Как устроен китайский завод электроники глазами русского инженера',
    source: 'Хабр',
    value: '111K',
    format: 'Интервью с инженером',
    task: 'Подписки на Telegram-канал',
    metricLabel: 'Охват и читатели',
    href: 'https://habr.com/ru/companies/grangroup/articles/862006/',
    kind: 'text',
  },
  {
    title: 'Дефект в 8 микрон отправил в брак тысячи готовых плат. Рассказываю, как мы его нашли',
    source: 'Хабр',
    value: '29K',
    format: 'Интервью с инженером',
    task: 'Подписки на Telegram-канал',
    metricLabel: 'Охват и читатели',
    href: 'https://habr.com/ru/companies/grangroup/articles/1016702/',
    kind: 'text',
  },
  {
    title: 'Claude API: что нужно знать и как подключить из России',
    source: 'Хабр',
    value: '8.5K',
    format: 'CEO-статья',
    task: 'Подписки в чат и переходы на сайт',
    metricLabel: 'Охват и читатели',
    href: 'https://habr.com/ru/companies/polzaai/articles/1067314/',
    kind: 'text',
  },
  {
    title: 'Куда разместить видео на сайте без YouTube и VK',
    source: 'VC',
    value: '9.7K',
    format: 'SEO-статья',
    task: 'Регистрации',
    metricLabel: 'Счётчик страницы',
    href: 'https://vc.ru/services/1891348-kuda-razmestit-video-na-sayte-bez-youtube-i-vk',
    kind: 'text',
  },
  {
    title: 'Как запустить спортивную трансляцию самому и заработать',
    source: 'VC',
    value: '7.6K',
    format: 'SEO-статья',
    task: 'Регистрации',
    metricLabel: 'Счётчик страницы',
    href: 'https://vc.ru/video/1810237-kak-zapustit-sportivnuyu-translyaciyu-samomu-i-zarabotat',
    kind: 'text',
  },
  {
    title: 'Чем заменить YouTube в России: 15 вариантов для авторов и бизнеса',
    source: 'VC',
    value: '22K',
    format: 'SEO-статья',
    task: 'Регистрации',
    metricLabel: 'Счётчик страницы',
    href: 'https://vc.ru/video/1732353-chem-zamenit-youtube-v-rossii-15-variantov-dlya-avtorov-i-biznesa',
    kind: 'text',
  },
]

export const tools: Work[] = [
  {
    title: 'article-layout',
    source: 'GitHub',
    value: '8 площадок',
    meta: 'Python · Playwright',
    summary:
      'Раскладывает статью на восемь площадок: VC, DTF, Пикабу, Хабр, Смартлаб, Дзен, ЖЖ и WordPress. Коллега пишет «разложи статью» и получает черновики без кода.',
    href: 'https://github.com/postpunk93/article-layout',
    kind: 'tool',
  },
  {
    title: 'video-factory',
    source: 'GitHub',
    value: 'Сценарий → черновой таймлайн',
    meta: 'Python · ffmpeg · Claude',
    summary:
      'По сценарию собирает нужные фрагменты интервью, убирает паузы и словесный мусор и выдаёт черновой таймлайн для DaVinci Resolve. Монтажёр вручную добавляет графику и доводит видео.',
    href: 'https://github.com/postpunk93/video-factory',
    kind: 'tool',
  },
  {
    title: 'vacancy-hunter',
    source: 'GitHub',
    value: 'Поиск → отбор → черновики откликов',
    meta: 'Python · SQLite',
    summary:
      'Собирает вакансии, выбирает подходящие по моему профилю и готовит черновики откликов. Я отправляю их сам.',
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
