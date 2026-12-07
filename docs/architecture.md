# Архитектура

## Общая схема

```mermaid
flowchart LR
  A[index.html] --> B[Vite client build]
  C[routes.tsx] --> B
  C --> D[Vite SSR build]
  D --> E[prerender.mjs]
  B --> E
  L[VITE_LOCALE] --> B
  L --> D
  E --> F[dist/ RU]
  E --> G[dist-en/ EN]
  F --> H[LiteSpeed / artilekt.ru]
  G --> I[Coolify Nginx / artilekt.pro]
```

Один код, три статических сборки: RU в корне `artilekt.ru`, EN в корне `artilekt.pro`, PT под `/pt/` на `artilekt.pro`. Локаль — параметр сборки: `VITE_LOCALE=ru|en|pt`. Клиентский бандл, SSR-бандл и пререндер всегда собираются с одной локалью, поэтому HTML и гидратация не расходятся. PT получает `BASE_PATH=/pt`, префикс маршрутов и ассетов, свои canonical, `hreflang`, sitemap и 404.

Шрифты: Unbounded Variable — display-голос (H1/H2, hero, CTA), Onest Variable — текст, интерфейс, таблицы. Оба self-host через Fontsource, кириллица и латиница; Unbounded грузится только для заголовков.

## Локали

- `src/content/site.ts` — русский контент и типы (`Site`, `Service`, `CaseStudy`).
- `src/content/site.en.ts` — английский контент, та же структура и слаги, EUR-цены и контакты ЕС.
- `src/content/site.pt.ts` — европейский португальский, та же структура и слаги.
- `src/content/ui.ts` — строки интерфейса RU/EN (навигация, заголовки, подписи, политика).
- `src/content/ui.pt.ts` — строки интерфейса PT; тип `UI` проверяет совпадение полей.
- `src/content/index.ts` — выбирает данные и `ui` по `VITE_LOCALE`, экспортирует `LOCALE`, `BASE_PATH`, `withBase`, `stripBase`.

Правила: компонент не содержит текста, только `ui` и контент; контент не содержит разметки. Новые строки добавляются сразу в оба набора, иначе TypeScript не пропустит (`en: UI`).

## Маршруты и SSG

`routes.tsx` — общий `RouteObject[]`. `entry-server.tsx` поднимает `createStaticHandler` → `createStaticRouter` → `renderToString`.

`scripts/prerender.mjs` получает `OUT_DIR`, `SSR_DIR` и локаль из SSR-бандла:

1. читает шаблон из `OUT_DIR` (`dist`, `dist-en`, `dist-pt`), срезая `BASE_PATH` у ссылки на CSS;
2. для каждого пути из `routePaths()` рендерит HTML, подставляет title/description/canonical/OG/JSON-LD и `lang`;
3. пишет `/<path>/index.html`, `404.html`, `sitemap.xml`, `robots.txt`;
4. удаляет промежуточный SSR-каталог.

Клиент гидрирует разметку (`hydrateRoot`), `RouteMeta` обновляет head и `lang` при переходах, `ScrollRestoration` возвращает наверх.

## SEO

- Уникальные title/description и canonical с завершающим слэшем на каждый маршрут.
- OG/Twitter с `og:image:alt`, width/height и `og:locale`; у кейсов — JPEG 1200×800, у остальных — OG 1200×630.
- `hreflang` ru/en/x-default на оба домена; `canonical` с завершающим слэшем.
- JSON-LD: `ProfessionalService`, `Person`, `OfferCatalog`, `BreadcrumbList`, `Service`, `CreativeWork`; `noindex` только на 404.
- `sitemap.xml` строится из маршрутов с доменом текущей локали и исключает `noindex`; `/sitemap` — HTML-карта для посетителей; `robots.txt` указывает на XML.
- Favicon: SVG + ICO + PNG 16/32, Apple Touch 180, manifest 192/512.
- Цена и валюта в разметке зависят от локали: RUB и EUR.

## Контент

