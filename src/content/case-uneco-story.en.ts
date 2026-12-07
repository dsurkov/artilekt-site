import type { CaseStory } from './site'

export const unecoStoryEn: CaseStory = {
  kicker: 'Case study · corporate site, design and layout, Moscow',
  lead: [
    'A Moscow resident arrives at an energy company’s site at a specific moment: the power is out, they need the dispatch phone number, they have to apply for a connection or find a document. A corporate site with 4,962 addresses in its sitemap cannot open with a press release.',
    'For AO OEK we built a Bitrix template: a cinematic first screen with night-time Moscow video, large Suisse Intl typography, a black-and-white grid with a single orange accent, expandable service menus, news, disclosure, procurement and a personal cabinet. The design and layout are mine; content and services stayed in Bitrix.',
  ],
  facts: [
    { label: 'Client', value: 'AO United Energy Company · Moscow' },
    { label: 'Geography', value: 'Moscow, Troitsk and the new districts' },
    { label: 'Task', value: 'lead a resident, a contractor and a journalist to a service, a news item or a document' },
    { label: 'Role', value: 'design, layout, Bitrix template, responsive build' },
    { label: 'Format', value: '4,962 addresses in the sitemap; 2,400 open without signing in' },
    { label: 'Stack', value: '1C-Bitrix · ds-uneco template · Suisse Intl · HTML/CSS/JS' },
  ],
  metrics: [
    { value: '4,962', label: 'addresses in the sitemap', note: '2,096 news items, 2,562 procurement pages, 111 disclosure, 74 vacancy pages' },
    { value: '2,400', label: 'pages open without signing in', note: 'procurement opens only after authorisation' },
    { value: '92 px', label: 'headline on the first screen', note: 'Suisse Intl Book, letter-spacing -4' },
    { value: '60', label: 'thousand km of power lines', note: '27 feeding centres and 3,881 substations' },
  ],
  blocks: [
    {
      kind: 'text',
      title: 'A site that holds the city',
      lead: 'An energy company has two different readers: the resident and the contractor.',
      paragraphs: [
        'The home page is Moscow: aerial video, a 92 px headline and three entries — get advice, get a service, find a partner. Below it are the company’s numbers: 27 feeding centres, 3,881 transformer substations, 60 thousand km of power lines. They explain the scale before the visitor leaves for a section.',
        'Inner pages are the opposite of the first screen: white background, black text, thin rules, no decorative blocks. A headline, a short explanation, a list of services or documents. This is how Disclosure, Contacts, Service Geography and the technological connection page are built.',
        'The site runs on Bitrix: the ds-uneco template renders news, vacancies, documents and procurement from information blocks. The layout does not rewrite the data; it gives it rhythm — a 1,248 px container with 24 px margins, a 12-column grid and a type scale from 20 to 92.',
      ],
      aside: {
        title: 'What had to keep working',
        items: [
          'Navigation across more than twenty services and sections.',
          '2,096 news items with dates and categories.',
          '111 disclosure pages.',
          '74 vacancy pages and the careers section.',
          'The personal cabinet and the OEK portal as external services.',
          'Procurement behind authorisation.',
        ],
      },
    },
    {
      kind: 'table',
      title: 'Where a visit starts',
      lead: 'The first screen answers “what do you need”, not “who are we”.',
      columns: ['Visitor’s question', 'A usual corporate site', 'What the OEK first screen does'],
      rows: [
        [
          '“Who do I call?”',
          'A phone number in the footer',
          '“Get advice” expands to 8 (495) 657 91 01',
        ],
        [
          '“Where do I apply?”',
          'A list of departments',
          '“Get a service”: connection, transmission, additional services, customer centres',
        ],
        [
          '“What is happening in the city?”',
          'A press release instead of navigation',
          'News in its own section; the latest three on the home page',
        ],
        [
          '“Where is the document?”',
          'Site-wide search',
          'Disclosure split into meaningful sections',
        ],
        [
          '“Is there a vacancy?”',
          'Hidden inside “About the company”',
          '“Careers”, vacancies, the honour board and the corporate university',
        ],
      ],
      note: 'Each entry leads to a separate page with steps, a form or a list of documents.',
    },
    {
      kind: 'brand',
      title: 'The Ø mark and Suisse Intl',
      lead: 'The logo is an open spiral in a circle: it reads as Ø and as a loop of the grid.',
      paragraphs: [
        'The mark sits in the header in white on black and repeats in the footer. It does not compete with the photograph: the video fills the first screen while the logo stays in the corner at 45 by 45 pixels.',
        'The typeface is Suisse Intl: Book for headlines, Regular for text. The first screen is set at 92 px with -4 tracking, inner headlines at 68. At that size every line is tested: line breaks, long legal names, Cyrillic details.',
        'Orange #EE7300 is the only colour outside the black-and-white pair. It marks the plus signs in expandable menus, active states and links. It also distinguishes the mark when the logo is shown in colour.',
      ],
      logo: '/images/cases/uneco/logo.svg',
      logoAlt: 'AO OEK logo — a spiral in a circle',
      type: {
        display: 'Suisse Intl Book',
        text: 'Suisse Intl Regular',
        note: 'Two local woff2 files — book and regular; the whole site rests on two weights.',
      },
    },
    {
      kind: 'palette',
      title: 'Palette: black, white, orange',
      lead: 'Colour separates the two modes of the site: the cinematic first screen and the working pages.',
      items: [
        { name: 'ink', hex: '#000000', role: 'header, first screen, figures and footer' },
        { name: 'paper', hex: '#FFFFFF', role: 'inner pages and news cards' },
        { name: 'accent', hex: '#EE7300', role: 'menu plus signs, active elements and links' },
        { name: 'muted', hex: '#808080', role: 'dates, captions and service text' },
        { name: 'wash', hex: '#F8F7F7', role: 'light bands and card backgrounds' },
        { name: 'line', hex: '#C0C0C0', role: 'dividers and thin rules' },
      ],
    },
    {
      kind: 'wireframes',
      title: 'Structure: from a visit to a document',
      lead: 'The path first, the blocks second. The first screen sells scale; inner pages save time.',
      items: [
        {
          title: 'First screen',
          caption: 'Moscow video, a three-line headline, three expandable entries and a project card.',
          art: 'hero',
        },
        {
          title: 'Inner page',
          caption: 'Headline, a two-line explanation, a list of sections with rules and a step number.',
          art: 'proof',
        },
        {
          title: 'News',
          caption: 'Three cards in a row: image, category, date and a two-to-three-line headline.',
          art: 'process',
        },
      ],
    },
    {
      kind: 'figures',
      title: 'The first screen and the company’s numbers',
      lead: 'Screenshots from the live site. The main site exists in Russian; only the Energy Island project has an English version, so the interface is Russian in every locale of this case.',
      items: [
        {
          src: '/images/cases/uneco/hero.webp',
          src2x: '/images/cases/uneco/hero-2x.webp',
          alt: 'uneco.ru first screen with night-time Moscow video and the headline “United Energy Company”',
          caption:
            'First screen: night-time Moscow video, a 92 px headline, three expandable entries and the “WWII map” project card.',
          size: 'full',
          width: 1200,
          height: 800,
        },
        {
          src: '/images/cases/uneco/numbers.webp',
          src2x: '/images/cases/uneco/numbers-2x.webp',
          alt: '“OEK in numbers” block: 27 feeding centres, 3,881 transformer substations, 60 thousand km of lines',
          caption:
            'The company’s numbers on black: 27 feeding centres, 3,881 substations, 60 thousand km of lines — no icons, no decoration.',
          size: 'full',
          width: 1200,
          height: 455,
        },
      ],
    },
    {
      kind: 'figures',
      title: 'Inner pages',
      lead: 'White background, a large headline and a list — one frame for services, documents and news.',
      items: [
        {
          src: '/images/cases/uneco/about.webp',
          src2x: '/images/cases/uneco/about-2x.webp',
          alt: '“About” page: a black first screen with a large headline and a city photograph',
          caption:
            '“About”: a black head with a 92 px headline, a city photograph and the company mission below.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/news.webp',
          src2x: '/images/cases/uneco/news-2x.webp',
          alt: 'News page with three cards, dates and the OEK category',
          caption:
            'News: three cards in a row, date and category on the right; the archive opens without signing in.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/geo.webp',
          src2x: '/images/cases/uneco/geo-2x.webp',
          alt: 'Service Geography page with 11 units and a list of district grids',
          caption:
            'Geography: 11 operating units, 10 district grids and the high-voltage grid, 27 feeding centres at 110–220 kV.',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/tp.webp',
          src2x: '/images/cases/uneco/tp-2x.webp',
          alt: 'Technological connection page with numbered steps',
          caption:
            'Technological connection: steps 1 and 2, the application form and the ways to submit it.',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/contacts.webp',
          src2x: '/images/cases/uneco/contacts-2x.webp',
          alt: 'Contacts page with email addresses and phone numbers',
          caption:
            'Contacts: five email addresses and four phone numbers with a purpose — from press office to the outage line.',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/disclosure.webp',
          src2x: '/images/cases/uneco/disclosure-2x.webp',
          alt: '“Disclosure” page with a list of sections',
          caption:
            'Disclosure: 111 pages divided into thematic sections instead of one heap of files.',
          width: 1248,
          height: 900,
        },
      ],
    },
    {
      kind: 'figures',
      title: 'Energy Island and the phone',
      lead: 'A separate project inside the corporate site, and the same first screen at 390 px.',
      items: [
        {
          src: '/images/cases/uneco/energoostrov.webp',
          src2x: '/images/cases/uneco/energoostrov-2x.webp',
          alt: '“Energy Island” project page with an EN switch and partner logos',
          caption:
            '“Energy Island”: a walking route through energy Moscow, an EN switch and partner logos inside the shared template.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/mobile.webp',
          src2x: '/images/cases/uneco/mobile-2x.webp',
          alt: 'uneco.ru first screen on a phone',
          caption:
            'Phone: logo, search and burger in the header; video, headline and entries stack in one column.',
          size: 'phone',
          width: 390,
          height: 844,
        },
      ],
    },
    {
      kind: 'cards',
      title: 'Details that hold the site',
      lead: 'Not “modern design”, but specific decisions.',
      items: [
        {
          tag: 'First screen',
          title: 'Video instead of a banner',
          text: 'Background Moscow footage in HEVC and VP9, text on top, no slider or carousel.',
        },
        {
          tag: 'Navigation',
          title: 'Three expandable entries',
          text: 'Advice with a phone number, services with sections, partners. On a phone the same set lives in the burger menu.',
        },
        {
          tag: 'Numbers',
          title: '27 / 3,881 / 60',
          text: 'Three company figures on black, set large; no icons and no infographics.',
        },
        {
          tag: 'News',
          title: 'A card with date and category',
          text: '2,096 news items: image, category, date and headline. The home page shows the latest three.',
        },
        {
          tag: 'Documents',
          title: 'Lists instead of a PDF dump',
          text: 'Disclosure is split into 111 themed pages; procurement is closed behind authorisation.',
        },
        {
          tag: 'Project',
          title: 'Energy Island',
          text: 'A walking route with an EN switch and partners — a separate story inside the corporate template.',
        },
      ],
    },
    {
      kind: 'bars',
      title: 'What the sitemap is made of',
      lead: '4,962 addresses are not one long home page but four large archives.',
      unit: 'addresses in the sitemap',
      items: [
        { label: 'News', value: 2096, display: '2,096' },
        { label: 'Procurement', value: 2562, display: '2,562' },
        { label: 'Disclosure', value: 111, display: '111' },
        { label: 'Vacancies', value: 74, display: '74' },
        { label: 'Other', value: 119, display: '119' },
      ],
      note: 'Source: sitemap.xml uneco.ru, 1 December 2026. 2,562 procurement addresses open only after signing in; 2,400 pages are available without authorisation.',
    },
    {
      kind: 'table',
      title: 'Engineering: a Bitrix template with two page modes',
      lead: 'A corporate site stays manageable when the data lives in information blocks, not in the layout.',
      columns: ['Layer', 'Solution', 'What it gives'],
      rows: [
        ['Platform', '1C-Bitrix, ds-uneco template', 'News, vacancies, documents and procurement are managed in the admin; the template handles rendering.'],
        ['Grid', '1,248 px container, 24 px margins, 12 columns', 'One rhythm across the home page, inner pages and cards.'],
        ['Typography', 'Suisse Intl Book and Regular, local woff2', 'Headlines at 92/68 px, text at 20/24/32; no external font services.'],
        ['First screen', 'HEVC and VP9 video, text on top', 'Motion sets the scale of the city; the clip does not block the headline.'],
        ['Navigation', 'Service megamenu, search, burger', 'More than twenty sections do not spill into one line.'],
        ['Data', 'Information blocks for news, documents, vacancies and procurement', 'One template renders different content types; archives are not assembled by hand.'],
        ['External services', 'OEK portal, personal cabinet, Testograf surveys', 'The site remains the storefront while operations live in their own systems.'],
        ['Images', 'WebP in content and loading="lazy"', 'Heavy photographs do not slow down long pages.'],
        ['SEO', 'A sitemap index of four maps, robots with exclusions', 'Search sees news, documents, vacancies and service pages.'],
      ],
    },
    {
      kind: 'flow',
      title: 'The visitor’s path',
      lead: 'Four steps, the same for a resident and a contractor.',
      steps: [
        { label: '01', text: 'Arrives on the home page from search or a direct link.' },
        { label: '02', text: 'Expands “Get a service” and chooses a section: connection, transmission, additional services.' },
        { label: '03', text: 'Reads the steps, downloads a form or leaves a request in the online reception.' },
        { label: '04', text: 'Returns to news and disclosure; a job seeker goes to vacancies.' },
      ],
    },
    {
      kind: 'text',
      title: 'Result',
      lead: 'The site stopped being a press release and became an entrance to services.',
      paragraphs: [
        'The first screen separates a private visit from the corporate story: phone, service and partners are available before any scrolling. Inner pages are predictable — headline, explanation, list — so a new page is assembled from the same blocks.',
        'The 4,962-address sitemap stays manageable: news, documents, vacancies and procurement are rendered by components from information blocks. 2,400 pages are open without signing in, while procurement is protected by authorisation — that is part of the task, not a bug.',
        'The design rests on three decisions: night-time Moscow video, large Suisse Intl typography and the orange accent. Everything else is grid, rules and lists that stay out of the way of reading.',
      ],
      aside: {
        title: 'What you can check',
        items: [
          'Open uneco.ru: video, headline, “Get a service”.',
          'Open /news/: 2,096 news items with dates and categories.',
          'Open /geografiya-obsluzhivaniya/: 11 units and 27 feeding centres.',
          'Open /tehnologicheskoe-prisoedinenie-k-elektricheskim-setyam/: steps and form.',
          'Open /energoostrov/: the EN switch inside the corporate template.',
        ],
      },
    },
  ],
  closing: {
    title: 'A similar task?',
    text: 'If you have a large Bitrix corporate site that needs a new first screen and clear inner pages, I will show you how to build the template without rewriting the content.',
  },
}
