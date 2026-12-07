import type { CaseStory } from './site'

export const aglayaStoryEn: CaseStory = {
  kicker: 'Case study · hotel, website and booking, St Petersburg',
  lead: [
    'A guest chooses a hotel on three things: where it is, what the room looks like and what a night costs. If the site loads slowly or the booking form hides behind a menu, the guest goes back to search and compares the next hotel.',
    'For the Aglaya hotel on Razyezzhaya Street I built a static version of the site: 34 public URLs in Russian and English, 50 rooms across 8 categories, a gallery, restaurant, conference hall and TravelLine booking. The content stayed in WordPress and Bricks; the public site no longer depends on PHP.',
  ],
  facts: [
    { label: 'Client', value: 'Aglaya Hotel & Courtyard, a 3★ designer hotel · St Petersburg' },
    { label: 'Location', value: '38 Razyezzhaya St, St Petersburg · city centre' },
    { label: 'Task', value: 'show the room, the price and the booking without waiting or extra steps' },
    { label: 'Role', value: 'structure, static build, content migration, CI, server' },
    { label: 'Format', value: '34 URLs: 9 pages and 8 rooms in two languages' },
    { label: 'Stack', value: 'React · Vite · Bricks · WordPress · GitHub Actions · OpenLiteSpeed' },
  ],
  metrics: [
    { value: '34', label: 'public URLs', note: '17 RU/EN pairs: 9 pages and 8 rooms' },
    { value: '50', label: 'rooms in 8 categories', note: 'seven floors, two lifts' },
    { value: '15', label: 'hero slides', note: 'facade, lounges, rooms and restaurant' },
    { value: '65 m²', label: 'conference hall', note: '20–40 guests on the seventh floor' },
  ],
  blocks: [
    {
      kind: 'text',
      title: 'A hotel that sells a place and a room',
      lead: 'The site has two readers: a guest and an event organiser.',
      paragraphs: [
        'A guest arrives from search or a map with a specific question: how far from the centre is it, is there a room with a terrace, what time is breakfast. An organiser needs a conference hall for 20–40 people, a screen and coffee breaks. Both need the same site to answer before they call.',
        'The home page opens with 15 slides of the facade, lounges and rooms, a contact line and seven entrances: about, rooms, gallery, restaurant, conference hall, visa support and excursions. Below that sit the TravelLine booking form, the hotel numbers and a map. What a guest usually asks in a message is on one screen.',
        'The public site is static: React components are prerendered to HTML, and the browser only receives behaviour — slider, menu, lightbox. The content stayed in Bricks on a separate subdomain: editing a page triggers a rebuild and a new release instead of touching a live template on the public domain.',
      ],
      aside: {
        title: 'What could not be lost',
        items: [
          '34 URLs in Russian and English with unchanged paths.',
          '8 room pages with floor area, amenities and photos.',
          'TravelLine booking and links to it from the header and room pages.',
          'The restaurant, conference hall, visa support and excursions.',
          'The gallery, 3D tour and PDF documents.',
          'Jivo, Yandex Metrica and the familiar Bricks admin.',
        ],
      },
    },
    {
      kind: 'table',
      title: 'What a guest asks before booking',
      lead: 'A typical hotel site answers “who we are”. This first screen answers the guest’s questions.',
      columns: ['Guest’s question', 'What a hotel site usually does', 'What Aglaya does'],
      rows: [
        [
          '“Where are you?”',
          'Address in the footer',
          'Address and phone in the header; map and routes from the airport and stations on the home page',
        ],
        [
          '“Which room suits me?”',
          'One list of categories',
          '8 pages with floor area, layout, amenities and photos; from a single room to a superlux',
        ],
        [
          '“How much is it and is it available?”',
          'A “contact us” form',
          'TravelLine booking on the home page and the booking page: dates, guests, promo code',
        ],
        [
          '“What about breakfast?”',
          'One line: “breakfast included”',
          'Brasserie Pascal: breakfast 7:30–11:00, RUB 610 per person',
        ],
        [
          '“Can we hold an event?”',
          'A “services” page with no numbers',
          'A 65 m² hall on the 7th floor: 20–40 guests, a 75″ screen, sound and coffee breaks',
        ],
        [
          '“Is there an English version?”',
          'Machine translation',
          'A full /en/ half with the same 17 pages, hreflang and a language switch',
        ],
      ],
      note: 'Every entrance leads to a page with facts, photos and one next step: book or call.',
    },
    {
      kind: 'brand',
      title: 'A monogram, gold and Playfair',
      lead: 'The logo is a handwritten monogram with three stars and the word “ОТЕЛЬ”.',
      paragraphs: [
        'In the header the monogram sits on a black band next to the address, phone and email. The same mark returns in the footer and on the booking page: the hotel does not change its face between sections.',
        'Headings are set in Playfair Display SC, a small-caps serif that reads like a hotel sign. Body text is Playfair: the same character, calmer. The pairing carries the late-19th-century atmosphere the hotel describes.',
        'Gold is the only colour outside black and white. It marks the stars, the active menu item, booking buttons and card headings. Photographs stay photographs: they are not tinted or covered with coloured panels.',
      ],
      logo: '/images/cases/aglaya-hotel/logo-ink.svg',
      logoAlt: 'Aglaya hotel logo — a gold monogram with three stars',
      type: {
        display: 'Playfair Display SC',
        text: 'Playfair',
        note: 'Small caps for headings, serifs for text; two weights and one gold accent.',
      },
    },
    {
      kind: 'palette',
      title: 'Palette: black, gold, paper',
      lead: 'Colour separates two modes: dark brand bands and light room pages.',
      items: [
        { name: 'ink', hex: '#211313', role: 'header, footer, booking block and dark sections' },
        { name: 'paper', hex: '#FFFFFF', role: 'room, restaurant and conference pages' },
        { name: 'gold', hex: '#C8A04B', role: 'buttons, active menu items and stars' },
        { name: 'brand', hex: '#8E6B2A', role: 'links and accents on light backgrounds' },
        { name: 'cream', hex: '#FFF5E5', role: 'room card backgrounds' },
        { name: 'text', hex: '#363636', role: 'body text on white' },
      ],
    },
    {
      kind: 'wireframes',
      title: 'Structure: from photo to booking',
      lead: 'The guest sees the place, then the room, then the price and the button.',
      items: [
        {
          title: 'First screen',
          caption: 'A full-width slider, contact line, seven entrances with photos and the booking block.',
          art: 'hero',
        },
        {
          title: 'Room category',
          caption: 'Photo, name, floor area and description; amenities and a booking button below.',
          art: 'proof',
        },
        {
          title: 'Booking',
          caption: 'Dates, guests, promo code and a search button; the TravelLine widget inside the page.',
          art: 'process',
        },
      ],
    },
    {
      kind: 'compare',
      title: 'One layout, two languages',
      lead: 'The English site repeats the Russian structure page for page; only the text changes.',
      items: [
        {
          src: '/images/cases/aglaya-hotel/ru-home-hero.webp',
          src2x: '/images/cases/aglaya-hotel/ru-home-hero-2x.webp',
          alt: 'Aglaya home page in Russian: monogram, facade photo and seven sections',
          label: 'RU',
          caption: 'Russian home page: contacts in the header, seven sections and the booking block.',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/aglaya-hotel/en-home-hero.webp',
          src2x: '/images/cases/aglaya-hotel/en-home-hero-2x.webp',
          alt: 'Aglaya home page in English: the same facade photo and sections in English',
          label: 'EN',
          caption: 'English home page at /en/: the same hierarchy, photos and section order.',
          width: 1248,
          height: 900,
        },
      ],
      note: 'The TravelLine booking block keeps its own language and stays Russian on both versions; the rest of the site text is translated.',
    },
    {
      kind: 'figures',
      title: 'First screen and the address',
      lead: 'Screens from the live English site. The home page shows the hotel, not an abstract banner.',
      items: [
        {
          src: '/images/cases/aglaya-hotel/en-home-hero.webp',
          src2x: '/images/cases/aglaya-hotel/en-home-hero-2x.webp',
          alt: 'English home page of aglaya-hotel.ru: black header with monogram, facade photo, seven sections and booking',
          caption:
            'First screen: monogram, address and phone in the header, a slider of the facade and rooms, seven entrances and booking right below.',
          size: 'full',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/aglaya-hotel/en-home-about.webp',
          src2x: '/images/cases/aglaya-hotel/en-home-about-2x.webp',
          alt: '“Welcome to the Aglaya designer hotel” block with a description and a lounge photo',
          caption:
            '“Welcome”: 50 rooms, seven floors and two lifts explained in text rather than a list of amenities.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
      ],
    },
    {
      kind: 'figures',
      title: 'Rooms and booking',
      lead: 'Eight categories are eight separate pages, not cards in a list.',
      items: [
        {
          src: '/images/cases/aglaya-hotel/en-rooms.webp',
          src2x: '/images/cases/aglaya-hotel/en-rooms-2x.webp',
          alt: 'English rooms page: description of 50 rooms and category cards with photos and a book button',
          caption:
            '“Rooms”: 50 rooms on seven floors; every category has a photo, floor area, description and its own booking button.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/aglaya-hotel/en-room-lux.webp',
          src2x: '/images/cases/aglaya-hotel/en-room-lux-2x.webp',
          alt: 'English Lux room page: 55 m², two living rooms, a bedroom, fireplace and two LED screens',
          caption:
            '“Lux”: 55 m², two living rooms and a bedroom, a fireplace and two LED screens. Area and layout come first.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/aglaya-hotel/en-rooms-mobile.webp',
          src2x: '/images/cases/aglaya-hotel/en-rooms-mobile-2x.webp',
          alt: 'English rooms page on a phone: room description and the first room card',
          caption:
            'Phone: the same rooms page in one column; the room card keeps its photo, area and description.',
          size: 'phone',
          width: 390,
          height: 844,
        },
      ],
    },
    {
      kind: 'figures',
      title: 'Restaurant and events',
      lead: 'Besides a night’s stay, the hotel sells breakfast, an event and a first impression.',
      items: [
        {
          src: '/images/cases/aglaya-hotel/en-restaurant.webp',
          src2x: '/images/cases/aglaya-hotel/en-restaurant-2x.webp',
          alt: 'English Brasserie Pascal page with opening hours, breakfast price and photos of the dining room',
          caption:
            'Brasserie Pascal: breakfast 7:30–11:00 at RUB 610, Pascal Terrace bar from 17:00, kitchen until 22:15.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/aglaya-hotel/en-conference.webp',
          src2x: '/images/cases/aglaya-hotel/en-conference-2x.webp',
          alt: 'English conference hall page: 65 m², 20–40 guests, 75-inch screen and coffee breaks',
          caption:
            'Conference hall: 65 m² on the 7th floor, 20–40 guests, a 75″ screen, two 100 W microphones and coffee breaks.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
      ],
    },
    {
      kind: 'cards',
      title: 'Details that hold the site together',
      lead: 'Not “modern design”, but concrete answers to a guest’s questions.',
      items: [
        {
          tag: 'First screen',
          title: '15 slides instead of one banner',
          text: 'Facade, lounges, rooms and the restaurant rotate; text and contacts stay in place.',
        },
        {
          tag: 'Booking',
          title: 'TravelLine at every entrance',
          text: 'The booking block sits on the home page; separate pages live at /reservation/ and /en/booking/.',
        },
        {
          tag: 'Rooms',
          title: '8 categories with numbers',
          text: 'Floor area, layout, beds and amenities on a separate page for each category.',
        },
        {
          tag: 'Restaurant',
          title: 'Breakfast and bar by the clock',
          text: 'Brasserie Pascal and Pascal Terrace: opening hours, breakfast price, kitchen until 22:15.',
        },
        {
          tag: 'Events',
          title: 'A hall with a technical rider',
          text: 'Capacity, area, screen, sound and coffee breaks before a quote is requested.',
        },
        {
          tag: 'Documents',
          title: 'PDF in the footer',
          text: 'Stay rules, offer contract, 3★ classification and data policy as direct links.',
        },
      ],
    },
    {
      kind: 'bars',
      title: 'What the site consists of',
      lead: '17 pages per language: a home page, eight sections and eight rooms.',
      unit: 'pages per language',
      items: [
        { label: 'Hotel sections', value: 8, display: '8' },
        { label: 'Rooms', value: 8, display: '8' },
        { label: 'Home page', value: 1, display: '1' },
      ],
      note: 'Source: sitemap.xml aglaya-hotel.ru, 2 December 2026. 17 RU pages and 17 EN pages — 34 URLs in total.',
    },
    {
      kind: 'table',
      title: 'Engineering: static on top of Bricks',
      lead: 'The public site stopped being WordPress; the admin stayed the same.',
      columns: ['Layer', 'Decision', 'What it gives'],
      rows: [
        [
          'Public layer',
          'React components prerendered to HTML; the browser only gets behaviour',
          'Pages are served ready-made; React does not render the content',
        ],
        [
          'Content',
          'WordPress and Bricks on cms.aglaya-hotel.ru',
          'The hotel edits copy, photos and rooms in a familiar admin, not in code',
        ],
        [
          'Build',
          'GitHub Actions: 34 pages, sitemap and a link check',
          'A broken link or a leaked local address does not reach production',
        ],
        [
          'Deploy',
          'rsync to ~/releases/site-<sha>, public_html as a symlink',
          'A release ships as a whole; rollback is a symlink switch',
        ],
        [
          'Multilingual',
          'Polylang: RU/EN pairs, /en/ with the same pages',
          'One template for two markets; hreflang and canonical are generated at build time',
        ],
        [
          'Booking',
          'TravelLine on the home and booking pages; a service worker for the offline case',
          'If the site is down but TravelLine works, the guest still sees the booking form',
        ],
        [
          'Legacy URLs',
          '/wp-admin and /wp-login.php → 301 to the CMS; /wp-json, /wp-includes, /xmlrpc.php → 410',
          'The public domain does not serve WordPress; scanners find no admin or REST',
        ],
        [
          'Errors',
          'A custom 404 page and 301 from http/www to the main address',
          'The guest sees no server stub and does not stay on a duplicate domain',
        ],
        [
          'Analytics',
          'Yandex Metrica and Jivo',
          'Calls and enquiries stay in the hotel’s usual tools',
        ],
      ],
    },
    {
      kind: 'flow',
      title: 'The guest’s path',
      lead: 'Five steps from search to a confirmed booking.',
      steps: [
        { label: '01', text: 'Finds the hotel in search or on a map and opens the home page.' },
        { label: '02', text: 'Checks the facade, the address and seven sections; confirms it is in the centre.' },
        { label: '03', text: 'Opens a room category: floor area, layout, photos and amenities.' },
        { label: '04', text: 'Picks dates and guests in the TravelLine block on the home page or the booking page.' },
        { label: '05', text: 'Confirms the booking; breakfast, restaurant and conference hall stay on their pages.' },
      ],
    },
    {
      kind: 'text',
      title: 'Result',
      lead: 'The site became static; the hotel kept its admin.',
      paragraphs: [
        'A guest sees the hotel, room, price and booking on fast pages: 34 URLs in Russian and English arrive as ordinary HTML documents. The booking widget is still TravelLine, so payment and confirmation run through the hotel’s existing system.',
        'The public domain no longer serves WordPress: legacy paths are closed, and the admin lives at cms.aglaya-hotel.ru. Saving a page in Bricks triggers a GitHub Actions build, which checks links and the SEO minimum and ships a complete new release.',
        'For the hotel this means the site can change without a developer, and the guest does not pay for it with waiting. For me it means one structure carries 17 pages in two languages, a gallery, restaurant, hall and booking without a separate template for every section.',
      ],
      aside: {
        title: 'What you can check',
        items: [
          'Open aglaya-hotel.ru: 15 slides, address and phone, seven sections and the booking block.',
          'Open /en/rooms/: 8 categories with floor area and amenities.',
          'Open /en/rooms/lux/: 55 m², two living rooms, a fireplace and two LED screens.',
          'Open /en/booking/: dates, guests and a promo code in the TravelLine widget.',
          'Open /rooms/: the same structure in Russian.',
          'Open /sitemap.xml: 34 URLs with hreflang.',
        ],
      },
    },
  ],
  closing: {
    title: 'A similar task?',
    text: 'If you have a WordPress or Bricks site that must load fast, stay editable and stop exposing its admin, I can show you how to split the static public site from the CMS without losing familiar editing.',
  },
}
