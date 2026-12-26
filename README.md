# Портфолио — Андрей

Персональный сайт-портфолио fullstack-разработчика: Telegram-боты на Python (aiogram) и веб-приложения на Next.js.

🔗 **Живая версия:** https://my-portfolio-eight-wine-85.vercel.app/

## Что внутри

- **Hero** — приветствие, статус «Открыт к новым проектам», фото без фона.
- **Обо мне** — рассказ и стек технологий.
- **Портфолио** — карточки проектов с превью, а также отдельные страницы кейсов (`/portfolio/[slug]`) с описанием, скриншотами, функционалом, стеком и результатами.
- **Как я работаю** — 4 этапа работы от обсуждения до запуска и поддержки.
- **Услуги** — Telegram-боты, веб-сайты, автоматизация (с ценами).
- **Контакты** — Telegram, GitHub, Email и рабочая форма обратной связи.
- **SEO** — метаданные Open Graph/Twitter, `sitemap.xml`, `robots.txt`, кастомная страница 404, OG-картинка и фавикон.

## Проекты в портфолио

| Проект | Стек | Ссылки |
| --- | --- | --- |
| Монетка-бот | Python, aiogram 3, SQLite, aiohttp, Render | [бот](https://t.me/monetka_podbros_bot) · [код](https://github.com/Jadextuh/monetka-bot) |
| Бот для записи | Python, aiogram 3, openpyxl, APScheduler, FSM | [код](https://github.com/Jadextuh/zapis-bot) |
| Бот поиска лидов | Python, aiogram 3, Telethon, SQLite (WAL) | исходный код не публикуется |

## Стек

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components)
- React 19, TypeScript
- Tailwind CSS 4
- lucide-react (иконки)
- next/font (Inter, кириллица + латиница)

## Запуск

```bash
npm install
npm run dev
```

Сайт откроется на [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production-сборка
npm run start   # запуск production-сборки
npm run lint    # ESLint
```

## Структура

```
app/
  layout.tsx              # метаданные, шрифт, общая обёртка
  page.tsx                # главная страница
  globals.css             # тема, утилиты, анимации
  not-found.tsx           # страница 404
  robots.ts / sitemap.ts  # SEO
  icon.png / apple-icon.png
  portfolio/[slug]/page.tsx  # страница кейса (статическая генерация)
components/               # секции главной и UI-компоненты
data/
  projects.ts             # данные проектов
  site.ts                 # константы сайта (URL, название)
public/                   # фото, скриншоты, OG-картинка
```

## Форма обратной связи

Форма на главной отправляет сообщения через [FormSubmit](https://formsubmit.co) на `jadextah@gmail.com` (AJAX, без перезагрузки страницы). При первой отправке FormSubmit пришлёт на почту письмо для активации формы — после подтверждения все заявки будут приходить на email.

## Деплой

Проект задеплоен на [Vercel](https://vercel.com). Любой push в ветку `main` запускает новую сборку и публикацию.
