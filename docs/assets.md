# Изображения и провенанс

Модель: `openai/gpt-image-2.5-sunburst` через OpenRouter Images API (`/api/v1/images`, размер 1536×1024).
Полные промпты: `public/images/prompts.json`. Каждый шиппинг-растр содержит встроенный промпт (метаданные Impeccable); у плашек кейсов рядом лежит `.json`-сайдкар, у OG промпт только встроен.

| Файл | Назначение | Обработка |
|---|---|---|
| `case-service-network.webp` | обложка кейса I CAN FIX: живой первый экран icanfix.ru с мастером и формой | 1200×800, WebP q85, снимок 1248×900 DPR 2, кроп 3:2; варианты 600/900/1200 WebP и AVIF |
| `cases/service-network/*.webp` | экраны лонгрида I CAN FIX: hero, about, promises, reviews, price, address, mobile | 1×/2× WebP q82; desktop 1248/2496 px, DPR 2; телефон 390/780 px |
| `cases/service-network/logo.svg` | знак I CAN FIX для блока «Бренд» | SVG из шапки icanfix.ru, синий `#187AEF` и серый `#76787C` |
| `case-dance-school.webp` | плашка «Онлайн-школа танцев» | 1200×800, WebP q82 |
| `case-travel-guide.webp` | плашка «Издатель путеводителей» | 1200×800, WebP q82 |
| `case-media-player.webp` | плашка «Видеогид по городам» | 1200×800, WebP q82 |
| `case-repair-saas.webp` | плашка «SaaS-платформа выездного ремонта» | 1200×800, WebP q82 |
| `case-bookstore.webp` | плашка «Интернет-магазин издательства» | 1200×800, WebP q82 |
| `case-dance-fest.webp` | обложка кейса Yerevan Open 26 на RU: живой герой dance-fest.am/ru | 1200×800, WebP q82, снимок 1440×900 |
| `case-dance-fest-en.webp` | обложка кейса Yerevan Open 26 на EN/PT: живой герой dance-fest.am/en | 1200×800, WebP q82, снимок 1440×900 |
| `cases/dance-fest/ru/*.webp` | скриншоты RU-лонгрида Yerevan Open 26: hero, about, experience, program, judges, venue, faq, schedule, check, mobile-hero | 1×/2× WebP q82; desktop 1248/2496 px, DPR 2; телефон 390/780 px |
| `cases/dance-fest/en/*.webp` | те же экраны EN-лонгрида (EN и PT) | 1×/2× WebP q82; desktop 1248/2496 px, DPR 2; телефон 390/780 px |
| `cases/dance-fest/logo-mark.svg` | знак фестиваля для блока «Бренд»: горизонтальный логотип в квадратном поле | SVG, исходник `02-branding/14-logos/01-yerevan-open-26/01-source-horizontal.svg` |
| `case-berrika.webp` | обложка кейса «Берика»: живой первый экран berrika.ru с банками и меню | 1200×800, WebP q85, снимок 1200×800 при DPR 2; варианты 600/900/1200 WebP и AVIF |
| `cases/berrika/*.webp` | экраны лонгрида «Берики»: hero, обещания, три карточки принципов, две половины ленты вкусов, опрос, фермерская ягода, полки, две половины отзывов, телефон | 1×/2× WebP q82; desktop 1248/2496 px, DPR 2; телефон 390/780 px |
| `cases/berrika/logo.svg` | словесный знак «Берика» для блока «Бренд» | SVG из шапки сайта, чёрный знак на прозрачном фоне |
| `case-telo-textile.webp` | обложка кейса TELO: брендовая съёмка с сайта telotextile.com | 1200×800, WebP q84, кроп 3:2 из 2048×1152 DPR 1; варианты 600/900/1200 WebP q84 и AVIF q55 |
| `cases/telo-textile/*.webp` | экраны лонгрида TELO: hero (RU), hero-kk (KZ), catalog, product, details, collection, experience, phone | 1×/2× WebP q82–84; desktop 1248/2496 px, DPR 2; телефон 390/780 px |
| `cases/telo-textile/logo.svg` | логотип TELO для блока «Бренд» | SVG из шапки сайта, `currentColor` |
| `case-tiva-beauty.webp` | обложка кейса TIVA BEAUTY: живой первый экран tivabeauty.ca | 1200×800, WebP q85, снимок 1248×900 DPR 2 |
| `cases/tiva-beauty/*.webp` | экраны лонгрида TIVA BEAUTY: hero, why, how, before/after, услуги, цена и пакеты, журнал, клуб, вход и телефон | 1×/2× WebP q82–84; desktop 1248/2496 px, DPR 2; телефон 390/780 px |
| `cases/tiva-beauty/logo-mark.svg` | словесный знак TIVA BEAUTY для блока «Бренд» | SVG из шапки сайта, `currentColor` |
| `og-cover.jpg` | OG/Twitter 1200×630 | JPEG q88, центральный кроп |
| `case-*-600.webp`, `case-*-900.webp` | адаптивные плашки | WebP q78, ресайз из 1200×800 |
| `case-*-600.avif`, `case-*-900.avif`, `case-*-1200.avif` | адаптивные плашки | AVIF q55, из PNG-ресайза |
| `og/case-*.jpg` | OG кейсов 1200×800 | JPEG q86, производные от WebP-плашек |
| `og/case-dance-fest-og.jpg`, `og/case-dance-fest-en-og.jpg` | OG кейса Yerevan Open 26 | JPEG q86, производные от соответствующих обложек |
| `denis-surkov.jpg` | аватар на `/about` RU | 320×320 JPEG, источник `t.me/i/userpic/320/artilekt.jpg` (30.11.2026) |
| `plate-brand.svg` | обложка дизайн-системы | SVG 1200×800, `scripts/gen-plates.mjs` |
| `plate-report.svg` | обложка отчёта | SVG 1200×800, `scripts/gen-plates.mjs` |
| `plate-compliance.svg` | обложка политики | SVG 1200×800, `scripts/gen-plates.mjs` |
| `plate-launch.svg` | обложка процесса | SVG 1200×800, `scripts/gen-plates.mjs` |

