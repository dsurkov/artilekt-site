# Lighthouse baseline

Сгенерировано `node scripts/lighthouse.mjs --runs=1 --max-runs=5`.
Дата: 2026-11-30.

- Цель: продакшен, не локальная сборка. https://artilekt.ru и https://artilekt.pro.
- Устройство: mobile, Moto G Power, 4× CPU, simulated slow 4G (Lighthouse default).
- Категории: Performance, Accessibility, Best Practices, SEO.
- Запусков на страницу: 1; если медиана ниже 100 — дополнительные прогоны до 5. В таблице медиана, для Performance в скобках минимум–максимум.
- LCP — Largest Contentful Paint, CLS — Cumulative Layout Shift, TBT — Total Blocking Time (лабораторный прокси INP).
- Страницы: 38 — 19 из sitemap каждого домена; `/design/` индексируется. 404 не входит в baseline.
- Сырые HTML/JSON-отчёты: `.lighthouse/latest/` (в git не попадают). Ссылки `HTML` в таблице работают локально после запуска аудита.

## Медиана по страницам

| Локаль | Страниц | Perf | A11y | BP | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| RU | 19 | 100 | 100 | 100 | 100 | 1.1 с | 0.000 | 12 мс |
| EN | 19 | 100 | 100 | 100 | 100 | 971 мс | 0.000 | 8 мс |
| Оба | 38 | 100 | 100 | 100 | 100 | 996 мс | 0.000 | 9 мс |

## Все страницы