Обезличенные кейсы (6) одинаковы по смыслу во всех локалях. RU не публикует имена клиентов, NDA-детали, GitHub/LinkedIn/Facebook и не упоминает ЕС; EU не упоминает РФ и добавляет GitHub, LinkedIn, Messenger и GDPR/ePrivacy. PT — перевод EU, без отдельной правовой истории.

## Движение

`Motion.tsx` лениво импортирует GSAP и ScrollTrigger. Один вход на страницу (hero/page head) и один scroll-reveal для секций, строк, таблиц и форм; срабатывает один раз. Контент виден без JS; при `prefers-reduced-motion: reduce` движение не загружается. Токены: `--dur-micro 160`, `--dur-ui 240`, `--dur-section 700`, `--dur-hero 900`; три easing-кривые.

## Производительность

- Baseline 30.11.2026: 38 страниц, mobile, 3 прогона. Цель — 100 во всех четырёх категориях; сводка и текущие цифры — `docs/lighthouse.md`, повтор — `npm run audit:lighthouse`.
- CSS инлайнится в HTML на пререндере: отдельного render-blocking запроса нет. HTML растёт до ~70 КБ, но на slow 4G это стабильнее, чем ждать CSS-файл.
- Шрифты: метрические fallback-семейства для Unbounded и Onest, все `max-width` переведены с `ch` на `em`. `font-display: swap` без preload: preload ухудшал FCP/LCP.
- Плашки кейсов: 600/900/1200 WebP и AVIF; первая плашка LCP встраивается в HTML как 600px AVIF для экранов ≤600px. На мобильном LCP плашки — около 1,0 с.
- Three.js и GSAP на touch-устройствах не загружаются: карта — статический SVG, появления — без JS. На desktop живая карта и motion остаются.
- RU: JS пока без `Cache-Control` — правило `text/javascript` в `.htaccess` ждёт рестарта OpenLiteSpeed. CSS и шрифты кешируются. EN: статика 30 дней, `immutable`.
- Живая карта: DPR ≤ 2, пауза вне вьюпорта, отключение движения при `prefers-reduced-motion`.

## Живая карта

На desktop `SystemMap` рисует сетку, линии и поток частиц на canvas через Three.js; на touch — статический SVG. Узлы — DOM-точки, чтобы форма и подписи оставались чёткими. Подписи локализованы (`ui.systemMap`). Курсор притягивает узлы, линии и подписи следуют за ними.

## Деплой

**RU — CyberPanel + OpenLiteSpeed.** `rsync dist/ t-artilekt:public_html/`. Каждый маршрут — каталог с `index.html`. Канонические редиректы и 404 живут в vhost `/usr/local/lsws/conf/vhosts/artilekt.ru/vhost.conf`: `errorpage 404 { url /404.html }` и блок `rewrite` (https, apex-домен, внутренний `index.html` для каталога без слэша). Копия правил — `deploy/litespeed/artilekt.ru.rules.conf`. OLS читает `.htaccess` только при старте и применяет из него только `mod_rewrite`, поэтому `ErrorDocument` и `DirectorySlash` из `.htaccess` не работают. После правки vhost — `lshttpd -t` и `lswsctrl restart`; обычный деплой статики рестарта не требует.

**EU — Coolify, Nginx.** Каталог на хосте `/data/coolify/artilekt/dist` монтируется в контейнер как `/usr/share/nginx/html`. EN лежит в корне, PT — в `/pt/` (`dist-pt/pt/`, ассеты, иконки и manifest скопированы в `/pt/` шагом `scripts/pt-static.mjs`). Конфиг площадки хранится в `deploy/nginx/artilekt.pro.conf`: `try_files $uri $uri/index.html $uri/ =404`, собственные `404.html` и `/pt/404.html`, кеш статики, `application/manifest+json` для `.webmanifest`. После копирования конфига — `nginx -t` и `nginx -s reload` внутри контейнера. HTTPS — Traefik.

## Ограничения

- RU-vhost редактируется на сервере; при пересборке сайта в CyberPanel (например, смена PHP) проверить, что блоки `errorpage` и `rewrite` сохранились.
- Формы заявки нет: конверсия идёт прямыми ссылками в Telegram/телефон/email.
