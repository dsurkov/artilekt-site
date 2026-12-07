---
name: Artilekt
description: Швейцарская типографическая система для сайта независимого инженера
colors:
  paper: "#ffffff"
  wash: "#f2f1ec"
  ink: "#0b0b0b"
  ink-2: "#2f2f2b"
  muted: "#5f5f58"
  rule: "#d7d7d0"
  signal: "#e1261c"
  signal-ink: "#b81c14"
  grid-line: "rgba(11,11,11,0.055)"
typography:
  display:
    fontFamily: "Unbounded Variable, Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  page-title:
    fontFamily: "Unbounded Variable, Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.2vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  section:
    fontFamily: "Unbounded Variable, Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  subhead:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(1rem, 1.3vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  body:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  compact:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  small:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  meta:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
  nav:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.07em"
  control:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0em"
  heading-sm:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  cta:
    fontFamily: "Unbounded Variable, Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 4rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  display-mobile:
    fontFamily: "Unbounded Variable, Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 11vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  section-mobile:
    fontFamily: "Unbounded Variable, Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(2rem, 9vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  price:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2vw, 1.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  stat:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.7vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  contact:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  micro:
    fontFamily: "Onest Variable, system-ui, sans-serif"
    fontSize: "0.5625rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.04em"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "56px"
  3xl: "104px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-primary-hover:
    backgroundColor: "{colors.signal-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  contact-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "9px 10px"
---

# Artilekt — дизайн-система

## Overview

**Creative North Star: «Сетка как аргумент».**

Сайт выглядит как инженерный документ, а не как маркетинговый лендинг: бумажное поле, чёрная краска, сигнальный красный, видимые линейки и крупная гротескная типографика. Швейцарская типографика здесь не стилизация, а способ показать процесс: всё измерено, подчинено сетке и не прячется за декором.

Система живёт на контрасте масштабов — огромный заголовок и мелкая мета-строка, плотная таблица и много воздуха. Единственная анимация — живая карта системы «сайт → заявка → CRM → автоматизация → продажи», которая реагирует на курсор. Она показывает предмет работы, а не украшает экран.

**Key Characteristics:**

- Белое поле и чёрная краска; красный только для действия, акцента и главного узла.
- 12-колоночная сетка с волосяными линейками и жёсткими углами.
- Unbounded Variable для крупных утверждений, Onest Variable для текста и интерфейса.
- Таблицы вместо карточек; данные выровнены по правому краю и набраны табличными цифрами.
- Фоновая сетка — 13 волосяных линий реальной 12-колоночной сетки: те же колонки, gap и поля, что у контейнера `.wrap`, поэтому любой блок стоит на линиях. Две бегущие точки — красная и чернильная — движутся поверх сетки и не мешают чтению.
- Движение: живая Three.js-карта и сдержанные GSAP-появления секций; один раз, без bounce. Плюс прелоадер, курсор и скроллбар в бренде.
- Двухцветные линейные иконки: ink + signal-ink, одна осмысленная красная деталь. Правила — `docs/brand-icons.md`.

## Colors