| Локаль | Страница | Perf | A11y | BP | SEO | LCP | CLS | TBT | Отчёт |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| RU | [/](https://artilekt.ru/) | 100 (78–100) | 100 | 100 | 100 | 1.1 с | 0.000 | 30 мс | [HTML](../.lighthouse/latest/ru-home-run3.report.html) |
| RU | [/services/](https://artilekt.ru/services/) | 100 | 100 | 100 | 100 | 1.0 с | 0.000 | 13 мс | [HTML](../.lighthouse/latest/ru-services.report.html) |
| RU | [/services/sites/](https://artilekt.ru/services/sites/) | 100 | 100 | 100 | 100 | 998 мс | 0.002 | 11 мс | [HTML](../.lighthouse/latest/ru-services-sites.report.html) |
| RU | [/services/apps/](https://artilekt.ru/services/apps/) | 100 | 100 | 100 | 100 | 1.1 с | 0.016 | 32 мс | [HTML](../.lighthouse/latest/ru-services-apps.report.html) |
| RU | [/services/automation/](https://artilekt.ru/services/automation/) | 100 | 100 | 100 | 100 | 1.1 с | 0.000 | 14 мс | [HTML](../.lighthouse/latest/ru-services-automation.report.html) |
| RU | [/services/support/](https://artilekt.ru/services/support/) | 100 | 100 | 100 | 100 | 1.1 с | 0.000 | 23 мс | [HTML](../.lighthouse/latest/ru-services-support.report.html) |
| RU | [/cases/](https://artilekt.ru/cases/) | 100 | 100 | 100 | 100 | 1.2 с | 0.000 | 12 мс | [HTML](../.lighthouse/latest/ru-cases.report.html) |
| RU | [/cases/service-network/](https://artilekt.ru/cases/service-network/) | 100 | 100 | 100 | 100 | 1.1 с | 0.000 | 12 мс | [HTML](../.lighthouse/latest/ru-cases-service-network.report.html) |
| RU | [/cases/dance-school/](https://artilekt.ru/cases/dance-school/) | 100 | 100 | 100 | 100 | 1.0 с | 0.000 | 10 мс | [HTML](../.lighthouse/latest/ru-cases-dance-school.report.html) |
| RU | [/cases/travel-guide/](https://artilekt.ru/cases/travel-guide/) | 100 | 100 | 100 | 100 | 1.0 с | 0.031 | 9 мс | [HTML](../.lighthouse/latest/ru-cases-travel-guide.report.html) |
| RU | [/cases/media-player/](https://artilekt.ru/cases/media-player/) | 100 | 100 | 100 | 100 | 1.1 с | 0.000 | 8 мс | [HTML](../.lighthouse/latest/ru-cases-media-player.report.html) |
| RU | [/cases/repair-saas/](https://artilekt.ru/cases/repair-saas/) | 100 | 100 | 100 | 100 | 1.1 с | 0.000 | 19 мс | [HTML](../.lighthouse/latest/ru-cases-repair-saas.report.html) |
| RU | [/cases/bookstore/](https://artilekt.ru/cases/bookstore/) | 100 | 100 | 100 | 100 | 1.0 с | 0.000 | 16 мс | [HTML](../.lighthouse/latest/ru-cases-bookstore.report.html) |
| RU | [/about/](https://artilekt.ru/about/) | 100 (98–100) | 100 | 100 | 100 | 1.0 с | 0.000 | 10 мс | [HTML](../.lighthouse/latest/ru-about-run2.report.html) |
| RU | [/pricing/](https://artilekt.ru/pricing/) | 100 | 100 | 100 | 100 | 1.2 с | 0.000 | 4 мс | [HTML](../.lighthouse/latest/ru-pricing.report.html) |
| RU | [/contacts/](https://artilekt.ru/contacts/) | 100 | 100 | 100 | 100 | 929 мс | 0.001 | 9 мс | [HTML](../.lighthouse/latest/ru-contacts.report.html) |
| RU | [/privacy/](https://artilekt.ru/privacy/) | 100 | 100 | 100 | 100 | 914 мс | 0.000 | 2 мс | [HTML](../.lighthouse/latest/ru-privacy.report.html) |
| RU | [/sitemap/](https://artilekt.ru/sitemap/) | 100 | 100 | 100 | 100 | 908 мс | 0.000 | 6 мс | [HTML](../.lighthouse/latest/ru-sitemap.report.html) |
| RU | [/design/](https://artilekt.ru/design/) | 100 | 100 | 100 | 100 | 1.2 с | 0.000 | 37 мс | [HTML](../.lighthouse/latest/ru-design.report.html) |
| EN | [/](https://artilekt.pro/) | 100 | 100 | 100 | 100 | 1.1 с | 0.001 | 19 мс | [HTML](../.lighthouse/latest/en-home.report.html) |
| EN | [/services/](https://artilekt.pro/services/) | 100 | 100 | 100 | 100 | 818 мс | 0.000 | 4 мс | [HTML](../.lighthouse/latest/en-services.report.html) |
| EN | [/services/sites/](https://artilekt.pro/services/sites/) | 100 | 100 | 100 | 100 | 961 мс | 0.000 | 7 мс | [HTML](../.lighthouse/latest/en-services-sites.report.html) |
| EN | [/services/apps/](https://artilekt.pro/services/apps/) | 100 | 100 | 100 | 100 | 959 мс | 0.000 | 6 мс | [HTML](../.lighthouse/latest/en-services-apps.report.html) |
| EN | [/services/automation/](https://artilekt.pro/services/automation/) | 100 | 100 | 100 | 100 | 959 мс | 0.000 | 8 мс | [HTML](../.lighthouse/latest/en-services-automation.report.html) |
| EN | [/services/support/](https://artilekt.pro/services/support/) | 100 | 100 | 100 | 100 | 989 мс | 0.016 | 10 мс | [HTML](../.lighthouse/latest/en-services-support.report.html) |
| EN | [/cases/](https://artilekt.pro/cases/) | 100 | 100 | 100 | 100 | 993 мс | 0.000 | 8 мс | [HTML](../.lighthouse/latest/en-cases.report.html) |
| EN | [/cases/service-network/](https://artilekt.pro/cases/service-network/) | 100 (97–100) | 100 | 100 | 100 | 1.1 с | 0.000 | 37 мс | [HTML](../.lighthouse/latest/en-cases-service-network-run2.report.html) |
| EN | [/cases/dance-school/](https://artilekt.pro/cases/dance-school/) | 100 | 100 | 100 | 100 | 968 мс | 0.000 | 9 мс | [HTML](../.lighthouse/latest/en-cases-dance-school-run2.report.html) |
| EN | [/cases/travel-guide/](https://artilekt.pro/cases/travel-guide/) | 100 (94–100) | 100 | 100 | 100 | 980 мс | 0.000 | 33 мс | [HTML](../.lighthouse/latest/en-cases-travel-guide-run5.report.html) |
| EN | [/cases/media-player/](https://artilekt.pro/cases/media-player/) | 100 (99–100) | 100 | 100 | 100 | 968 мс | 0.000 | 7 мс | [HTML](../.lighthouse/latest/en-cases-media-player-run1.report.html) |
| EN | [/cases/repair-saas/](https://artilekt.pro/cases/repair-saas/) | 100 | 100 | 100 | 100 | 975 мс | 0.033 | 8 мс | [HTML](../.lighthouse/latest/en-cases-repair-saas-run2.report.html) |
| EN | [/cases/bookstore/](https://artilekt.pro/cases/bookstore/) | 100 (84–100) | 100 | 100 | 100 | 971 мс | 0.000 | 10 мс | [HTML](../.lighthouse/latest/en-cases-bookstore-run1.report.html) |
| EN | [/about/](https://artilekt.pro/about/) | 100 | 100 | 100 | 100 | 978 мс | 0.021 | 6 мс | [HTML](../.lighthouse/latest/en-about-run2.report.html) |
| EN | [/pricing/](https://artilekt.pro/pricing/) | 100 | 100 | 100 | 100 | 989 мс | 0.000 | 8 мс | [HTML](../.lighthouse/latest/en-pricing-run3.report.html) |
| EN | [/contacts/](https://artilekt.pro/contacts/) | 100 | 100 | 100 | 100 | 823 мс | 0.002 | 6 мс | [HTML](../.lighthouse/latest/en-contacts-run3.report.html) |
| EN | [/privacy/](https://artilekt.pro/privacy/) | 100 | 100 | 100 | 100 | 806 мс | 0.043 | 5 мс | [HTML](../.lighthouse/latest/en-privacy-run1.report.html) |
| EN | [/sitemap/](https://artilekt.pro/sitemap/) | 100 | 100 | 100 | 100 | 810 мс | 0.000 | 7 мс | [HTML](../.lighthouse/latest/en-sitemap-run2.report.html) |
| EN | [/design/](https://artilekt.pro/design/) | 100 (99–100) | 100 | 100 | 100 | 1.0 с | 0.000 | 33 мс | [HTML](../.lighthouse/latest/en-design-run3.report.html) |

## Что требует внимания

Страниц, где есть что улучшить (категория ниже 100 или CLS > 0,1): **0** из 38.


Худшие по Performance: RU / (100), RU /services/ (100), RU /services/sites/ (100), RU /services/apps/ (100), RU /services/automation/ (100).

### LCP

| Страница | LCP |
| --- | ---: |
| RU /design/ | 1.2 с |
| RU /cases/ | 1.2 с |
| RU /pricing/ | 1.2 с |
| RU / | 1.1 с |
| RU /cases/repair-saas/ | 1.1 с |
| RU /cases/service-network/ | 1.1 с |

#### Обнаружение LCP-ресурса

LCP-ресурс обнаружен в HTML, не ленивый и с приоритетом.

#### Доставка изображений

Изображения отдаются в подходящем размере и формате.

### CLS

| Страница | CLS |
| --- | ---: |
| EN /privacy/ | 0.043 |
| EN /cases/repair-saas/ | 0.033 |
| RU /cases/travel-guide/ | 0.031 |
| EN /about/ | 0.021 |
| RU /services/apps/ | 0.016 |
| EN /services/support/ | 0.016 |

#### Виновники сдвигов

| Элемент | Причина | Страниц | CLS |
| --- | --- | ---: | ---: |
| `div.page-head-grid > div.page-lead > p.meta-line > span` | Web font loaded (onest-latin-wght-normal-Dun_Rd-l.woff2) | 8 (RU /services/automation/<br>RU /services/support/<br>RU /design/<br>EN /services/sites/<br>EN /services/automation/<br>EN /cases/<br>и ещё 2) | 0.000 |
| `div.page-head-grid > div.page-lead > p.meta-line > span` | Web font loaded (onest-cyrillic-wght-normal-DayYxulF.woff2) | 3 (RU /services/support/<br>RU /about/<br>RU /pricing/) | 0.000 |
| `section.section > div.wrap > div.prose > div` | Web font loaded (onest-latin-wght-normal-Dun_Rd-l.woff2), Web font loaded (unbounded-latin-wght-normal-D5afBTBx.woff2) | 1 (EN /privacy/) | 0.043 |
| `body > div#root > main#main > section.section` | Web font loaded (unbounded-latin-wght-normal-D5afBTBx.woff2) | 1 (EN /cases/repair-saas/) | 0.033 |
| `body > div#root > main#main > section.section` | Web font loaded (onest-latin-wght-normal-Dun_Rd-l.woff2), Web font loaded (unbounded-cyrillic-wght-normal-C627f1f8.woff2) | 1 (RU /cases/travel-guide/) | 0.031 |
| `div.wrap > div.split > div.split-main > p` | Web font loaded (unbounded-latin-wght-normal-D5afBTBx.woff2) | 1 (EN /about/) | 0.021 |
| `body > div#root > main#main > section.section` | Web font loaded (onest-cyrillic-wght-normal-DayYxulF.woff2), Web font loaded (onest-latin-wght-normal-Dun_Rd-l.woff2) | 1 (RU /services/apps/) | 0.016 |
| `body > div#root > main#main > section.section` | Web font loaded (onest-latin-wght-normal-Dun_Rd-l.woff2) | 1 (EN /services/support/) | 0.016 |

### TBT

| Страница | TBT |
| --- | ---: |
| RU /design/ | 37 мс |
| EN /cases/service-network/ | 37 мс |
| EN /design/ | 33 мс |
| EN /cases/travel-guide/ | 33 мс |
| RU /services/apps/ | 32 мс |
| RU / | 30 мс |

### Ответ сервера

| Страница | TTFB |
| --- | ---: |
| EN / | 304 мс |
| RU /about/ | 181 мс |
| RU /services/apps/ | 168 мс |
| RU /pricing/ | 166 мс |
| RU /services/sites/ | 165 мс |
| RU /services/automation/ | 163 мс |

### Кеширование статики

| Файл | Размер | Страниц |
| --- | ---: | ---: |
| /assets/index-CetIbaxB.js | 117 КБ | 19 |
| /images/case-travel-guide-600.avif | 18 КБ | 2 |
| /images/case-dance-school-600.avif | 12 КБ | 4 |
| /images/case-media-player-600.avif | 11 КБ | 1 |
| /images/case-service-network-600.avif | 11 КБ | 4 |
| /images/case-repair-saas-600.avif | 7 КБ | 2 |
| /images/case-bookstore-600.avif | 6 КБ | 2 |

### Render-blocking

По аудиту «Render-blocking requests» замечаний нет.

### Неиспользуемый JavaScript

| Ресурс / группа | Значение | Страниц |
| --- | ---: | ---: |
| /assets/index-jVrMzmHI.js | 74 КБ | 19 |
| /assets/index-CetIbaxB.js | 65 КБ | 19 |

### Main-thread work

| Ресурс / группа | Значение | Страниц |
| --- | ---: | ---: |
| Style & Layout | 536 мс | 38 |
| Other | 247 мс | 38 |
| Script Evaluation | 175 мс | 38 |
| Rendering | 94 мс | 38 |
| Parse HTML & CSS | 42 мс | 38 |
| Script Parsing & Compilation | 9 мс | 38 |

## Провалы Accessibility, Best Practices, SEO

Провалов в Accessibility, Best Practices и SEO нет.

## Артефакты

HTML-отчёты по каждой странице и запуску лежат в `.lighthouse/latest/`; сводка по страницам — `.lighthouse/latest/pages.json`.
