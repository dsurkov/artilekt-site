# ARTILEKT — artilekt.ru / artilekt.pro

Два сайта одного независимого инженера полного цикла: сайты, веб-приложения, Telegram-боты, интеграции, AI-автоматизация и поддержка.

| Домен | Рынок | Язык | Контакты | Статус |
|---|---|---|---|---|
| [artilekt.ru](https://artilekt.ru) | РФ | русский | Telegram @artilekt, +7 918 404-16-90, MAX, info@artilekt.ru | живой |
| [artilekt.pro](https://artilekt.pro) | ЕС | английский, `/pt/` — португальский | Telegram @denjamins, +351 939 235 667, WhatsApp, Messenger, hello@artilekt.pro | живой |
| [artilekt.pro/hire](https://artilekt.pro/hire/) | ЕС · рекрутёры | английский, `/pt/hire/` — португальский | denjamins@gmail.com, GitHub, LinkedIn, CV PDF | живой |

Две независимые публичные истории на одном стеке: RU — Санкт-Петербург, рынок и законы РФ, 152-ФЗ, хостинг и данные в РФ, договор/чек/акт; EU — Порту, GDPR/CNPD, данные в ЕС. Контакты, профили, валюты и правовые разделы не пересекаются; на RU нет упоминаний ЕС, на EU — РФ. Кросс-доменных `hreflang` нет. Внутри EU английский — основной, португальский — переключатель `/pt/`.

## Стек

| Слой | Выбор |
| --- | --- |
| UI | React 19 |
| Язык | TypeScript (strict) |
| Сборка | Vite 8 + prerender через React DOM Server |
| Роутинг | React Router 7 (data router) |
| Анимация | Three.js на главной + GSAP/ScrollTrigger отдельным ленивым чанком |
| Стили | Один авторский CSS: токены, сетка, компоненты |
| Шрифт | Unbounded Variable (display) + Onest Variable (text), self-host, кириллица и латиница |
| Языки | `VITE_LOCALE=ru|en|pt`, три независимых статических билда; PT живёт под `/pt/` |

## Команды

```bash
npm install            # зависимости
npm run dev            # RU dev, http://localhost:5173
npm run dev:en         # EN dev, http://localhost:5173
npm run dev:pt         # PT dev, http://localhost:5173/pt/
npm run build          # типы + RU dist/ + EN dist-en/ + PT dist-pt/
npm run build:ru       # только RU
npm run build:en       # только EN
npm run build:pt       # только PT; ассеты копируются в dist-pt/pt/assets/
npm run preview        # просмотр RU, http://localhost:4173
npm run preview:en     # просмотр EN, http://localhost:4174
npm run preview:pt     # просмотр PT, http://localhost:4175/pt/
npm run deploy         # build + выкладка RU и EU (EN + PT)
npm run deploy:ru      # rsync dist/ → t-artilekt:public_html/
npm run deploy:en      # rsync dist-en/ → eu-root:/data/coolify/artilekt/dist/
npm run deploy:pt      # rsync dist-pt/pt/ → eu-root:/data/coolify/artilekt/dist/pt/
npm run typecheck      # только типы
npm run test:build     # проверки собранного HTML: счётчики, /hire/, CV, ссылки, cookie-ключ
npm run test:e2e       # Playwright: рекрутёрский маршрут, PDF, mobile menu, overflow
npm test               # test:build + test:e2e
npm run gen:plates     # SVG-плашки документов в public/images/
npm run audit:lighthouse # baseline продакшена, 3 прогона (RU + EN + PT, все маршруты из sitemap); lighthouse — devDependency, бинарник берётся из node_modules/.bin
npm run audit:lighthouse -- --include=/hire/ --runs=3   # только выбранные маршруты (RU без совпадений пропускается)
LH_DOC=docs/lighthouse-hire.md npm run audit:lighthouse -- --include=/hire/   # selective отчёт в отдельный файл
npm run images         # перегенерация растров через OpenRouter
npm run images:responsive # 600/900/1200 WebP+AVIF для плашек кейсов (cwebp, avifenc, sips)
```

`npm run build` пишет 33 HTML-страницы в RU (`dist/`), 34 в EN (`dist-en/`) и 34 в PT (`dist-pt/pt/`) — `/hire/` есть только в EU-сборках, 17 кейсов одинаковы; плюс `sitemap.xml`, `robots.txt` и `404.html`. PT дополнительно получает `dist-pt/pt/` с ассетами, CV и собственным 404. Промежуточные `dist-ssr*/` удаляются после пререндера. Корневой `robots.txt` EU-домена объявляет оба sitemap — `/sitemap.xml` и `/pt/sitemap.xml`.

## Переменные окружения

`.env` (не коммитится):

```
OPENROUTER_API_KEY=sk-or-...
```

Нужен только для `npm run images`. Модель — `openai/gpt-image-2.5-sunburst`, промпты — `public/images/prompts.json`, провенанс — [docs/assets.md](docs/assets.md).

## Структура

```
index.html                 HTML-оболочка для dev и шаблон пререндера
public/                    favicon/иконки/manifest, WebP-плашки, OG, .htaccess
src/
  main.tsx                 монтирование и гидратация
  app/
    App.tsx                клиентский RouterProvider
    routes.tsx             маршруты, общие для клиента и сервера
    entry-server.tsx       SSR-рендер, экспорт метаданных и локали
    meta.ts                title/description/canonical/JSON-LD по маршруту
  components/              Header, Footer, CtaSection, SystemMap, Rows, RouteMeta
    Backdrop/Cursor/Preloader  фоновая сетка, брендовый курсор, прелоадер
    CaseActions.tsx        live-ссылка кейса (если есть `study.url`) + CTA в /contacts
    BrandIcons.tsx         двухцветные линейные иконки
    Charts.tsx             LCP-полосы и колонки Lighthouse
    LanguageSwitch.tsx     EN ↔ PT
    LocaleLink.tsx         ссылки с префиксом /pt
    Motion.tsx             GSAP scroll-reveal ниже первого экрана, ленивый чанк
  content/
    site.ts                RU-контент и типы
    site.en.ts             EN-контент
    site.pt.ts             PT-контент
    ui.ts                  строки интерфейса RU/EN
    ui.pt.ts               строки интерфейса PT
    index.ts               локаль, BASE_PATH, withBase/stripBase, hire (null для RU)
    hire.ts                контент маршрута найма EN/PT: факты, proof, CV, подход
    case-alyona-story.ts   лонгрид кейса Алёны: RU/EN/PT, порядок блоков
    case-dance-fest-story.ts  лонгрид Yerevan Open 26: RU/EN/PT, бренд,
                           палитра, расписание, заявки
    case-tiva-beauty-story.*.ts  лонгрид TIVA BEAUTY: RU/EN/PT, палитра,
                           процедуры, запись, кабинет, журнал
    case-kolesa-club-story.*.ts  лонгрид Kolesa Club: RU/EN/PT, каталог шин
                           и дисков, подбор по авто, VPS и Битрикс
    case-berrika-story.*.ts  лонгрид «Берики»: RU/EN/PT, вкусы, обещания,
                           отзывы, полки и React/Vite внутри Bricks
    case-shulgina-design-story.ru.ts  RU-лонгрид Shulgina: проекты, тарифы,
                           калькулятор, почта без форм
    case-shtrih-design-story.en.ts / .pt.ts  EU-лонгрид Shtrih: три языка,
                           формы с логом, команда, сравнительный hero EN/RU
  pages/                   услуги, кейсы, цены, обо мне, контакты, документы,
                           отчёт, privacy, cookies, DesignPage, SitemapPage,
                           HirePage.tsx — маршрут для рекрутёров (только EN/PT)
    CaseStoryPage.tsx      общий рендер кейса-лонгрида: wireframes, таблицы,
                           палитра, графики, скриншоты
  styles/global.css        токены, сетка, курсор, прелоадер, компоненты, адаптив
scripts/
  verify-build.mjs         проверка собранного HTML/PDF/ссылок (npm run test:build)
  prerender.mjs            HTML по маршрутам, head, sitemap, robots, lang, PT-404
  pt-static.mjs            зеркалирование иконок, assets, CV и manifest в dist-pt/pt/
  lighthouse.mjs           baseline продакшена, --include/--limit/--runs, LH_DOC
  gen-images.mjs           генерация растров через OpenRouter
  gen-plates.mjs           детерминированные SVG-плашки документов
deploy/nginx/              конфиг площадки artilekt.pro
deploy/litespeed/          правила vhost artilekt.ru: редиректы и 404
tests/                     Playwright: recruiter.spec.ts (EN/PT hire, mobile, клавиатура)
.github/workflows/ci.yml   Node 24 → build → chromium → npm test
docs/                      исследование, архитектура, решения, журнал,
                           CASE-PLAYBOOK.md — регламент новых кейсов
```

## Локаль

`import.meta.env.VITE_LOCALE` вшивается на этапе сборки. `src/content/index.ts` выбирает RU/EN/PT-данные и строки, а также `BASE_PATH`: у PT это `/pt`. Клиент и SSR собираются с одной локалью, поэтому HTML и гидратация совпадают. Язык документа выставляется в HTML на пререндере и обновляется на клиентских переходах.

PT — не runtime-переключатель внутри одного HTML, а отдельный статический набор под `/pt/`: свои canonical, `hreflang en/pt`, sitemap и 404. Языковой переключатель ведёт на тот же маршрут в другой локали (`/about` ↔ `/pt/about`). RU не содержит `hreflang` на EU и наоборот: это две несвязанные публичные истории.

## Деплой

**RU.** CyberPanel + OpenLiteSpeed, каталог `public_html`; код — `t-artilekt`. Все маршруты лежат каталогами с `index.html`, статика кешируется. HTTP→HTTPS, www→без-www и своя 404 заданы в vhost `artilekt.ru` на уровне сервера; копия правил — `deploy/litespeed/artilekt.ru.rules.conf`. OLS читает `.htaccess` только при старте и применяет из него только `mod_rewrite`, поэтому `ErrorDocument` из `.htaccess` не работает. После правки vhost — `lshttpd -t` и `lswsctrl restart`; обычный деплой статики рестарта не требует.

**Правило.** Каждая завершённая задача заканчивается выкладкой через `npm run deploy` — без отдельного запроса; см. [AGENTS.md](AGENTS.md). Поэтому `dist*/` всегда отражают то, что сейчас на серверах, а расхождение кода и продакшена — дефект.

**EU.** Coolify/Nginx, контейнер `web-…` с `Try_files`; каталог на хосте `/data/coolify/artilekt/dist`, конфиг — `deploy/nginx/artilekt.pro.conf` (копируется в `/data/coolify/artilekt/nginx/default.conf`, затем `nginx -s reload`). EN лежит в корне, PT — в `/pt/` (ассеты в `/pt/assets/`, свой `/pt/404.html`). `deploy:en` исключает `pt` из `--delete`, затем `deploy:pt` обновляет только `/pt/`. HTTPS терминирует Traefik/Coolify.

## Маршруты

`/`, `/services`, `/services/sites`, `/services/apps`, `/services/automation`, `/services/support`, `/cases`, `/cases/:slug` (17 кейсов на рынок), `/about`, `/pricing`, `/contacts`, `/docs`, `/report`, `/privacy`, `/cookies`, `/sitemap`, `/design`, `404`.

EU-сборки добавляют `/hire` — маршрут для IT-рекрутёров и hiring-менеджеров: роль, стек, локация и право работы в Португалии на первом экране, три инженерных proof, подход, открытый код, хронология, языки и CV PDF (`/cv/denis-surkov-full-stack-en.pdf`, в PT — `/pt/cv/…`). RU-сборка маршрута не получает: `hire === null`, ссылки в шапке, футере, карте сайта и на главной не рендерятся.

PT повторяет все маршруты под `/pt/`, включая `/pt/hire/`.

## Проверки

`npm test` = `test:build` + `test:e2e`.

- `scripts/verify-build.mjs` читает готовые сборки без браузера: 17 карточек кейсов совпадают с числом страниц во всех локалях, счётчики на главной и в лиде кейсов вычисляются, `/hire/` и `/pt/hire/` есть в HTML и sitemap (и нет в RU), корневой `robots.txt` объявляет оба sitemap, CV-PDF начинается с `%PDF-`, ключ `artilekt.consent.v1` отсутствует, каждый внутренний `href` разрешается в файл или `index.html` с учётом `/pt/`.
- Playwright гоняет реальный preview (`:4174` EN, `:4175` PT): первый экран `/hire`, точные GitHub/LinkedIn/CV, три proof-карточки, клавиатурный фокус до CV, mobile-меню 390 px, reduced-motion, отсутствие горизонтального overflow на 390/1440, live-ссылка длинного кейса и клиентский CTA на `/contacts`.
- CI — [.github/workflows/ci.yml](.github/workflows/ci.yml): Node 24, `npm ci`, `npm run build`, chromium, `npm test`. Полный Lighthouse на каждый PR не запускается.

## Решения, которые видно в коде

1. **Vite prerender вместо client-only SPA.** Каждый маршрут — готовый HTML с canonical, hreflang и JSON-LD; клиент гидрирует и добавляет только поведение.
2. **Три независимые сборки локалей.** RU, EN и PT собираются и деплоятся раздельно: `VITE_LOCALE` вшивается на билде, `/pt/` — отдельный набор HTML, а не рантайм-переключатель. Отсюда две независимые публичные истории и отсутствие кросс-доменного hreflang.
3. **Three.js и GSAP — ленивые чанки с reduced-motion.** Тяжёлая графика не попадает в первый экран и отключается при `prefers-reduced-motion`.
4. **Измеряемые аудиты вместо обещаний.** `scripts/lighthouse.mjs` пишет отчёт с медианами по страницам; `/report` публикует лаб-метрики (LCP, CLS, TBT), признаёт `insufficient field data` для INP и показывает не только 100, но и слабые страницы.

## Лицензия

Код — [MIT](LICENSE). Тексты, изображения, клиентские кейсы и бренд не разрешены к переиспользованию: см. [NOTICE](NOTICE).

## Документация

- [docs/architecture.md](docs/architecture.md) — SSG, локали, производительность, деплой.
- [docs/conventions.md](docs/conventions.md) — код, контент, локали, стили.
- [docs/CASE-PLAYBOOK.md](docs/CASE-PLAYBOOK.md) — обязательный порядок и правила новых кейсов-лонгридов.
- [docs/assets.md](docs/assets.md) — изображения и провенанс.
- [docs/brand-icons.md](docs/brand-icons.md) — иконки, анимация, SVG-плашки, чек-лист новой иконки.
- [docs/lighthouse.md](docs/lighthouse.md) — baseline Lighthouse по 38 страницам обоих доменов.
- [docs/DECISIONS.md](docs/DECISIONS.md) — решения и альтернативы.
- [docs/WORKLOG.md](docs/WORKLOG.md) — журнал выполнения.
- [PRODUCT.md](PRODUCT.md) / [DESIGN.md](DESIGN.md) — продуктовая правда и дизайн-система (Impeccable).
- [ROADMAP.md](ROADMAP.md) / [TODO.md](TODO.md) — план и задачи.

## Скилл Impeccable

Установлен проектно: `.omp/skills/impeccable` (v4.12.0, github.com/pbakaus/impeccable). Каталог исключён из git; на новой машине:

```bash
git clone --depth 1 https://github.com/pbakaus/impeccable /tmp/impeccable
mkdir -p .omp/skills && cp -R /tmp/impeccable/.omp/skills/impeccable .omp/skills/
```