- **Paper (#FFFFFF)** — основной фон. Чистый белый, без кремовых оттенков.
- **Wash (#F2F1EC)** — тихие секции и подложки плашек; не используется для текста.
- **Ink (#0B0B0B)** — текст, линии, кнопки. Не чистый чёрный, чтобы не звенеть на белом.
- **Ink 2 (#2F2F2B)** — основной текст абзацев и описаний.
- **Muted (#5F5F58)** — мета-подписи и вторичный текст; контраст ≥ 6:1 на белом.
- **Rule (#D7D7D0)** — внутренние линейки таблиц и списков; не для акцентов.
- **Signal (#E1261C)** — крупные акценты, узел «Продажи», верхняя линейка акцентного тарифа. Не для мелкого текста.
- **Signal Ink (#B81C14)** — красный для мелкого текста и ссылок; контраст ≥ 6:1.
- **Grid line (rgba(11,11,11,0.055))** — линии фоновой 12-колоночной сетки. Не используется для границ компонентов.

**The Signal Rule.** Красный означает действие или результат, а не украшение. Если элемент не кликается и не является итоговым узлом системы — он чёрный или серый.

**The No-Gray-on-Color Rule.** На тёмной подложке вторичный текст берётся из тёплой бумажной шкалы (#D9D9D0), а не из серого.

## Typography

- **Display:** Unbounded Variable 800, `clamp(2.5rem, 6vw, 5.25rem)`, line-height 0.92, tracking −0.04em, uppercase в hero.
- **Page title:** Unbounded Variable 800, `clamp(2.5rem, 5.2vw, 4.5rem)`, line-height 0.96.
- **Section:** Unbounded Variable 800, `clamp(2rem, 4vw, 3.25rem)`, line-height 1, tracking −0.03em.
- **Text voice:** Onest Variable 400 для абзацев, 600 для подписей и управления, 700 для подзаголовков и карточных заголовков.
- **Lead, body, compact:** 19px / 17px / 15px; line-height 1.5–1.55.
- **Small, nav, meta, micro:** 14px / 12px / 11px / 9px; meta и nav — uppercase с трекингом.
- **Price, stat, contact:** `clamp(1.5rem, 2vw, 1.75rem)` / `clamp(1.125rem, 1.7vw, 1.5rem)` / `clamp(2rem, 4vw, 3.5rem)`; Onest, не display.
- **Cyrillic:** обе гарнитуры с кириллицей; Unbounded загружается только для заголовков, Onest — для текста. Мера 65–75 символов, длинные слова не выходят за экран (hyphens + overflow-wrap).
- **Numerals:** табличные цифры включены глобально; цены и сроки выравниваются по правому краю.

**The Two-Weight Rule.** Заголовок держится на размере и весе, а не на декоративных приёмах: без градиентов, обводок и теней. Внутри одного блока — не больше двух весов.

## Layout

- Контейнер: max-width 1440px, боковые поля `clamp(20px, 4vw, 56px)`.
- Сетка: 12 колонок, gap `clamp(14px, 1.8vw, 28px)`.
- Все многоколоночные блоки стоят на той же сетке: ряды из 2, 3 и 4 колонок — это спаны 6, 4 и 3, а внутренние отступы заменены gap. Поэтому границы блоков совпадают с фоновыми линиями. Исключение — центрированные композиции: CTA, колонки графика Lighthouse и сетка иконок.
- Hero: текст 7 колонок, живая карта 5 колонок, факты — полная ширина под линейкой.
- Секции: вертикальный ритм `clamp(56px, 7vw, 104px)`; заголовок секции 8 колонок, пояснение 4.
- Списки и таблицы: линейка сверху толщиной 1px, строки разделены #D7D7D0.
- Мобильные: с 1100px hero складывается, с 900px — мобильное меню, списки в одну колонку, таблицы получают горизонтальный скролл внутри контейнера.
- Sticky-хедер 64px; якоря учитывают его высоту через `scroll-padding-top`.

**The Rule Rule.** Любая граница — это либо структурная линейка (1px, ink), либо разделитель (1px, rule). Никаких полупрозрачных рамок и скруглений.

## Elevation & Depth

Система плоская: теней нет. Глубина создаётся порядком слоёв и линейками, а не размытием. Единственная «глубина» — живая карта, где узлы и поток частиц лежат на сетке.

**The Flat-Paper Rule.** Если элементу нужна тень, чтобы отделиться, — ошибка в сетке или контрасте, а не повод добавить box-shadow.

## Motion

Движение подчинено одному правилу: сначала смысл, потом эффект. Никакого scroll-jacking, bounce и параллакса на тексте.

- **Scroll:** только то, что начинается ниже первого экрана: заголовки секций, строки услуг и кейсов, тарифы, таблицы и формы появляются один раз при входе в 88% вьюпорта. 700 ms, шаг 60 ms, максимум 4 элемента за пакет. Первый экран показывается сразу, без входной анимации.
- **Tokens:** `--dur-micro 160ms`, `--dur-ui 240ms`, `--dur-section 700ms`, `--dur-hero 900ms`; `--ease cubic-bezier(0.16, 1, 0.3, 1)`, `--ease-soft cubic-bezier(0.22, 1, 0.36, 1)`, `--ease-dramatic cubic-bezier(0.77, 0, 0.175, 1)`.
- **Implementation:** scroll — GSAP + ScrollTrigger отдельным ленивым чанком. Контент видим без JS; при `prefers-reduced-motion: reduce` движение отключается полностью.
- **States:** hover/press — 160 ms; смена панели и аккордеона — 240 ms; никаких `transition: all`.
- **Backdrop:** красная точка 4 px идёт по линиям сетки 27 s, чернильная 3 px — 38 s. Обе скрыты при reduced motion.
- **Preloader:** знак из красного квадрата, слово ARTILEKT и линия; максимум 520 ms после `load`, затухание 260 ms, CSS-страховка — 1,2 s. Затем растворяется и показывает страницу. При reduced motion не показывается.
- **Icons:** красная деталь прорисовывается 1,2 s при входе; hover повторяет один раз. Без бесконечных циклов.
- **Cursor:** красный квадрат 6 px + рамка 30 px; над ссылкой рамка 48 px и красная. Только fine pointer и только без reduced motion. Нативный курсор остаётся на полях ввода.

## Shapes

- Радиус 0 везде: кнопки, плашки, таблицы, изображения.
- Изображения — прямоугольные плашки с рамкой 1px #D7D7D0, соотношение 4:3 в списках и 3:2 в кейсе.
- **Иконки** — только авторские SVG, сетка 32×32, штрих 1,5 px, без библиотек и эмодзи. Основа — ink, ровно одна деталь — signal-ink.
- **Анимация иконки** — прорисовка красной детали 1,2 s; при reduced motion статично.
- **Иллюстрации** — SVG 1200×800 без текста: сетка, линейки, красный модуль. Пересобираются `scripts/gen-plates.mjs`.
- **Брендовый квадрат** — 6–18 px, signal или ink. Используется в логотипе, прелоадере, заголовках секций и подписи «Сделано в Артилект».
- Декоративные фигуры не используются; сетка и линейки — единственный орнамент.

## Components

- **Primary button:** фон ink, текст paper, радиус 0; hover — signal-ink; стрелка сдвигается на 3px. Высота ≥ 48px.
- **Ghost button:** прозрачный фон, рамка 1px ink; hover — инверсия.
- **Nav link:** 12px uppercase 600, tracking 0.07em; активная страница — нижняя линейка ink. Без пилюль и фонов.
- **Service row:** строка 4 колонки: название, описание с функционалом и интеграциями, цена «от», стрелка; разделитель rule; hover — wash.
- **Case row:** плашка 4 колонки + текст 8 колонок; отрасль — meta, функционал и интеграции — две строки перед стеком, стек — над линейкой.
- **Capability grid:** две колонки — «Функционал» и «Интеграции»; заголовки meta с красным квадратом, пункты списка в две колонки с линейками rule. На ≤900 px — одна колонка, на ≤600 px — пункты в один столбец. Используется на страницах услуг; в карточках те же данные выводятся строками.
- **Data table:** заголовки meta, ячейки 15px, цифры справа; caption — 19px 700.
- **Quality scores:** четыре оценки Lighthouse на 12-колоночной сетке: первый и четвёртый блоки — 7 колонок, второй и третий — 5, ряды 7+5 и 5+7. Зеркальный ритм даёт иерархию без одинаковых плашек; на ≤900 px — 6+6, на ≤600 px — столбец с линейками rule.
- **Plan column:** верхняя линейка 4px ink (акцент — signal), цена display-масштаба, без карточек.
- **FAQ:** `details` с собственной иконкой плюс/минус на CSS; hover — signal-ink.
- **Forms:** поле с рамкой 1px ink, радиус 0, подпись meta, focus — 2px signal-ink. Ошибка и успех — цветом и текстом, не только цветом.
- **Design system page:** `/design` — живой каталог токенов и компонентов; **sitemap page** `/sitemap` — HTML-карта для посетителей.
- **Fact table:** две колонки (meta / значение), строки rule.
- **System map:** DOM-точки 8px (последняя — 12px signal), SVG/Canvas-линии и красные частицы; подписи meta с бумажной подложкой.
- **Footer contact:** блок `#contact` — кнопки-строки с иконкой, действием и значением (Telegram, WhatsApp/MAX, звонок, Messenger, email). Кнопка «Связаться» ведёт сюда якорем.
- **Charts:** горизонтальные полосы LCP и вертикальные колонки Lighthouse. Значение всегда текстом; полоса — дубль, не единственный носитель данных.
- **Documents:** карточки с SVG-плашкой 3:2, тегом, заголовком и одной строкой. Текст не впечатан в картинку.
- **Consent:** нижняя панель с верхней линейкой signal, двумя кнопками и ссылкой на политику. Выбор хранится только в браузере.

## Case studies

Кейс — отдельный лендинг-разбор, а не карточка каталога. Полные правила и чек-лист — [docs/CASE-PLAYBOOK.md](docs/CASE-PLAYBOOK.md); здесь — визуальная часть.

- **Порядок:** заголовок и факты → мир клиента и метрики → задача и ограничения → вопросы доверия → бренд → палитра → wireframes и порядок блоков → скриншоты → детали → цифры рынка → инженерия → путь посетителя → цитата → результат → следующий кейс и CTA.
- **Шаблон один.** `CaseStoryPage.tsx` рендерит данные `CaseStory`; отдельная страница под каждый кейс не создаётся. Новый визуальный приём добавляется в общий набор `.story-*`.
- **Доказательства вместо декора.** Скриншоты — с рабочего продукта, с подписью и на языке рынка: RU — русский интерфейс, EN/PT — английский, если он есть. Wireframes — SVG-схемы по реальной структуре, не скриншоты и не фейковый «браузер». Таблицы — для сравнений и порядка, графики — только для чисел с источником.
- **Скриншоты-доказательства.** Ключевые экраны с цифрами, ценами, шагами и таблицами выводятся на всю ширину; остальные — в две колонки; телефонный кадр — отдельно. Только реальные экраны, без нарисованных дашбордов.
- **Retina.** Desktop снимается при DPR 2, узкие посадочные — при DPR 3; в разметке 1×/2× WebP через `srcset`, `width`/`height` в CSS-пикселях. На DPR 2 проверяется, что грузится 2×.
- **Мобильный просмотр.** У доказательного скриншота есть ссылка на 2×-файл в полном размере: на телефоне таблица не читается в масштабе страницы.
- **Сравнение языков.** На EU-кейсе блок `story-compare`: главный hero RU и EN рядом, подписи meta с красным квадратом. На RU-кейсе не выводится.
- **Бренд клиента — в цитате, не вместо системы.** Логотип, палитра и типографика клиента показываются в блоках «Бренд»/«Палитра»; сетка, линейки и красный акцент ARTILEKT остаются каркасом страницы.
- **Один H1, один целевой шаг.** Заголовок — название проекта; в конце — следующий кейс и контактный блок. Никаких промежуточных форм.
- **Мобильный приоритет.** Скриншоты читаются на 390 px, телефонный кадр не растягивается на всю ширину, таблицы прокручиваются, wireframes остаются читаемыми.
- **Честность.** Нет выдуманных метрик, отзывов, имён и «до/после». Если доказательств нет, кейс остаётся карточкой.

## Do's and Don'ts

- Делайте: крупные заголовки с отрицательным трекингом, таблицы, линейки, асимметрию, один акцентный цвет.
- Делайте: подписи и цифры в meta-стиле; описания — обычным предложением с точкой.
- Делайте: реальные кейсы и цены вместо обещаний; подписи изображений объясняют предмет.
- Не делайте: карточки с иконкой и заголовком как структуру страницы, скругления, тени, градиенты.
- Не делайте: красный для длинного текста, серый на красном, декоративные эмодзи и иконочные шрифты.
- Не делайте: движение на каждой строке одновременно, параллакс на тексте, бесконечные циклы; появление срабатывает один раз.
