// Hire route content: a recruiter / hiring-manager view of the same profile.
// Public facts only — every claim is verifiable in the CV, the case studies or the quality report.

export type HireLink = { label: string; href: string }

export type HireProof = {
  tag: string
  title: string
  text: string
  links: HireLink[]
}

export type HireTimelineItem = { years: string; role: string; place: string }

export type HireContent = {
  navLabel: string
  homeLink: string
  meta: { title: string; description: string }
  h1: string
  lead: string
  trust: string
  facts: { label: string; value: string }[]
  cvLabel: string
  cvNote: string
  emailLabel: string
  proofTitle: string
  proofLead: string
  proof: HireProof[]
  approachTitle: string
  approachLead: string
  approach: { title: string; text: string }[]
  openSourceTitle: string
  openSourceLead: string
  repos: { name: string; href: string; text: string }[]
  experienceTitle: string
  experienceLead: string
  timeline: HireTimelineItem[]
  educationLabel: string
  education: string
  languagesTitle: string
  languagesLead: string
  languages: { label: string; value: string }[]
  teamLabel: string
  team: string
  ctaTitle: string
  ctaText: string
  ctaEmail: string
  ctaCv: string
}

const cvFile = '/cv/denis-surkov-full-stack-en.pdf'
const email = 'denjamins@gmail.com'
const github = 'https://github.com/dsurkov'
const linkedin = 'https://www.linkedin.com/in/denjamins/'

export const hireEn: HireContent = {
  navLabel: 'For employers',
  homeLink: 'Hiring for a product team? View engineer profile',
  meta: {
    title: 'Denis Surkov — Full-Stack Web Engineer in Porto',
    description:
      'Full-stack web engineer in Porto, Portugal: TypeScript/React, PHP/WordPress/WooCommerce, AI-assisted automation. Portuguese residence permit, work authorized in Portugal, CV and case studies.',
  },
  h1: 'Denis Surkov — Full-Stack Web Engineer',
  lead: 'TypeScript/React · PHP/WordPress/WooCommerce · AI-assisted automation',
  trust:
    'Web engineering since 2000 · Independent since 2021 · Products taken from structure and code to deployment and support',
  facts: [
    { label: 'Location', value: 'Porto, Portugal · Remote EU / Porto hybrid' },
    {
      label: 'Work authorization',
      value: 'Portuguese residence permit — work authorized in Portugal; no sponsorship needed for Portuguese roles',
    },
    { label: 'Availability', value: 'Open to new IT opportunities; currently employed, start date by agreement' },
  ],
  cvLabel: 'Download CV (PDF, EN)',
  cvNote: 'CV in English (PDF)',
  emailLabel: 'Email',
  proofTitle: 'Selected engineering proof',
  proofLead: 'Three shipped projects with constraints, decisions and measurements — not screenshots of the happy path.',
  proof: [
    {
      tag: 'Own product',
      title: 'ARTILEKT — this site',
      text: 'React 19 with strict TypeScript and Vite prerendering, per-locale metadata and routing, dated mobile Lighthouse report over 19 EN pages.',
      links: [
        { label: 'Read the quality report', href: '/report' },
        { label: 'Source on GitHub', href: 'https://github.com/dsurkov/artilekt-site' },
      ],
    },
    {
      tag: 'Festival · Yerevan',
      title: 'Yerevan Open 26',
      text: 'Registration for an international dance festival: static Astro in three languages, entries into Google Sheets and Telegram instead of a separate backend.',
      links: [
        { label: 'Read the case', href: '/cases/dance-fest' },
        { label: 'Visit live site', href: 'https://dance-fest.am/en/' },
      ],
    },
    {
      tag: 'Clinic · Calgary',
      title: 'TIVA BEAUTY',
      text: '27 priced treatments, Bookly booking and a 137-article journal on WordPress, with 82 booking and shop files unloaded from static pages.',
      links: [
        { label: 'Read the case', href: '/cases/tiva-beauty' },
        { label: 'Visit live site', href: 'https://tivabeauty.ca/' },
      ],
    },
  ],
  approachTitle: 'Engineering approach',
  approachLead: 'How the work is organised, from the first scope to the handover.',
  approach: [
    {
      title: 'Ownership',
      text: 'One person designs, writes the code, deploys and stays for support. Code, server access, deploy scripts and backups are handed over.',
    },
    {
      title: 'Architecture and tradeoffs',
      text: 'Decisions are written down with their cost: a static build instead of a CMS, a form into Sheets and Telegram instead of a new backend, third-party plugins loaded only where they are used.',
    },
    {
      title: 'Measured performance and accessibility',
      text: 'Lighthouse and load timings are checked before launch and published with the weak pages, not only the perfect scores.',
    },
    {
      title: 'AI-assisted work, reviewed',
      text: 'AI drafts code, tests and documentation. Every change is reviewed, tested and checked manually in the browser before it ships.',
    },
  ],
  openSourceTitle: 'Open source',
  openSourceLead: 'Public repositories with a README, tests and CI — read the code instead of the stars.',
  repos: [
    {
      name: 'tiva-editor-bot',
      href: 'https://github.com/dsurkov/tiva-editor-bot',
      text: 'Python Telegram bot for publishing and editing journal articles: DeepSeek AI editing, SOPS-encrypted secrets, pytest suite, Docker.',
    },
    {
      name: 'wp-tools',
      href: 'https://github.com/dsurkov/wp-tools',
      text: 'PHP and Bash CLI toolkit for maintaining many WordPress sites: plugin/theme packager, backups, stack info, REST API context.',
    },
  ],
  experienceTitle: 'Experience and education',
  experienceLead: 'Publishing systems → e-commerce → service business → React and automation.',
  timeline: [
    {
      years: '2021–now',
      role: 'Independent web developer and IT consultant',
      place: 'client projects, support, automation · remote / Portugal (Porto since 2026)',
    },
    {
      years: '2020',
      role: 'LLC MOLNIA — founder, CEO, web developer',
      place: 'SaaS platform for on-demand Apple repair with client, technician and manager roles',
    },
    {
      years: '2014–2020',
      role: 'LLC I CAN FIX — founder, executive director, web developer',
      place: 'three repair workshops and 15 employees; a website synced with Google Sheets, CRM and payments',
    },
    {
      years: '2006–2014',
      role: 'LLC Alfa-Colour — web developer and lead designer',
      place: 'publishing house: multilingual cultural heritage albums and an online bookstore with inventory',
    },
    {
      years: '2003–2006',
      role: 'LLC Kommerz-Kollegia — web developer and project manager',
      place: 'B2B technical documentation for Ford and Xerox, corporate website and infrastructure',
    },
    {
      years: '2000–2003',
      role: 'Black Sea Humanitarian Academy — software engineer and lab assistant',
      place: 'institutional website and ERP integration · Sochi',
    },
  ],
  educationLabel: 'Education',
  education:
    'Specialist Degree in Finance and Credit — 5-year programme, with honours · International Innovation University (formerly Black Sea Humanitarian Academy), Sochi, Russia',
  languagesTitle: 'Languages and teamwork',
  languagesLead: 'What I can honestly claim, before the first call.',
  languages: [
    { label: 'Russian', value: 'native' },
    { label: 'English', value: 'B2–C1, working language' },
    { label: 'Portuguese', value: 'A1, actively learning' },
  ],
  teamLabel: 'Teamwork',
  team: 'Hired, trained and documented onboarding for 15 employees across three workshops, and wrote the internal knowledge base and partner documentation.',
  ctaTitle: 'Discuss a role',
  ctaText: 'Send the role, the stack and the process — I will answer with what I can do, what I would need to learn and the earliest start date.',
  ctaEmail: 'Write to ' + email,
  ctaCv: 'Download CV (PDF, EN)',
}

