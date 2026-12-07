# Lighthouse baseline

Сгенерировано `node scripts/lighthouse.mjs --runs=3 --max-runs=5 --include=/hire/`.
Дата: 2026-12-07.

- Цель: продакшен, не локальная сборка. https://artilekt.pro.
- Устройство: mobile, Moto G Power, 4× CPU, simulated slow 4G (Lighthouse default).
- Категории: Performance, Accessibility, Best Practices, SEO.
- Запусков на страницу: 3; если медиана ниже 100 — дополнительные прогоны до 5. В таблице медиана, для Performance в скобках минимум–максимум.
- LCP — Largest Contentful Paint, CLS — Cumulative Layout Shift, TBT — Total Blocking Time (лабораторный прокси INP).
- Страницы: 2 — фильтр `--include=/hire/`. `/design/` добавлен к sitemap; 404 не входит в baseline.
- Сырые HTML/JSON-отчёты: `.lighthouse/latest/` (в git не попадают). Ссылки `HTML` в таблице работают локально после запуска аудита.

## Медиана по страницам

| Локаль | Страниц | Perf | A11y | BP | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| RU | 0 | — | — | — | — | — | — | — |
| EN | 1 | 95 | 100 | 100 | 100 | 1.3 с | 0.000 | 236 мс |
| PT | 1 | 94 | 100 | 100 | 100 | 1.3 с | 0.000 | 276 мс |
| Все | 2 | 95 | 100 | 100 | 100 | 1.3 с | 0.000 | 256 мс |

## Все страницы

| Локаль | Страница | Perf | A11y | BP | SEO | LCP | CLS | TBT | Отчёт |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| EN | [/hire/](https://artilekt.pro/hire/) | 95 (91–97) | 100 | 100 | 100 | 1.3 с | 0.000 | 236 мс | [HTML](../.lighthouse/latest/en-hire-run1.report.html) |
| PT | [/pt/hire/](https://artilekt.pro/pt/hire/) | 94 (94–97) | 100 | 100 | 100 | 1.3 с | 0.000 | 276 мс | [HTML](../.lighthouse/latest/pt-pt-hire-run4.report.html) |

## Что требует внимания

Страниц, где есть что улучшить (категория ниже 100 или CLS > 0,1): **0** из 2.


Худшие по Performance: PT /pt/hire/ (94), EN /hire/ (95).

### LCP

| Страница | LCP |
| --- | ---: |
| EN /hire/ | 1.3 с |
| PT /pt/hire/ | 1.3 с |

#### Обнаружение LCP-ресурса

LCP-ресурс обнаружен в HTML, не ленивый и с приоритетом.

#### Доставка изображений

Изображения отдаются в подходящем размере и формате.

### CLS

| Страница | CLS |
| --- | ---: |
| EN /hire/ | 0.000 |
| PT /pt/hire/ | 0.000 |

#### Виновники сдвигов

| Элемент | Причина | Страниц | CLS |
| --- | --- | ---: | ---: |
| `div.wrap > div.header-actions > nav.lang-switch > span` | Web font loaded (onest-latin-wght-normal-Dun_Rd-l.woff2), Web font loaded (onest-symbols-wght-normal-DxQzqQfC.woff2) | 1 (EN /hire/) | 0.000 |

### TBT

| Страница | TBT |
| --- | ---: |
| PT /pt/hire/ | 276 мс |
| EN /hire/ | 236 мс |

### Ответ сервера

| Страница | TTFB |
| --- | ---: |
| EN /hire/ | 53 мс |
| PT /pt/hire/ | 50 мс |

### Кеширование статики

Все статические файлы кешируются.

### Render-blocking

По аудиту «Render-blocking requests» замечаний нет.

### Неиспользуемый JavaScript

| Ресурс / группа | Значение | Страниц |
| --- | ---: | ---: |
| /assets/index-CEepvQ5-.js | 79 КБ | 1 |
| /pt/assets/index-I2HsI0Fi.js | 79 КБ | 1 |

### Main-thread work

| Ресурс / группа | Значение | Страниц |
| --- | ---: | ---: |
| Other | 1137 мс | 2 |
| Style & Layout | 938 мс | 2 |
| Script Evaluation | 347 мс | 2 |
| Rendering | 109 мс | 2 |
| Parse HTML & CSS | 58 мс | 2 |
| Script Parsing & Compilation | 13 мс | 2 |

## Провалы Accessibility, Best Practices, SEO

| Категория | Аудит | Страниц | Где | Пример |
| --- | --- | ---: | --- | --- |
| Best Practices | Missing source maps for large first-party JavaScript (`valid-source-maps`) | 2 | EN /hire/<br>PT /pt/hire/ | — |

## Артефакты

HTML-отчёты по каждой странице и запуску лежат в `.lighthouse/latest/`; сводка по страницам — `.lighthouse/latest/pages.json`.