## Правила

- Текст на изображениях не генерируется: вся типографика — HTML. Это исключает артефакты и сохраняет доступность.
- Серия едина: швейцарская печатная графика, чёрная краска на бумаге, один сигнальный красный, полутоновые точки, без логотипов и подписей.
- Перегенерация: `npm run images` (нужен `OPENROUTER_API_KEY`), затем `npm run images:responsive` (нужны `cwebp`, `avifenc`, `sips`) для 600/900/1200 WebP и AVIF. Сырые PNG в репозиторий не попадают. 600px AVIF первой плашки встраивается в HTML страницы кейса на пререндере, чтобы LCP не ждал отдельного запроса.
- OG JPEG кейсов пересобираются из соответствующих WebP при изменении плашек; отдельного промпта у них нет.
- Плашки не изображают реальные интерфейсы клиентов и не выдаются за скриншоты; это иллюстрации к обезличенным кейсам.
- Обложки Yerevan Open 26 — снимки живого сайта, не генерация: RU-версия для RU-кейса, английская для EN/PT (правило «язык = рынок»). Снимаются при 1440×900, отрезается полоса прокрутки, кадр приводится к 1170×735 и центрируется на фоне цвета шапки `#031539` в поле 1200×800. Поля в 15–33 px оставляют логотип и кнопку регистрации внутри 4:3-кадра карточки. OG — производные от тех же файлов.
- Первый экран лонгрида TELO переснят 02.12.2026 с живого telotextile.com при viewport 1248×713 CSS px и DPR 2 после смены кампании на главной — теперь это «Адвент-календарь опытов TELO в конце года»; казахский первый экран (`hero-kk`) снят в тот же день с `/kk/` при тех же параметрах. Остальные экраны сняты 01.12.2026.
- Скриншоты лонгрида Yerevan Open 26 сняты 01.12.2026 с живых `/ru/` и `/en/` при viewport 1248 CSS px и DPR 2; закреплённая шапка клиентского сайта скрыта только на кадрах внутренних секций. Судьи обрезаны до первых 1200 CSS px (заголовок и четыре ряда карточек), телефон — полный первый экран с кнопками. Шкала заявок в кейсе — данные публичного расписания на ту же дату.
- SVG-плашки документов генерируются детерминированно: `npm run gen:plates`, без OpenRouter. Текст на них не рисуется, вся типографика — HTML.
- Аватар взят из публичного профиля Telegram владельца по его просьбе и показывается только на RU-сайте. При смене фото файл обновляется вручную; EU-версия аватар не использует.