export const hirePt: HireContent = {
  navLabel: 'Para recrutadores',
  homeLink: 'Recruta para uma equipa de produto? Ver perfil de engenheiro',
  meta: {
    title: 'Denis Surkov — Engenheiro Web Full-Stack no Porto',
    description:
      'Engenheiro web full-stack no Porto, Portugal: TypeScript/React, PHP/WordPress/WooCommerce, automação com IA. Autorização de residência portuguesa, autorizado a trabalhar em Portugal, CV e casos.',
  },
  h1: 'Denis Surkov — Engenheiro Web Full-Stack',
  lead: 'TypeScript/React · PHP/WordPress/WooCommerce · automação com IA',
  trust:
    'Engenharia web desde 2000 · Independente desde 2021 · Produtos levados da estrutura e do código ao deploy e ao suporte',
  facts: [
    { label: 'Localização', value: 'Porto, Portugal · Remoto na UE / híbrido no Porto' },
    {
      label: 'Autorização de trabalho',
      value:
        'Autorização de residência portuguesa — autorizado a trabalhar em Portugal; sem necessidade de patrocínio para funções em Portugal',
    },
    { label: 'Disponibilidade', value: 'Aberto a novas oportunidades de TI; atualmente empregado, data de início a combinar' },
  ],
  cvLabel: 'Descarregar CV (PDF, em inglês)',
  cvNote: 'CV em inglês (PDF)',
  emailLabel: 'Email',
  proofTitle: 'Provas de engenharia selecionadas',
  proofLead: 'Três projetos entregues com restrições, decisões e medições — não capturas de ecrã do caminho perfeito.',
  proof: [
    {
      tag: 'Produto próprio',
      title: 'ARTILEKT — este site',
      text: 'React 19 com TypeScript estrito e pré-renderização com Vite, metadados e rotas por língua, relatório Lighthouse móvel datado em 19 páginas EN.',
      links: [
        { label: 'Ler o relatório de qualidade', href: '/report' },
        { label: 'Código no GitHub', href: 'https://github.com/dsurkov/artilekt-site' },
      ],
    },
    {
      tag: 'Festival · Erevan',
      title: 'Yerevan Open 26',
      text: 'Inscrições para um festival internacional de dança: Astro estático em três línguas, registos em Google Sheets e Telegram em vez de um backend separado.',
      links: [
        { label: 'Ler o caso', href: '/cases/dance-fest' },
        { label: 'Ver o site', href: 'https://dance-fest.am/en/' },
      ],
    },
    {
      tag: 'Clínica · Calgary',
      title: 'TIVA BEAUTY',
      text: '27 tratamentos com preço, marcação Bookly e um jornal de 137 artigos em WordPress, com 82 ficheiros de marcação e loja retirados das páginas estáticas.',
      links: [
        { label: 'Ler o caso', href: '/cases/tiva-beauty' },
        { label: 'Ver o site', href: 'https://tivabeauty.ca/' },
      ],
    },
  ],
  approachTitle: 'Abordagem de engenharia',
  approachLead: 'Como o trabalho se organiza, do primeiro âmbito à entrega.',
  approach: [
    {
      title: 'Responsabilidade',
      text: 'Uma pessoa desenha, escreve o código, faz o deploy e fica no suporte. Código, acessos ao servidor, scripts de deploy e backups são entregues.',
    },
    {
      title: 'Arquitetura e compromissos',
      text: 'As decisões ficam escritas com o seu custo: build estático em vez de CMS, formulário para Sheets e Telegram em vez de um backend novo, plugins de terceiros carregados apenas onde são usados.',
    },
    {
      title: 'Desempenho e acessibilidade medidos',
      text: 'Lighthouse e tempos de carregamento são verificados antes do lançamento e publicados com as páginas fracas, não apenas as pontuações perfeitas.',
    },
    {
      title: 'Trabalho assistido por IA, revisto',
      text: 'A IA escreve rascunhos de código, testes e documentação. Cada alteração é revista, testada e verificada à mão no browser antes de sair.',
    },
  ],
  openSourceTitle: 'Código aberto',
  openSourceLead: 'Repositórios públicos com README, testes e CI — leia o código em vez das estrelas.',
  repos: [
    {
      name: 'tiva-editor-bot',
      href: 'https://github.com/dsurkov/tiva-editor-bot',
      text: 'Bot Telegram em Python para publicar e editar artigos do jornal: edição com IA DeepSeek, segredos cifrados com SOPS, testes pytest, Docker.',
    },
    {
      name: 'wp-tools',
      href: 'https://github.com/dsurkov/wp-tools',
      text: 'Conjunto de ferramentas CLI em PHP e Bash para manter muitos sites WordPress: empacotador de plugins e temas, backups, informação da stack, contexto da REST API.',
    },
  ],
  experienceTitle: 'Experiência e formação',
  experienceLead: 'Sistemas editoriais → comércio eletrónico → negócio de serviços → React e automação.',
  timeline: [
    {
      years: '2021–agora',
      role: 'Programador web independente e consultor de TI',
      place: 'projetos de clientes, suporte, automação · remoto / Portugal (Porto desde 2026)',
    },
    {
      years: '2020',
      role: 'LLC MOLNIA — fundador, CEO, programador',
      place: 'plataforma SaaS de reparação Apple ao domicílio com papéis de cliente, técnico e gestor',
    },
    {
      years: '2014–2020',
      role: 'LLC I CAN FIX — fundador, diretor executivo, programador',
      place: 'três oficinas e 15 colaboradores; site sincronizado com Google Sheets, CRM e pagamentos',
    },
    {
      years: '2006–2014',
      role: 'LLC Alfa-Colour — programador web e designer principal',
      place: 'editora: álbuns multilingues de património e livraria online com inventário',
    },
    {
      years: '2003–2006',
      role: 'LLC Kommerz-Kollegia — programador web e gestor de projetos',
      place: 'documentação técnica B2B para Ford e Xerox, site corporativo e infraestrutura',
    },
    {
      years: '2000–2003',
      role: 'Black Sea Humanitarian Academy — engenheiro de software e assistente de laboratório',
      place: 'site institucional e integração com ERP · Sochi',
    },
  ],
  educationLabel: 'Formação',
  education:
    'Licenciatura especializada em Finanças e Crédito — programa de 5 anos, com distinção · International Innovation University (antes Black Sea Humanitarian Academy), Sochi, Rússia',
  languagesTitle: 'Línguas e trabalho em equipa',
  languagesLead: 'O que posso afirmar com honestidade, antes da primeira chamada.',
  languages: [
    { label: 'Russo', value: 'nativo' },
    { label: 'Inglês', value: 'B2–C1, língua de trabalho' },
    { label: 'Português', value: 'A1, em aprendizagem ativa' },
  ],
  teamLabel: 'Trabalho em equipa',
  team: 'Contratei, formei e documentei a integração de 15 colaboradores em três oficinas, e escrevi a base de conhecimento interna e a documentação para parceiros.',
  ctaTitle: 'Discutir uma função',
  ctaText: 'Envie a função, a stack e o processo — respondo com o que sei fazer, o que teria de aprender e a data de início mais próxima.',
  ctaEmail: 'Escrever para ' + email,
  ctaCv: 'Descarregar CV (PDF, em inglês)',
}

export const hireUrls = { cvFile, email, github, linkedin }
