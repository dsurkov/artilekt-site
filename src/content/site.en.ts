import type { Service, CaseStudy } from './site'
import { alyonaStoryEn } from './case-alyona-story'
import { danceFestStoryEn } from './case-dance-fest-story'
import { tivaBeautyStoryEn } from './case-tiva-beauty-story.en'
import { youcareStoryEn } from './case-youcare-story.en'
import { kolesaClubStoryEn } from './case-kolesa-club-story.en'
import { teloTextileStoryEn } from './case-telo-textile-story.en'
import { berrikaStoryEn } from './case-berrika-story.en'
import { unecoStoryEn } from './case-uneco-story.en'
import { aglayaStoryEn } from './case-aglaya-story.en'
import { serviceNetworkStoryEn } from './case-service-network-story.en'
import { shtrihDesignStoryEn } from './case-shtrih-design-story.en'
import { tridStudioStoryEn } from './case-trid-studio-story.en'

export const site = {
  name: 'ARTILEKT',
  owner: 'Denis Surkov',
  domain: 'https://artilekt.pro',
  title: 'Artilekt — websites, web apps and automation end to end',
  description:
    'Independent full-stack engineer: websites, web apps, Telegram bots, integrations and AI automation. Transparent starting prices and written fixed-scope quotes, direct communication, ongoing support.',
  email: 'hello@artilekt.pro',
  telegram: { label: '@denjamins', url: 'https://t.me/denjamins' },
  phone: { label: '+351 939 235 667', tel: '+351939235667' },
  whatsapp: { label: '+351 939 235 667', url: 'https://wa.me/351939235667' },
  messenger: { label: 'Facebook Messenger', url: 'https://www.facebook.com/artilekt' },
  location: 'Porto · remote across Europe',
  hours: 'Mon–Fri, replies within a business day',
  profiles: [
    { label: 'GitHub', url: 'https://github.com/dsurkov' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/denjamins/' },
  ],
}

export const services: Service[] = [
  {
    slug: 'sites',
    name: 'Websites & stores',
    short: 'Landing pages, corporate websites and online stores that load fast and never lose an enquiry.',
    lead: 'A website as the entry point to your sales system: clear structure, a fast first screen, and enquiries routed to where they get handled. No page builder or template.',
    from: 'from €1,500',
    term: '2–8 weeks',
    features: [
      'Landing or corporate site',
      'Catalogue and online store',
      'Forms and cost calculator',
      'Online payment and client account',
      'Editable blocks',
    ],
    integrations: ['CRM', 'Telegram and WhatsApp', 'Payment gateway', 'GA4/GTM', 'Google Sheets', 'Email'],
    includes: [
      'Prototype and design built around the task, not a template',
      'Build on React or WordPress/Bricks — whichever fits the task',
      'Forms, messengers, CRM, payments and notifications',
      'Baseline SEO: meta, sitemap, structured data, speed',
      'GA4/GTM analytics with enquiry goals',
      'Launch on your server and training for your team',
    ],
    outcomes: [
      {
        title: 'No enquiry gets lost',
        text: 'Form, Telegram, CRM and email are connected: you see where each client came from and what happened next.',
      },
      {
        title: 'Speed as part of the deal',
        text: 'Core Web Vitals are checked before launch, not after complaints about a slow site.',
      },
      {
        title: 'A site you can grow',
        text: 'Editable blocks, documentation and handover of access — your team does not depend on a developer for small changes.',
      },
    ],
    cases: [
      'shtrih-design',
      'alyona-batumi',
      'service-network',
      'bookstore',
      'dance-school',
      'dance-fest',
      'tiva-beauty',
      'youcare',
      'kolesa-club',
      'telo-textile',
      'aglaya-hotel',
    ],
    metaTitle: 'Website and online store development — Artilekt',
    metaDescription:
      'Landing pages from €1,500, corporate websites and stores end to end: prototype, build, CRM, analytics, speed. Independent engineer, fixed scope, direct communication.',
  },
  {
    slug: 'apps',
    name: 'Web apps & CRM',
    short: 'Client portals, internal tools and CRM that replace spreadsheets and manual status updates.',
    lead: 'When off-the-shelf tools fall short: I design and build a system around your process — roles, statuses, data and integrations in one place.',
    from: 'from €8,000',
    term: 'from 8 weeks',
    features: [
      'Roles and permissions',
      'Orders and statuses',
      'Client and staff accounts',
      'API and webhooks',
      'Reports and exports',
    ],
    integrations: ['CRM', 'Inventory and accounting', 'Payments', 'Email and SMS', 'Telegram', '1C'],
    includes: [
      'Process mapping and system boundaries',
      'Architecture, data model, API',
      'Roles and access permissions',
      'An interface built for daily work',
      'Integrations with CRM, payments, inventory and email',
      'Tests, deployment, documentation, code handover',
    ],
    outcomes: [
      {
        title: 'One system instead of spreadsheets',
        text: 'Orders, clients and statuses live in one place, not in chat threads and three separate files.',
      },
      {
        title: 'Roles without chaos',
        text: 'Clients, staff and managers see only their own data and actions.',
      },
      {
        title: 'No duplicated data',
        text: 'Integrations remove manual copying between the website, CRM and accounting system.',
      },
    ],
    cases: ['repair-saas', 'dance-school'],
    metaTitle: 'Custom web apps, portals and CRM — Artilekt',
    metaDescription:
      'Web app and CRM development around your business process: roles, statuses, API, integrations. From €8,000, full cycle from analysis to support.',
  },
  {
    slug: 'automation',
    name: 'Bots, integrations & AI',
    short: 'Telegram bots, AI agents and automation of the routine between services.',
    lead: 'I remove the operations your staff do by hand: moving data, answering repetitive questions, updating prices, reminders and reports.',
    from: 'from €1,200',
    term: '1–6 weeks',
    features: [
      'Telegram bots',
      'AI agent with guardrails',
      'Booking and reminders',
      'Price list sync',
      'Scraping and reports',
    ],
    integrations: ['Telegram Bot API', 'CRM', 'Google Sheets', 'Payments', 'Inventory', 'Email'],
    includes: [
      'Telegram bots: booking, payment, notifications',
      'AI agents with guardrails and answer verification',
      'CRM, payment, inventory, email and spreadsheet integrations',
      'Scraping, exports, price list synchronisation',
      'Automated reports and reminders',
      'API cost control and an action log',
    ],
    outcomes: [
      {
        title: 'The routine disappears',
        text: 'Price lists, statuses and enquiries update themselves — with no “human integration” in between.',
      },
      {
        title: 'Answers 24/7',
        text: 'The bot handles common questions and passes complex ones to a person with context.',
      },
      {
        title: 'AI under control',
        text: 'The agent follows your rules, does not invent answers and gets no unnecessary access.',
      },
    ],
    cases: ['travel-guide', 'service-network', 'media-player'],
    metaTitle: 'Telegram bots, integrations and AI automation — Artilekt',
    metaDescription:
      'Telegram bot development from €1,200, AI agents and integrations: CRM, payments, inventory, spreadsheets. Routine automation with cost and access control.',
  },
  {
    slug: 'support',
    name: 'Support & growth',
    short: 'Fixed plans: monitoring, updates, backups, edits and a monthly report.',
    lead: 'A website or service does not end at launch. I take on stability, updates and small improvements — on a clear plan and with a report.',
    from: 'from €300/month',
    term: 'monthly',
    features: [
      'Availability monitoring',
      'Updates and backups',
      'Hours for fixes',
      'Restore checks',
      'Incident report',
    ],
    integrations: ['Hosting and server', 'CMS', 'CDN and DNS', 'Payments', 'Analytics', 'Backups'],
    includes: [
      'Uptime and error monitoring',
      'CMS, dependency and certificate updates',
      'Backups with restore verification',
      'Hours for edits and small improvements',
      'A report on work and incidents',
      'Priority response on the Working and Partner plans',
    ],
    outcomes: [
      {
        title: 'Stability',
        text: 'Incidents are caught before clients complain, and backups are verified rather than merely created.',
      },
      {
        title: 'Clear cost',
        text: 'A fixed plan and hours instead of an open-ended invoice after the fact.',
      },
      {
        title: 'Growth without a new contractor',
        text: 'Small tasks stay with the same hands that built the system.',
      },
    ],
    cases: ['service-network', 'bookstore'],
    metaTitle: 'Website support and maintenance — Artilekt',
    metaDescription:
      'Website and service support from €300/month: monitoring, updates, backups, edits, reporting. Fixed plans and priority response.',
  },
]

export const cases: CaseStudy[] = [
  {
    slug: 'alyona-batumi',
    title: 'Alyona Agafonova — a real-estate agent in Batumi',
    sector: 'Real estate · Batumi, Georgia',
    summary:
      'A personal landing page that sells trust in a person, not square metres: the city, a transparent purchase process and one click to a messenger.',
    task: 'A buyer in another country makes a $50k–$300k apartment decision on a phone screen. The site had to answer questions about the person, the process and the price before the first call.',
    solution: [
      'Built one sequence: who you are → why you can be trusted → how the purchase works → what it costs → how to start.',
      'Showed the person and the city instead of a “team of professionals”: biography, personal photos, market figures and real reviews.',
      'Made one primary step — a messenger conversation with a ready message, no form and no spam.',
    ],
    stack: ['Astro 5', 'TypeScript', 'Static HTML', 'Schema.org', 'hreflang'],
    pages: '10 pages',
    features: [
      'One step to a messenger',
      'Reviews and biography',
      'Market figures',
      'Live listings showcase',
      'Two languages: RU and EN',
    ],
    integrations: ['Telegram', 'Schema.org'],
    effect: [
      'The visitor gets answers to the three main questions before calling.',
      'The agent gets a messenger conversation with context, not a form lead.',
      'The site opens on a phone without client-side JS and needs no maintenance.',
    ],
    image: '/images/case-alyona-batumi-en.webp',
    imageBase: '/images/case-alyona-batumi-en',
    ogImage: '/images/og/case-alyona-batumi-en-og.jpg',
    metaTitle: 'Case study: a Batumi real-estate agent’s personal site — trust and one step to a messenger',
    metaDescription:
      'How Alyona Agafonova’s personal landing page turns a cold visit into a conversation: structure, brand, 11 real reviews, static Astro and zero client-side JS.',
    story: alyonaStoryEn,
  },
  {
    slug: 'dance-fest',
    title: 'Yerevan Open 26 — an international dance festival',
    sector: 'Sport and culture · Yerevan, Armenia',
    summary:
      'A festival website with participant registration, schedule, categories, judges and venue — in three languages, with entries routed to Telegram.',
    task: 'The festival needed a public website where a participant from any country could find their category, the schedule and the rules and register online — without chasing organisers in messengers or collecting entries by hand.',
    solution: [
      'Built a static Astro site: festival pages, schedule, categories, judges, venue, FAQ and documents.',
      'Made the registration form deliver entries to Google Sheets and notify the organisers in Telegram.',
      'Published three language versions — English, Armenian and Russian — with shared metadata, sitemap and documents.',
    ],
    stack: ['Astro 7', 'TypeScript', 'Tailwind 4', 'Google Apps Script', 'OpenLiteSpeed'],
    pages: '30 pages',
    features: [
      'Online registration',
      'Application status check',
      'Schedule and categories',
      'Judges and venue',
      'Three languages: EN, HY, RU',
    ],
    integrations: ['Google Sheets', 'Telegram', 'Google Apps Script'],
    effect: [
      'Participants register themselves and immediately see the schedule and rules.',
      'Organisers receive entries in a spreadsheet and in Telegram, with the participant’s context.',
      'The site opens on a phone as a static page: no CMS, database or admin panel to maintain.',
    ],
    image: '/images/case-dance-fest-en.webp',
    imageBase: '/images/case-dance-fest-en',
    ogImage: '/images/og/case-dance-fest-en-og.jpg',
    url: 'https://dance-fest.am/en/',
    metaTitle: 'Case study: the Yerevan Open 26 international dance festival website',
    metaDescription:
      'Yerevan Open 26 on Astro: participant registration into Google Sheets and Telegram, schedule, categories, judges, documents and three languages — EN, HY, RU.',
    story: danceFestStoryEn,
  },
  {
    slug: 'tiva-beauty',
    title: 'TIVA BEAUTY — a beauty and body studio in Calgary',
    sector: 'Beauty and wellness · Calgary, Canada',
    summary:
      'A studio site with 27 treatments, prices, Bookly booking, a 137-article journal and a client account — on WordPress/Bricks, maintained by the team itself.',
    task: 'A client needs to choose a treatment, see the price and book from a phone; the studio needs to run 27 services, 137 articles, a schedule and an account without a developer.',
    solution: [
      'Built a page system: 27 treatments with duration, price and packages, a journal, careers and service pages.',
      'Connected Bookly booking, 5/10/15-session packages, RMT insurance and the WooCommerce account into one path.',
      'Moved speed and SEO into engineering: Bookly/Woo unloaded from static pages, AVIF/WebP, self-hosted fonts, critical CSS, schema and a 179-page sitemap.',
    ],
    stack: ['WordPress', 'Bricks', 'WooCommerce', 'Bookly', 'LiteSpeed', 'Brevo'],
    pages: '179 pages',
    features: [
      '27 treatments with prices',
      'Booking and session packages',
      'Client account',
      '137-article journal',
      'TIVA Beauty Club subscription',
    ],
    integrations: ['Bookly', 'WooCommerce', 'Brevo', 'GA4/GTM'],
    effect: [
      'The client sees price, duration and availability before calling.',
      'Booking, packages and visit history live in one account.',
      'The editorial and studio team update services, articles and careers without a developer.',
      'Static pages no longer load 82 booking and shop files.',
    ],
    image: '/images/case-tiva-beauty.webp',
    url: 'https://tivabeauty.ca/',
    metaTitle: 'Case study: the TIVA BEAUTY studio site in Calgary — 179 pages, booking and account',
    metaDescription:
      'How the TIVA BEAUTY site brought together 27 priced treatments, Bookly booking, a client account, a 137-article journal and 100/100 Lighthouse accessibility and SEO.',
    story: tivaBeautyStoryEn,
  },
  {
    slug: 'berrika',
    title: 'Berrika — farm berries in chocolate',
    sector: 'Confectionery · Voronezh, Russia',
    summary:
      'A one-page brand landing: six flavours in 130 g tubs, three promises, a poll, eight reviews and the shelves of four retail chains. The purchase happens in store, with no cart.',
    task: 'A shopper needs to understand within seconds that this is berries in chocolate, how the flavours differ and where to buy; the brand needs to explain the product without an online shop it does not have.',
    solution: [
      'Built the landing around the product: a hero with four tubs, six flavours with an occasion and three brand promises — “own, honest, affordable”.',
      'Showed origin and proof: berries from farms in central Russia, a poll at 12/13/58/17%, eight reviews and the shelves of Pyaterochka, Magnolia, SPAR and Gerkules. Moloko.',
      'Assembled a React landing on Vite as a separate Bricks theme template: no wp_head or wp_footer, AVIF tub preloads, responsive layout and motion that switches off under prefers-reduced-motion.',
    ],
    stack: ['WordPress', 'Bricks', 'React', 'Vite', 'Tailwind CSS', 'nginx'],
    pages: '1 landing',
    features: [
      'Six flavours',
      'Three brand promises',
      'Flavour poll',
      'Eight reviews',
      'Shelves of four chains',
      'Purchase in stores',
    ],
    integrations: ['Bricks', 'Vite'],
    effect: [
      'A shopper sees that these are berries in chocolate, not sweets, and how one flavour differs from another.',
      'Each of the six flavours has an occasion and its own card, not just a name in a list.',
      'Reviews and four retail chains answer “where to buy” without an order form.',
      'The landing opens like a static page and does not drag Bricks or plugin CSS and JS along.',
    ],
    image: '/images/case-berrika.webp',
    url: 'https://berrika.ru/',
    metaTitle: 'Case study: the Berrika landing — six berry-in-chocolate flavours and four retail chains',
    metaDescription:
      'How Berrika built a one-page landing: six flavours in 130 g tubs, three promises, a poll, eight reviews, four retail chains and React/Vite inside a Bricks theme.',
    story: berrikaStoryEn,
  },
  {
    slug: 'telo-textile',
    title: 'TELO — a premium textile store',
    sector: 'Home textiles · Russia and Kazakhstan',
    summary:
      '29 products in one catalogue: towels, robes, throws, accessories, sets and gift boxes. Colour and size are product variations, with 9 collections and 3 artists, two currencies and delivery across Russia and worldwide.',
    task: 'The brand needed to sell a towel as an authored object: show the photography, collection and artist, let the buyer choose colour and size, and complete the order and delivery without losing the premium tone.',
    solution: [
      'Built a catalogue of 29 products across six sections, 9 collections, 3 artists and 2 collaborations; colour and size became variations of one product instead of separate cards.',
      'Built the storefront around the photography: a full-screen homepage, gallery with video, expandable specifications, reviews and the “Experience” events journal.',
      'Set up the shop: cart, Yandex, courier and pickup delivery, card and Robokassa payments, Russian and Kazakh, roubles and tenge.',
    ],
    stack: ['WordPress', 'Bricks', 'WooCommerce', 'Polylang Pro', 'LiteSpeed Cache', 'TELO child theme'],
    pages: '168 URLs',
    features: [
      'Colour and size variations',
      'Collections and collaborations',
      '“Experience” journal',
      'Cart and checkout',
      'Delivery and pickup',
      'Gift boxes',
    ],
    integrations: ['CDEK', 'T-Bank and Robokassa', 'Telegram', 'Yandex Metrica'],
    effect: [
      'The buyer sees five colours and three sizes on one product page: photo, price and stock change with the variation.',
      'Collections, artists and collaborations became entrances into the catalogue instead of text on an About page.',
      'The order can be placed and paid without a phone call: delivery, pickup, card and Robokassa work in one flow.',
      'The store runs in Russian and Kazakh, in roubles and tenge, and the team manages content without a developer.',
    ],
    image: '/images/case-telo-textile.webp',
    url: 'https://telotextile.com/',
    metaTitle: 'Case study: the TELO store — 168 URLs, 29 products and two currencies',
    metaDescription:
      'How TELO built a premium textile store on WordPress and WooCommerce: 29 products, 9 collections, colour and size variations, delivery, payments and two currencies.',
    story: teloTextileStoryEn,
  },
  {
    slug: 'trid-studio',
    title: 'TRID STUDIO — premium turnkey renovation in Moscow and the region',
    sector: 'Interior design and renovation · Moscow and the Moscow region',
    summary:
      'A turnkey renovation studio site: 150+ apartments and 20+ houses, two offers — a ready-made project with a fixed budget and an exclusive solution — 10 projects with area and duration, and a team of six. RU and EN on WordPress and Bricks.',
    task: 'A client chooses a renovation studio by its work, price, dates and the people responsible for the site. The website has to show all of that before the call and bring two different products to one consultation.',
    solution: [
      'Built the home page as the client’s conversation: experience → work → price and term → team → contact.',
      'Separated the two offers: a ready-made “slippers” project for 45–110 m² with a fixed budget and a 4–12 month term, and an exclusive solution with 3D, furnishing and supervision.',
      'Made the portfolio and the team Bricks records: a project has an area, duration, author and gallery; a specialist has a role, experience and a page.',
    ],
    stack: ['WordPress', 'Bricks', 'PHP', 'LiteSpeed Cache', 'Stolzl'],
    pages: '51 pages',
    features: [
      'Two offers',
      '150+ apartments and 20+ houses',
      '10 projects with area and duration',
      'A team of six',
      'Russian and English versions',
      'Five contact channels',
    ],
    integrations: ['WhatsApp', 'Telegram', 'MAX', 'Yandex Maps'],
    effect: [
      'A client sees the studio’s scale and evidence on the first screen instead of reading a press release.',
      'The two products answer different questions: the ready-made one with price and term, the exclusive one with the scope of work.',
      'The portfolio shows the area, duration and author of every project.',
      'The studio adds a project or a specialist in the admin without touching the layout.',
      'A client picks a familiar channel: phone, WhatsApp, Telegram, MAX or email.',
    ],
    image: '/images/case-trid-studio.webp',
    url: 'https://trid.studio/en/',
    metaTitle: 'Case study: the TRID STUDIO site — turnkey renovation, two offers and 10 projects',
    metaDescription:
      'How TRID STUDIO got a renovation studio site: 51 pages in two languages, two offers, 10 projects with area and duration, a team of six, and WordPress with Bricks.',
    story: tridStudioStoryEn,
  },
  {
    slug: 'youcare',
    title: 'YouCare — a professional care catalogue for yachts and surfaces',
    sector: 'Professional care products · United Kingdom and France',
    summary:
      'The R.M.P. MARINE store in three languages: 21 products per version, storefronts by application area and surface, volumes as variations, and an order flow by invoice instead of online payment.',
    task: 'A buyer needs to find a product for a specific surface and send an order without a message thread; the company needs to run 63 product records, three languages and storefronts without a developer.',
    solution: [
      'Built the catalogue: 21 products per language, 6 categories, 6 application areas, 13 surfaces and 11 volumes as separate storefronts.',
      'Created a product page with a price excluding VAT, volume variations, specifications and purchase; orders are handled by a manager and an invoice.',
      'Launched three language versions on Polylang Pro with separate product records, URLs and hreflang.',
    ],
    stack: ['WordPress', 'Bricks', 'WooCommerce', 'Polylang Pro', 'ACF Pro', 'nginx'],
    pages: '227 URLs',
    features: [
      '21 products per language',
      'Surface storefronts',
      'Volumes as variations',
      'Three languages',
      'Order by invoice',
      'Polishing and warranty',
    ],
    integrations: ['WooCommerce', 'Polylang', 'ACF Pro'],
    effect: [
      'The buyer finds a product by surface or application area, not by SKU.',
      'Price, volume and stock are visible before the order; the cart collects a request and a manager sends an invoice.',
      'Three languages live on separate URLs: RU at the root, EN and FR on /en/ and /fr/.',
      'The team runs products, translations and storefronts in Bricks and WooCommerce without a developer.',
    ],
    image: '/images/case-youcare-en.webp',
    imageBase: '/images/case-youcare-en',
    ogImage: '/images/og/case-youcare-en-og.jpg',
    url: 'https://youcare.global/',
    metaTitle: 'Case study: the YouCare store in three languages — 227 URLs and 63 products',
    metaDescription:
      'How R.M.P. MARINE built a professional care catalogue on WordPress/Bricks: 21 products per language, surface storefronts, volume variations, invoice orders and hreflang.',
    story: youcareStoryEn,
  },
  {
    slug: 'kolesa-club',
    title: 'Kolesa Club — a tyre and wheel store',
    sector: 'Tyres and wheels · Moscow, delivery across Russia',
    summary:
      'A catalogue of 2,192 public addresses: 741 tyre sizes and 1,051 wheels, selection by car and by parameters, warehouse stock, delivery across Moscow and Russia, tyre fitting and marketplace exports.',
    task: 'A buyer needs to find tyres or wheels for their car and see the price and stock; the store needs to keep supplier price lists, marketplace exports and orders in one catalogue without manual reconciliation.',
    solution: [
      'Built a catalogue of 66 tyre brands and 110 wheel brands: 741 tyre sizes and 1,051 wheels, brand and model sections, selection by car and by parameters.',
      'Set up the product page with price, stock, specifications and one-click purchase, plus the cart, comparison, saved items and account.',
      'Automated supplier and marketplace exchange: XLSX/XML imports into Bitrix, exports to Avito, VK, Facebook and Yandex Business, a Telegram bot and a dashboard for run control.',
    ],
    stack: ['1C-Bitrix', 'Aspro Tires 2', 'PHP 8.2', 'MySQL 8', 'nginx', 'VPS 4 vCPU · 8 GB'],
    pages: '2,192 URLs',
    features: [
      'Selection by car',
      'Selection by parameters',
      'Warehouse stock',
      'Comparison and saved items',
      'Tyre fitting',
      'Delivery and pickup',
    ],
    integrations: ['Avito', 'VK and Facebook', 'Yandex Business', 'ASSIST'],
    effect: [
      'The buyer finds a size by car or by parameters and sees price and stock before calling.',
      'The catalogue updates from supplier price lists on a schedule, not by hand.',
      'Products go to Avito, VK, Facebook and Yandex Business from one database.',
      'Tyre fitting and the pickup point in Moscow are part of the product and order journey.',
    ],
    image: '/images/case-kolesa-club.webp',
    url: 'https://kolesaclub.ru/',
    metaTitle: 'Case study: the Kolesa Club tyre and wheel store — 2,192 URLs and selection by car',
    metaDescription:
      'How Kolesa Club built a Bitrix catalogue: 741 tyre sizes, 1,051 wheels, selection by car, warehouse stock, delivery, tyre fitting and marketplace exports.',
    story: kolesaClubStoryEn,
  },
  {
    slug: 'uneco',
    title: 'OEK — the energy company’s corporate website',
    sector: 'Electric grids · Moscow',
    summary:
      'A site with 4,962 addresses in its sitemap: 2,096 news items, 111 disclosure pages, 74 vacancy pages and 2,562 procurement pages behind sign-in. Night-time Moscow video, large Suisse Intl type and a strict black-and-white grid with an orange accent.',
    task: 'A resident needs a phone number, an application form or a document; a contractor needs procurement; a journalist needs news. The site has to lead each of them from the first screen without turning into a press release.',
    solution: [
      'Built the first screen around the visit, not the company: Moscow video, a 92 px headline and three expandable entries — advice, services, partners.',
      'Laid out the Bitrix template ds-uneco: a 1,248 px container, a 12-column grid, a Suisse Intl scale from 20 to 92 px, a service megamenu, news cards, document lists and a mobile menu.',
      'Kept content in Bitrix information blocks — 2,096 news items, 111 disclosure pages, 74 vacancy pages and procurement — and connected the portal and personal cabinet as external services.',
    ],
    stack: ['1C-Bitrix', 'ds-uneco template', 'Suisse Intl', 'HTML/CSS/JS', 'WebP'],
    pages: '2,400 pages',
    features: [
      'Video first screen',
      'Expandable service menus',
      'News feed',
      'Disclosure sections',
      'Vacancies',
      'Energy Island route',
    ],
    integrations: ['OEK Portal', 'Personal cabinet', 'Testograf surveys'],
    effect: [
      'A resident reaches a phone number or a service form from the first screen.',
      'News, documents and vacancies look like one system, not four separate sites.',
      'The 4,962-address sitemap stays manageable because listings are rendered from information blocks.',
      'The Energy Island project has its own page and an EN switch inside the corporate template.',
    ],
    image: '/images/case-uneco.webp',
    url: 'https://uneco.ru/',
    metaTitle: 'Case study: the OEK site — 4,962 addresses, video and a Bitrix template',
    metaDescription:
      'How AO OEK got a corporate site: 2,400 open pages, 2,096 news items, 111 disclosure pages, a video first screen and Suisse Intl typography.',
    story: unecoStoryEn,
  },
  {
    slug: 'aglaya-hotel',
    title: 'Aglaya — a designer hotel site in St Petersburg',
    sector: '3★ hotel · St Petersburg',
    summary:
      '34 public URLs in RU and EN, 50 rooms across 8 categories, 15 hero slides, TravelLine booking and the Brasserie Pascal restaurant. The public site is static; WordPress and Bricks stay in an admin on a separate subdomain.',
    task: 'The guest needs a room, a price and a booking without extra steps; the hotel needs to edit copy and photos in a familiar admin rather than in code; the site must open like a plain page and stop exposing WordPress.',
    solution: [
      'Moved 17 RU/EN page pairs from Bricks into a static build: React components are prerendered to HTML, and the browser only receives behaviour — slider, menu and lightbox.',
      'Kept the admin: WordPress and Bricks moved to cms.aglaya-hotel.ru, and saving a page triggers a GitHub Actions build and release.',
      'Closed the legacy WordPress paths: /wp-admin and /wp-login.php redirect to the CMS, /wp-json and /wp-includes return 410, and unknown paths get a custom 404.',
    ],
    stack: ['React', 'Vite', 'Bricks', 'WordPress', 'GitHub Actions', 'OpenLiteSpeed'],
    pages: '34 pages',
    features: [
      'TravelLine booking',
      '15 hero slides',
      '50 rooms, 8 categories',
      'Gallery and 3D tour',
      'Restaurant and breakfast',
      'English version',
    ],
    integrations: ['TravelLine', 'Jivo', 'Yandex Metrica'],
    effect: [
      'The guest sees the room, price and booking on static pages; the booking form stays in TravelLine.',
      'A change in Bricks triggers a build and ships a new release without manual work.',
      'The public domain no longer serves WordPress: only static pages and the CMS subdomain remain.',
      '34 URLs in Russian and English come from one structure and land in the sitemap with hreflang.',
    ],
    image: '/images/case-aglaya-hotel-en.webp',
    imageBase: '/images/case-aglaya-hotel-en',
    ogImage: '/images/og/case-aglaya-hotel-en-og.jpg',
    url: 'https://aglaya-hotel.ru/',
    metaTitle: 'Case study: the Aglaya hotel site — 34 pages, booking and a static build',
    metaDescription:
      'How the Aglaya hotel in St Petersburg got a static site with 34 RU/EN URLs: 50 rooms, 8 categories, TravelLine booking, a CMS on a subdomain and Bricks editing.',
    story: aglayaStoryEn,
  },
  {
    slug: 'shtrih-design',
    title: 'Anastasia Shtrih — an interior design studio in Batumi',
    sector: 'Interior design · Batumi, Georgia · EN, KA, RU',
    summary:
      'An interior design studio site in three languages: six projects with 3D and built photographs, five plans from $15/m², a calculator, request forms with a server-side log and legal pages under Georgian law. 45 public pages on static Astro.',
    task: 'A client outside Georgia has to judge the studio’s work, the rate per square metre and the person behind it before writing. The studio needed the portfolio, rates and a request channel in English, Georgian and Russian — without a CMS or CRM.',
    solution: [
      'Built one path: author → six projects with 3D and built photographs → services → five plans → a request.',
      'Put the rate per square metre and what each plan includes next to a calculator and a short request form.',
      'Shipped one Astro codebase as three language builds, with a PHP endpoint that logs every request before emailing it.',
    ],
    stack: ['Astro 7', 'TypeScript', 'Tailwind 4', 'PHP 8.3', 'HLS.js', 'sharp'],
    pages: '45 pages',
    features: [
      'Three languages: EN, KA, RU',
      'Six projects with 3D and photos',
      'Five plans in USD',
      'Cost calculator',
      'Request form with a log',
      'Team of four',
    ],
    integrations: ['PHP endpoint', 'mail()', 'JSONL log', 'Pinterest and Behance'],
    effect: [
      'The client sees six projects with their area and compares 3D with the built room.',
      'The rate and what each plan includes are clear before writing; the calculator works in the browser.',
      'Requests reach one endpoint and are logged even if email delivery fails.',
      'The studio updates the portfolio and copy in one place, without an admin panel.',
    ],
    image: '/images/case-shtrih-design.webp',
    url: 'https://shtrih-design.com/en/',
    metaTitle: 'Case study: Anastasia Shtrih interior design studio — 45 pages in three languages',
    metaDescription:
      'How an interior design studio site combined six projects with 3D and built photos, five dollar plans, a calculator, request forms with a server-side log and Georgian legal pages.',
    story: shtrihDesignStoryEn,
  },
  {
    slug: 'service-network',
    title: 'I CAN FIX: a service centre network',
    sector: 'Device repair · St Petersburg and Moscow',
    summary: 'A website and a Google Sheets price list: price and time for 76 models, requests delivered to Telegram, a 100-day warranty.',
    task: 'Prices changed several times a day. Staff edited the website price list by hand, enquiries arrived through different channels, and some were lost when passed to a manager.',
    solution: [
      'Connected the price list to Google Sheets: the team edits the spreadsheet, the site shows prices and times.',
      'Built tables for 76 models and request forms that go to Telegram with context.',
      'Split prices across two cities and added reviews, videos and ratings from three map services.',
    ],
    stack: ['WordPress', 'Elementor', 'PHP', 'Google Sheets API', 'Telegram Bot API'],
    pages: '29 pages',
    features: [
      'Price list from Google Sheets',
      '76 models with price and time',
      'Requests in Telegram',
      'Prices for two cities',
      'Reviews and ratings',
    ],
    integrations: ['Google Sheets API', 'Telegram', 'Yandex Maps'],
    effect: [
      'The price list is edited in a spreadsheet, without a developer.',
      'A request arrives in Telegram with the form name and the device.',
      'The customer sees price, time and warranty before calling.',
    ],
    image: '/images/case-service-network.webp',
    url: 'https://icanfix.ru',
    metaTitle: 'Case study: I CAN FIX — service centre network website and Google Sheets price list',
    metaDescription:
      'How a service centre network website gained a Google Sheets price list for 76 models, Telegram requests, prices for two cities and a 100-day warranty.',
    story: serviceNetworkStoryEn,
  },
  {
    slug: 'dance-school',
    title: 'An online dance school',
    sector: 'Education · online',
    summary: 'A website with an LMS and schedule, with content managed by the school team.',
    task: 'The school needed a website combining schedule, payment and learning, with content updated by the team rather than a developer.',
    solution: [
      'Built the website with a personal account and LMS integration.',
      'Moved the schedule and prices into spreadsheets the team maintains itself.',
      'Set up the build and deployment so updates are not a manual operation.',
    ],
    stack: ['WordPress', 'LMS', 'Google Sheets', 'Gulp', 'PHP'],
    pages: 'not fixed',
    features: [
      'Schedule and prices',
      'Personal account',
      'Course payment',
      'LMS access',
      'Automated build and deploy',
    ],
    integrations: ['LMS', 'Google Sheets', 'Payment gateway'],
    effect: [
      'Schedule and prices update without code.',
      'Students pay for classes and access their learning through the account.',
      'Development does not block the school’s daily work.',
    ],
    image: '/images/case-dance-school.webp',
    metaTitle: 'Case study: an online school with LMS and content management',
    metaDescription:
      'An online dance school website: personal account, LMS, schedule and prices managed by the team, automated build.',
  },
  {
    slug: 'travel-guide',
    title: 'A travel guide publisher',
    sector: 'Media and travel · digital sales',
    summary: 'Personal watermarks in PDFs: every copy sold differs from the next.',
    task: 'The company sold PDF travel guides. Files reached buyers unprotected and were copied and shared quickly.',
    solution: [
      'Wrote a service that inserts a personal watermark into the PDF at the moment of sale.',
      'Ran the processing on ordinary shared hosting, with no dedicated server.',
      'Linked file delivery to the purchase so the client receives the finished document immediately.',
    ],
    stack: ['Python', 'PDF', 'Shared hosting', 'PHP'],
    pages: 'not fixed',
    features: [
      'Personal watermark',
      'PDF delivery after payment',
      'Buyer traceability',
      'Runs on shared hosting',
    ],
    integrations: ['Payment gateway', 'Hosting'],
    effect: [
      'Every copy is personalised and traceable to its buyer.',
      'No dedicated server or heavy infrastructure was needed.',
      'Delivery runs automatically after payment.',
    ],
    image: '/images/case-travel-guide.webp',
    metaTitle: 'Case study: protecting PDFs with personal watermarks',
    metaDescription:
      'A PDF personalisation service for a travel guide publisher: watermarks at the point of sale, shared hosting, automatic delivery.',
  },
  {
    slug: 'media-player',
    title: 'A city video guide',
    sector: 'Media · video',
    summary: 'A player with multiple angles, mirror view and speed control, with streams prepared automatically.',
    task: 'The content needed an unconventional player: several angles, mirroring, speed control and adaptive streams for different devices.',
    solution: [
      'Developed a JavaScript video player with angle switching and mirroring.',
      'Set up adaptive stream processing and preparation in Bash.',
      'Connected the player to the content so new videos need no manual assembly.',
    ],
    stack: ['JavaScript', 'Video', 'Bash', 'HTTP streaming'],
    pages: 'not fixed',
    features: [
      'Multiple angles',
      'Mirror view and speed',
      'Adaptive streams',
      'Automatic video preparation',
    ],
    integrations: ['HTTP streaming', 'Video hosting'],
    effect: [
      'Viewers control angle and speed without losing quality.',
      'Streams are prepared automatically from the source files.',
      'The player is part of the editorial process, not a one-off manual build.',
    ],
    image: '/images/case-media-player.webp',
    metaTitle: 'Case study: a multi-angle video player for a media project',
    metaDescription:
      'A custom JavaScript video player with angles, mirroring and speed control; automatic preparation of adaptive streams in Bash.',
  },
  {
    slug: 'repair-saas',
    title: 'An on-site repair SaaS platform',
    sector: 'Services · franchise',
    summary: 'Three roles, order statuses and a partner model in one platform.',
    task: 'Clients ordered repairs, technicians took jobs, managers tracked statuses — all of it had to become one process and scale to new cities.',
    solution: [
      'Designed the platform with client, technician and manager roles.',
      'Added order statuses, personal accounts and a loyalty programme.',
      'Built in a partner model for launching in a new city.',
    ],
    stack: ['PHP', 'JavaScript', 'MySQL', 'CRM integrations'],
    pages: '128 pages',
    features: [
      'Client, technician and manager roles',
      'Order statuses',
      'Personal accounts',
      'Loyalty programme',
      'Partner model',
    ],
    integrations: ['CRM', 'Payment gateway'],
    effect: [
      'All three roles work in one process without manual coordination.',
      'Orders and statuses are visible to everyone involved.',
      'The model launched in a second city through a partner.',
    ],
    image: '/images/case-repair-saas.webp',
    metaTitle: 'Case study: an on-site repair SaaS platform',
    metaDescription:
      'A platform with client, technician and manager roles, order statuses, loyalty and a partner model for an on-site repair network.',
  },
  {
    slug: 'bookstore',
    title: 'A publisher’s online store',
    sector: 'Publishing · e-commerce',
    summary: 'Catalogue and stock in one loop, with no manual reconciliation between warehouse and website.',
    task: 'The publisher needed a store where catalogue and warehouse stock stayed in sync, and new titles did not have to be entered twice.',
    solution: [
      'Built the online store with catalogue and payments.',
      'Connected products and stock to the accounting system.',
      'Set up new-title export without manual reconciliation.',
    ],
    stack: ['PHP', 'WooCommerce', 'MySQL', 'Inventory API'],
    pages: 'not fixed',
    features: [
      'Catalogue and payments',
      'Stock synchronisation',
      'New-title export',
      'Orders in the usual workflow',
    ],
    integrations: ['Accounting system', 'Inventory API', 'Payment gateway'],
    effect: [
      'Stock on the website matches the warehouse.',
      'The catalogue updates without manual transfer.',
      'Orders are processed in the publisher’s usual workflow.',
    ],
    image: '/images/case-bookstore.webp',
    metaTitle: 'Case study: a publisher’s online store with stock synchronisation',
    metaDescription:
      'Publishing e-commerce: catalogue, payments and stock synchronisation with the accounting system, without manual reconciliation.',
  },
]

export const processSteps = [
  {
    title: 'Discovery call, 30 minutes',
    text: 'We look at the enquiry path and manual operations. You leave with what to do first, a price range and a timeline. Free.',
  },
  {
    title: 'Written scope',
    text: 'Scope of work, stages, price and boundaries: what is included and what is not. Revisions stay within a stage.',
  },
  {
    title: 'Prototype',
    text: 'Structure and first screen. You approve them before any code is written.',
  },
  {
    title: 'Development in sprints',
    text: 'A demo at the end of each stage, payment by stage. You can stop at any step.',
  },
  {
    title: 'Launch and handover',
    text: 'Domain, server, code, access and documentation stay with you.',
  },
  {
    title: 'Support',
    text: 'Monitoring, backups, updates and edits on a plan with a monthly report.',
  },
]

export const developmentPricing = [
  { service: 'Landing page for launch', from: '€1,500', term: '2–3 weeks' },
  { service: 'Corporate website', from: '€3,000', term: '4–6 weeks' },
  { service: 'Online store', from: '€5,000', term: '6–8 weeks' },
  { service: 'Web app, portal, CRM', from: '€8,000', term: 'from 8 weeks' },
  { service: 'Telegram bot', from: '€1,200', term: '1–3 weeks' },
  { service: 'AI agent or automation', from: '€2,500', term: '3–6 weeks' },
  { service: 'CRM, payment, inventory integration', from: '€900', term: '1–2 weeks' },
  { service: 'Website or system audit', from: '€300', term: '3–5 days' },
]

export const supportPlans = [
  {
    name: 'Essential',
    price: '€300/month',
    text: 'Monitoring, updates, backups and up to 2 hours of edits per month.',
  },
  {
    name: 'Working',
    price: '€700/month',
    text: 'Everything in Essential, up to 6 hours of edits, a report and response within a business day.',
  },
  {
    name: 'Partner',
    price: '€1,400/month',
    text: 'Everything in Working, priority, 4-hour response and a monthly development plan.',
  },
]

export const conditions = [
  'A precise estimate follows the discovery stage; the range on this site is honest and does not replace the estimate.',
  'Written contract, invoice for each payment and a signed acceptance for each stage.',
  'Payment by stage: each stage is closed with a signed acceptance.',
  'Code, domain, server and access are handed over to you.',
  'Revisions within the agreed stage are included in the price.',
  'Not included: photography, full copywriting, advertising and third-party licences.',
  'If the project does not fit your timeline or budget, I say so up front.',
]

export const faq = [
  {
    q: 'How much does a website cost?',
    a: 'A landing page starts at €1,500, a corporate website at €3,000, an online store at €5,000. The exact price depends on structure, integrations and content; the range and timeline are fixed before we start.',
  },
  {
    q: 'Can we start small?',
    a: 'Yes. The first step is often a discovery session and a single automation: price list synchronisation, a booking bot or enquiry handover to the CRM. The system can grow from there.',
  },
  {
    q: 'Who owns the code and access?',
    a: 'You do. After launch I hand over the code, access, domain, server and documentation. You are not technically tied to me.',
  },
  {
    q: 'How does payment work?',
    a: 'By stage: a deposit at the start of a stage and settlement on its result. The terms are written into the scope before work begins.',
  },
  {
    q: 'What does support include?',
    a: 'Monitoring, updates, backups with restore verification, edits within the plan’s hours and a report. Plans are €300, €700 and €1,400 per month.',
  },
  {
    q: 'How are contracts and invoices handled?',
    a: 'A written contract before the start, an invoice for each payment and a signed acceptance for each stage. Documents are issued under Portuguese rules and sent by email.',
  },
]

export const principles = [
  {
    title: 'I think in processes, not pages',
    text: 'First I look at where enquiries and time are lost, then decide what to build.',
  },
  {
    title: 'One person accountable',
    text: 'You talk to the engineer who designs, writes the code and is responsible for launch.',
  },
  {
    title: 'Code and access stay with you',
    text: 'No lock-in to a contractor: I hand over everything, documentation included.',
  },
  {
    title: 'No borrowed promises',
    text: 'I publish only work that actually happened. Client names appear with permission; NDA details stay undisclosed.',
  },
  {
    title: 'Support is part of the system',
    text: 'Launch is not the finish line. Stability and growth are covered by the plan, not left as surprises.',
  },
]

export const stackGroups = [
  {
    title: 'Frontend',
    items: ['TypeScript', 'React', 'Next.js', 'Astro', 'Vite', 'accessibility', 'Core Web Vitals'],
  },
  {
    title: 'Backend and data',
    items: ['Node.js', 'PHP', 'PostgreSQL', 'MySQL', 'REST API', 'Redis'],
  },
  {
    title: 'CMS and e-commerce',
    items: ['WordPress', 'Bricks', 'WooCommerce', 'Gutenberg', 'payments', 'inventory integrations'],
  },
  {
    title: 'Infrastructure',
    items: ['Linux', 'Nginx', 'OpenLiteSpeed', 'Docker', 'Git', 'SSH', 'backups', 'TLS'],
  },
  {
    title: 'Automation and AI',
    items: ['Python', 'LLM API', 'AI agents', 'Telegram Bot API', 'n8n', 'scraping'],
  },
  {
    title: 'Analytics and SEO',
    items: ['GA4', 'GTM', 'Consent Mode', 'technical SEO', 'structured data', 'sitemap'],
  },
]

export function getService(slug: string): Service | undefined {
  return services.find((item) => item.slug === slug)
}

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((item) => item.slug === slug)
}
