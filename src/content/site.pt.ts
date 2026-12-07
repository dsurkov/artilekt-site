import type { Service, CaseStudy, Site } from './site'
import { alyonaStoryPt } from './case-alyona-story'
import { danceFestStoryPt } from './case-dance-fest-story'
import { tivaBeautyStoryPt } from './case-tiva-beauty-story.pt'
import { youcareStoryPt } from './case-youcare-story.pt'
import { kolesaClubStoryPt } from './case-kolesa-club-story.pt'
import { teloTextileStoryPt } from './case-telo-textile-story.pt'
import { berrikaStoryPt } from './case-berrika-story.pt'
import { unecoStoryPt } from './case-uneco-story.pt'
import { aglayaStoryPt } from './case-aglaya-story.pt'
import { serviceNetworkStoryPt } from './case-service-network-story.pt'
import { shtrihDesignStoryPt } from './case-shtrih-design-story.pt'
import { tridStudioStoryPt } from './case-trid-studio-story.pt'

export const site: Site = {
  name: 'ARTILEKT',
  owner: 'Denis Surkov',
  domain: 'https://artilekt.pro',
  title: 'Artilekt — sites, aplicações web e automação de ponta a ponta',
  description:
    'Engenheiro full-stack independente: sites, aplicações web, bots de Telegram, integrações e automação com IA. Pontos de partida transparentes e orçamento fixo por escrito, comunicação direta e apoio contínuo.',
  email: 'hello@artilekt.pro',
  telegram: { label: '@denjamins', url: 'https://t.me/denjamins' },
  phone: { label: '+351 939 235 667', tel: '+351939235667' },
  whatsapp: { label: '+351 939 235 667', url: 'https://wa.me/351939235667' },
  messenger: { label: 'Facebook Messenger', url: 'https://www.facebook.com/artilekt' },
  location: 'Porto · remoto em toda a Europa',
  hours: 'Seg–Sex, resposta no mesmo dia útil',
  profiles: [
    { label: 'GitHub', url: 'https://github.com/dsurkov' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/denjamins/' },
  ],
}

export const services: Service[] = [
  {
    slug: 'sites',
    name: 'Sites e lojas online',
    short: 'Landing pages, sites institucionais e lojas online que carregam depressa e não perdem contactos.',
    lead: 'Um site como ponto de entrada no sistema de vendas: estrutura clara, um primeiro ecrã rápido e o contacto encaminhado para onde é tratado. Sem construtor de páginas nem modelo.',
    from: 'desde €1,500',
    term: '2–8 semanas',
    features: [
      'Landing page ou site institucional',
      'Catálogo e loja online',
      'Formulários e calculador de custos',
      'Pagamento online e conta de cliente',
      'Blocos editáveis',
    ],
    integrations: ['CRM', 'Telegram e WhatsApp', 'Gateway de pagamento', 'GA4/GTM', 'Google Sheets', 'Email'],
    includes: [
      'Protótipo e design pensados para a tarefa, não para um modelo',
      'Construção em React ou WordPress/Bricks — conforme a tarefa',
      'Formulários, mensageiros, CRM, pagamentos e notificações',
      'SEO de base: meta, sitemap, dados estruturados, velocidade',
      'Analítica GA4/GTM e objetivos de contacto',
      'Lançamento no seu servidor e formação da equipa',
    ],
    outcomes: [
      {
        title: 'Nenhum contacto se perde',
        text: 'Formulário, Telegram, CRM e email ligados: vê de onde veio cada cliente e o que aconteceu a seguir.',
      },
      {
        title: 'Velocidade como parte do negócio',
        text: 'Os Core Web Vitals são verificados antes do lançamento, não depois das queixas sobre um site lento.',
      },
      {
        title: 'Um site que pode crescer',
        text: 'Blocos editáveis, documentação e entrega de acessos — a equipa não depende do programador para pequenas alterações.',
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
    metaTitle: 'Desenvolvimento de sites e lojas online — Artilekt',
    metaDescription:
      'Landing pages desde €1,500, sites institucionais e lojas de ponta a ponta: protótipo, construção, CRM, analítica, velocidade. Engenheiro independente, âmbito fixo, comunicação direta.',
  },
  {
    slug: 'apps',
    name: 'Aplicações web e CRM',
    short: 'Portais de cliente, ferramentas internas e CRM que substituem folhas de cálculo e estados manuais.',
    lead: 'Quando as soluções prontas não chegam: desenho e construo um sistema em torno do seu processo — papéis, estados, dados e integrações num só lugar.',
    from: 'desde €8,000',
    term: 'desde 8 semanas',
    features: [
      'Papéis e permissões',
      'Encomendas e estados',
      'Contas de cliente e equipa',
      'API e webhooks',
      'Relatórios e exportações',
    ],
    integrations: ['CRM', 'Inventário e contabilidade', 'Pagamentos', 'Email e SMS', 'Telegram', '1C'],
    includes: [
      'Mapeamento do processo e limites do sistema',
      'Arquitetura, modelo de dados, API',
      'Papéis e permissões de acesso',
      'Uma interface pensada para o trabalho diário',
      'Integrações com CRM, pagamentos, inventário e email',
      'Testes, implementação, documentação, entrega do código',
    ],
    outcomes: [
      {
        title: 'Um sistema em vez de folhas de cálculo',
        text: 'Encomendas, clientes e estados num só lugar, e não em conversas e três ficheiros separados.',
      },
      {
        title: 'Papéis sem caos',
        text: 'Clientes, equipa e gestores veem apenas os seus dados e ações.',
      },
      {
        title: 'Dados sem duplicação',
        text: 'As integrações eliminam a cópia manual entre site, CRM e sistema de contabilidade.',
      },
    ],
    cases: ['repair-saas', 'dance-school'],
    metaTitle: 'Aplicações web, portais e CRM à medida — Artilekt',
    metaDescription:
      'Desenvolvimento de aplicações web e CRM em torno do seu processo: papéis, estados, API, integrações. Desde €8,000, ciclo completo da análise ao apoio.',
  },
  {
    slug: 'automation',
    name: 'Bots, integrações e IA',
    short: 'Bots de Telegram, agentes de IA e automação da rotina entre serviços.',
    lead: 'Elimino as operações que a equipa faz à mão: mover dados, responder a perguntas repetitivas, atualizar preços, lembretes e relatórios.',
    from: 'desde €1,200',
    term: '1–6 semanas',
    features: [
      'Bots de Telegram',
      'Agente de IA com regras',
      'Marcações e lembretes',
      'Sincronização de preços',
      'Scraping e relatórios',
    ],
    integrations: ['Telegram Bot API', 'CRM', 'Google Sheets', 'Pagamentos', 'Inventário', 'Email'],
    includes: [
      'Bots de Telegram: marcações, pagamentos, notificações',
      'Agentes de IA com limites e verificação de respostas',
      'Integrações com CRM, pagamentos, inventário, email e folhas de cálculo',
      'Extração de dados, exportações, sincronização de tabelas de preços',
      'Relatórios e lembretes automáticos',
      'Controlo de custos de API e registo de ações',
    ],
    outcomes: [
      {
        title: 'A rotina desaparece',
        text: 'Tabelas de preços, estados e contactos atualizam-se sozinhos — sem «integração humana» pelo meio.',
      },
      {
        title: 'Respostas 24/7',
        text: 'O bot resolve as perguntas comuns e passa as complexas a uma pessoa, com contexto.',
      },
      {
        title: 'IA sob controlo',
        text: 'O agente segue as suas regras, não inventa respostas e não recebe acessos desnecessários.',
      },
    ],
    cases: ['travel-guide', 'service-network', 'media-player'],
    metaTitle: 'Bots de Telegram, integrações e automação com IA — Artilekt',
    metaDescription:
      'Desenvolvimento de bots de Telegram desde €1,200, agentes de IA e integrações: CRM, pagamentos, inventário, folhas de cálculo. Automação da rotina com controlo de custos e acessos.',
  },
  {
    slug: 'support',
    name: 'Apoio e evolução',
    short: 'Planos fixos: monitorização, atualizações, cópias de segurança, alterações e relatório.',
    lead: 'Um site ou serviço não termina no lançamento. Assumo a estabilidade, as atualizações e as pequenas melhorias — com um plano claro e relatório.',
    from: 'desde €300/mês',
    term: 'mensal',
    features: [
      'Monitorização de disponibilidade',
      'Atualizações e cópias de segurança',
      'Horas para alterações',
      'Testes de restauro',
      'Relatório de incidentes',
    ],
    integrations: ['Alojamento e servidor', 'CMS', 'CDN e DNS', 'Pagamentos', 'Analítica', 'Cópias de segurança'],
    includes: [
      'Monitorização de disponibilidade e erros',
      'Atualizações de CMS, dependências e certificados',
      'Cópias de segurança com verificação de restauro',
      'Horas para alterações e pequenas melhorias',
      'Relatório de trabalhos e incidentes',
      'Resposta prioritária nos planos «Profissional» e «Parceiro»',
    ],
    outcomes: [
      {
        title: 'Estabilidade',
        text: 'Os incidentes são detetados antes das queixas dos clientes e as cópias de segurança são verificadas, não apenas criadas.',
      },
      {
        title: 'Custo claro',
        text: 'Um plano fixo e horas, em vez de uma fatura aberta depois dos factos.',
      },
      {
        title: 'Evolução sem novo fornecedor',
        text: 'As pequenas tarefas ficam nas mesmas mãos que construíram o sistema.',
      },
    ],
    cases: ['service-network', 'bookstore'],
    metaTitle: 'Apoio e manutenção de sites — Artilekt',
    metaDescription:
      'Apoio a sites e serviços desde €300/mês: monitorização, atualizações, cópias de segurança, alterações, relatórios. Planos fixos e resposta prioritária.',
  },
]

export const cases: CaseStudy[] = [
  {
    slug: 'alyona-batumi',
    title: 'Alyona Agafonova — agente imobiliária em Batumi',
    sector: 'Imobiliário · Batumi, Geórgia',
    summary:
      'Uma landing page pessoal que vende confiança numa pessoa, não metros quadrados: a cidade, um processo de compra transparente e um clique até ao mensageiro.',
    task: 'Um comprador noutro país toma uma decisão de $50–300 mil num ecrã de telemóvel. O site tinha de responder a perguntas sobre a pessoa, o processo e o preço antes da primeira chamada.',
    solution: [
      'Construí uma sequência: quem é → porque se pode confiar → como funciona a compra → quanto custa → como começar.',
      'Mostrei a pessoa e a cidade em vez de uma “equipa de profissionais”: biografia, fotos pessoais, números de mercado e avaliações reais.',
      'Criei um passo principal — uma conversa num mensageiro com mensagem pronta, sem formulário e sem spam.',
    ],
    stack: ['Astro 5', 'TypeScript', 'HTML estático', 'Schema.org', 'hreflang'],
    pages: '10 páginas',
    features: [
      'Um passo até ao mensageiro',
      'Avaliações e biografia',
      'Números de mercado',
      'Montra de imóveis em direto',
      'Dois idiomas: RU e EN',
    ],
    integrations: ['Telegram', 'Schema.org'],
    effect: [
      'O visitante obtém respostas às três perguntas principais antes de ligar.',
      'A agente recebe uma conversa num mensageiro com contexto, não um contacto de formulário.',
      'O site abre no telemóvel sem JS no cliente e não exige manutenção.',
    ],
    image: '/images/case-alyona-batumi-en.webp',
    imageBase: '/images/case-alyona-batumi-en',
    ogImage: '/images/og/case-alyona-batumi-en-og.jpg',
    metaTitle: 'Estudo de caso: site pessoal de uma agente imobiliária em Batumi — confiança e um passo até ao mensageiro',
    metaDescription:
      'Como a landing page pessoal de Alyona Agafonova transforma uma visita fria numa conversa: estrutura, marca, 11 avaliações reais, Astro estático e zero JS no cliente.',
    story: alyonaStoryPt,
  },
  {
    slug: 'dance-fest',
    title: 'Yerevan Open 26 — festival internacional de dança',
    sector: 'Desporto e cultura · Erevan, Arménia',
    summary:
      'Site do festival com inscrição de participantes, horário, categorias, jurados e local — em três línguas e com inscrições encaminhadas para o Telegram.',
    task: 'O festival precisava de um site público onde um participante de qualquer país encontrasse a sua categoria, o horário e o regulamento e se inscrevesse online — sem depender de mensagens aos organizadores nem de recolha manual de inscrições.',
    solution: [
      'Construí um site estático em Astro: páginas do festival, horário, categorias, jurados, local, perguntas e documentos.',
      'Fiz o formulário de inscrição entregar os pedidos no Google Sheets e avisar os organizadores no Telegram.',
      'Publiquei três versões linguísticas — inglês, arménio e russo — com metadados, sitemap e documentos comuns.',
    ],
    stack: ['Astro 7', 'TypeScript', 'Tailwind 4', 'Google Apps Script', 'OpenLiteSpeed'],
    pages: '30 páginas',
    features: [
      'Inscrição online',
      'Consulta do estado do pedido',
      'Horário e categorias',
      'Jurados e local',
      'Três línguas: EN, HY, RU',
    ],
    integrations: ['Google Sheets', 'Telegram', 'Google Apps Script'],
    effect: [
      'Os participantes inscrevem-se sozinhos e veem logo o horário e o regulamento.',
      'Os organizadores recebem os pedidos numa folha de cálculo e no Telegram, com o contexto do participante.',
      'O site abre no telemóvel como página estática: sem CMS, base de dados ou painel de administração para manter.',
    ],
    image: '/images/case-dance-fest-en.webp',
    imageBase: '/images/case-dance-fest-en',
    ogImage: '/images/og/case-dance-fest-en-og.jpg',
    url: 'https://dance-fest.am/en/',
    metaTitle: 'Estudo de caso: o site do festival internacional de dança Yerevan Open 26',
    metaDescription:
      'Yerevan Open 26 em Astro: inscrições no Google Sheets e no Telegram, horário, categorias, jurados, documentos e três línguas — EN, HY, RU.',
    story: danceFestStoryPt,
  },
  {
    slug: 'tiva-beauty',
    title: 'TIVA BEAUTY — estúdio de beleza e corpo em Calgary',
    sector: 'Beleza e wellness · Calgary, Canadá',
    summary:
      'Site de estúdio com 27 tratamentos, preços, marcação Bookly, jornal de 137 artigos e conta de cliente — em WordPress/Bricks, mantido pela própria equipa.',
    task: 'A cliente precisa de escolher um tratamento, ver o preço e marcar pelo telemóvel; o estúdio precisa de manter 27 serviços, 137 artigos, horário e conta sem programador.',
    solution: [
      'Construí um sistema de páginas: 27 tratamentos com duração, preço e pacotes, jornal, carreiras e páginas de serviço.',
      'Liguei a marcação Bookly, pacotes de 5/10/15 sessões, seguro RMT e a conta WooCommerce num único caminho.',
      'Passei velocidade e SEO para a engenharia: Bookly/Woo fora das páginas estáticas, AVIF/WebP, fontes próprias, CSS crítico, schema e sitemap de 179 páginas.',
    ],
    stack: ['WordPress', 'Bricks', 'WooCommerce', 'Bookly', 'LiteSpeed', 'Brevo'],
    pages: '179 páginas',
    features: [
      '27 tratamentos com preços',
      'Marcação e pacotes de sessões',
      'Conta de cliente',
      'Jornal de 137 artigos',
      'Subscrição TIVA Beauty Club',
    ],
    integrations: ['Bookly', 'WooCommerce', 'Brevo', 'GA4/GTM'],
    effect: [
      'A cliente vê preço, duração e disponibilidade antes de telefonar.',
      'Marcação, pacotes e histórico de visitas vivem numa conta.',
      'A equipa editorial e do estúdio atualiza serviços, artigos e carreiras sem programador.',
      'As páginas estáticas já não carregam 82 ficheiros de marcação e loja.',
    ],
    image: '/images/case-tiva-beauty.webp',
    url: 'https://tivabeauty.ca/',
    metaTitle: 'Estudo de caso: o site do estúdio TIVA BEAUTY em Calgary — 179 páginas, marcação e conta',
    metaDescription:
      'Como o site da TIVA BEAUTY reuniu 27 tratamentos com preço, marcação Bookly, conta de cliente, jornal de 137 artigos e 100/100 Lighthouse em acessibilidade e SEO.',
    story: tivaBeautyStoryPt,
  },
  {
    slug: 'berrika',
    title: 'Berrika — frutos de exploração em chocolate',
    sector: 'Confeitaria · Voronezh, Rússia',
    summary:
      'Uma landing de marca de uma página: seis sabores em baldes de 130 g, três promessas, um inquérito, oito avaliações e as prateleiras de quatro cadeias. A compra acontece na loja, sem carrinho.',
    task: 'O comprador precisa de perceber em segundos que são frutos em chocolate, em que diferem os sabores e onde comprar; a marca precisa de explicar o produto sem uma loja online que não tem.',
    solution: [
      'Construí a landing em torno do produto: ecrã inicial com quatro baldes, seis sabores com uma ocasião e três promessas de marca — «próprio, honesto, acessível».',
      'Mostrei origem e provas: frutos de explorações da Rússia central, inquérito a 12/13/58/17%, oito avaliações e as prateleiras de Pyaterochka, Magnolia, SPAR e Gerkules. Moloko.',
      'Montei uma landing em React e Vite como modelo próprio do tema Bricks: sem wp_head nem wp_footer, preload dos baldes em AVIF, responsivo e movimento que se desliga com prefers-reduced-motion.',
    ],
    stack: ['WordPress', 'Bricks', 'React', 'Vite', 'Tailwind CSS', 'nginx'],
    pages: '1 landing',
    features: [
      'Seis sabores',
      'Três promessas de marca',
      'Inquérito de sabores',
      'Oito avaliações',
      'Prateleiras de quatro cadeias',
      'Compra nas lojas',
    ],
    integrations: ['Bricks', 'Vite'],
    effect: [
      'O comprador vê que são frutos em chocolate, não rebuçados, e em que difere cada sabor.',
      'Cada um dos seis sabores tem uma ocasião e o seu cartão, não apenas um nome numa lista.',
      'Avaliações e quatro cadeias respondem a «onde comprar» sem formulário de encomenda.',
      'A landing abre como página estática e não arrasta CSS ou JS do Bricks e dos plugins.',
    ],
    image: '/images/case-berrika.webp',
    url: 'https://berrika.ru/',
    metaTitle: 'Estudo de caso: a landing Berrika — seis sabores de frutos em chocolate e quatro cadeias',
    metaDescription:
      'Como a Berrika construiu uma landing de uma página: seis sabores em baldes de 130 g, três promessas, inquérito, oito avaliações, quatro cadeias e React/Vite dentro do tema Bricks.',
    story: berrikaStoryPt,
  },
  {
    slug: 'telo-textile',
    title: 'TELO — loja de têxteis premium',
    sector: 'Têxteis para a casa · Rússia e Cazaquistão',
    summary:
      '29 produtos num só catálogo: toalhas, roupões, mantas, acessórios, conjuntos e caixas de presente. Cor e tamanho são variações do produto, com 9 coleções e 3 artistas, duas moedas e entrega na Rússia e no mundo.',
    task: 'A marca precisava de vender a toalha como peça de autor: mostrar a fotografia, a coleção e o artista, deixar escolher cor e tamanho e concluir a encomenda e a entrega sem perder o tom premium.',
    solution: [
      'Construí um catálogo de 29 produtos em seis secções, 9 coleções, 3 artistas e 2 colaborações; cor e tamanho passaram a variações de um produto, não fichas separadas.',
      'Construí a montra em torno da fotografia: página inicial em ecrã inteiro, galeria com vídeo, características expansíveis, avaliações e o diário de eventos «Experiência».',
      'Configurei a loja: carrinho, entrega Yandex, estafeta e recolha, pagamento com cartão e por Robokassa, russo e cazaque, rublos e tenge.',
    ],
    stack: ['WordPress', 'Bricks', 'WooCommerce', 'Polylang Pro', 'LiteSpeed Cache', 'tema filho TELO'],
    pages: '168 URLs',
    features: [
      'Cores e tamanhos como variações',
      'Coleções e colaborações',
      'Diário «Experiência»',
      'Carrinho e checkout',
      'Entrega e recolha',
      'Caixas de presente',
    ],
    integrations: ['CDEK', 'T-Bank e Robokassa', 'Telegram', 'Yandex Metrica'],
    effect: [
      'O comprador vê cinco cores e três tamanhos na mesma ficha: foto, preço e stock mudam com a variação.',
      'Coleções, artistas e colaborações tornaram-se entradas no catálogo, não texto numa página «Sobre nós».',
      'A encomenda pode ser feita e paga sem telefonema: entrega, recolha, cartão e Robokassa num só fluxo.',
      'A loja existe em russo e cazaque, em rublos e tenge, e a equipa gere o conteúdo sem programador.',
    ],
    image: '/images/case-telo-textile.webp',
    url: 'https://telotextile.com/',
    metaTitle: 'Estudo de caso: a loja TELO — 168 URLs, 29 produtos e duas moedas',
    metaDescription:
      'Como a TELO construiu uma loja de têxteis premium em WordPress e WooCommerce: 29 produtos, 9 coleções, variações de cor e tamanho, entrega, pagamentos e duas moedas.',
    story: teloTextileStoryPt,
  },
  {
    slug: 'trid-studio',
    title: 'TRID STUDIO — renovação premium chave na mão em Moscovo e região',
    sector: 'Design de interiores e renovação · Moscovo e região de Moscovo',
    summary:
      'Site de um estúdio de renovação chave na mão: 150+ apartamentos e 20+ casas, duas ofertas — projecto pronto com orçamento fixo e solução exclusiva —, 10 projectos com área e prazo e uma equipa de seis. RU e EN em WordPress e Bricks.',
    task: 'O cliente escolhe um estúdio de renovação pelo trabalho, preço, prazos e pelas pessoas responsáveis pela obra. O site tem de mostrar tudo isso antes da chamada e levar dois produtos diferentes a uma só consulta.',
    solution: [
      'Construí a página inicial como a conversa do cliente: experiência → obra → preço e prazo → equipa → contacto.',
      'Separei as duas ofertas: um projecto pronto «de pantufas» para 45–110 m² com orçamento fixo e prazo de 4–12 meses, e uma solução exclusiva com 3D, equipamento e supervisão.',
      'Transformei o portefólio e a equipa em registos Bricks: um projecto tem área, prazo, autor e galeria; um especialista tem papel, experiência e página.',
    ],
    stack: ['WordPress', 'Bricks', 'PHP', 'LiteSpeed Cache', 'Stolzl'],
    pages: '51 páginas',
    features: [
      'Duas ofertas',
      '150+ apartamentos e 20+ casas',
      '10 projectos com área e prazo',
      'Equipa de seis',
      'Versões russa e inglesa',
      'Cinco canais de contacto',
    ],
    integrations: ['WhatsApp', 'Telegram', 'MAX', 'Yandex Maps'],
    effect: [
      'O cliente vê a escala do estúdio e as provas no ecrã inicial em vez de ler um comunicado.',
      'Os dois produtos respondem a perguntas diferentes: o pronto com preço e prazo, o exclusivo com o âmbito do trabalho.',
      'O portefólio mostra a área, o prazo e o autor de cada projecto.',
      'O estúdio acrescenta um projecto ou especialista no painel sem tocar no layout.',
      'O cliente escolhe um canal habitual: telefone, WhatsApp, Telegram, MAX ou email.',
    ],
    image: '/images/case-trid-studio.webp',
    url: 'https://trid.studio/en/',
    metaTitle: 'Estudo de caso: o site da TRID STUDIO — renovação chave na mão, duas ofertas e 10 projectos',
    metaDescription:
      'Como a TRID STUDIO obteve um site de estúdio de renovação: 51 páginas em duas línguas, duas ofertas, 10 projectos com área e prazo, equipa de seis e WordPress com Bricks.',
    story: tridStudioStoryPt,
  },
  {
    slug: 'youcare',
    title: 'YouCare — catálogo de produtos profissionais para iates e superfícies',
    sector: 'Produtos profissionais · Reino Unido e França',
    summary:
      'A loja da R.M.P. MARINE em três línguas: 21 produtos por versão, montras por área de aplicação e superfície, volumes como variações e um fluxo de encomenda por fatura em vez de pagamento online.',
    task: 'O comprador precisa de encontrar um produto para uma superfície concreta e enviar a encomenda sem troca de mensagens; a empresa precisa de gerir 63 registos de produto, três línguas e montras sem programador.',
    solution: [
      'Construí o catálogo: 21 produtos por língua, 6 categorias, 6 áreas de aplicação, 13 superfícies e 11 volumes como montras próprias.',
      'Criei a página de produto com preço sem IVA, variações de volume, características e compra; a encomenda é tratada por um gestor e por fatura.',
      'Lancei três versões linguísticas com Polylang Pro, registos de produto, URLs e hreflang próprios.',
    ],
    stack: ['WordPress', 'Bricks', 'WooCommerce', 'Polylang Pro', 'ACF Pro', 'nginx'],
    pages: '227 URLs',
    features: [
      '21 produtos por língua',
      'Montras de superfície',
      'Volumes como variações',
      'Três línguas',
      'Encomenda por fatura',
      'Polimento e garantia',
    ],
    integrations: ['WooCommerce', 'Polylang', 'ACF Pro'],
    effect: [
      'O comprador encontra o produto pela superfície ou área de aplicação, não pela referência.',
      'Preço, volume e stock são visíveis antes da encomenda; o carrinho recolhe um pedido e um gestor envia a fatura.',
      'As três línguas vivem em URLs separados: RU na raiz, EN e FR em /en/ e /fr/.',
      'A equipa gere produtos, traduções e montras em Bricks e WooCommerce sem programador.',
    ],
    image: '/images/case-youcare-en.webp',
    imageBase: '/images/case-youcare-en',
    ogImage: '/images/og/case-youcare-en-og.jpg',
    url: 'https://youcare.global/',
    metaTitle: 'Estudo de caso: a loja YouCare em três línguas — 227 URLs e 63 produtos',
    metaDescription:
      'Como a R.M.P. MARINE construiu um catálogo de produtos profissionais em WordPress/Bricks: 21 produtos por língua, montras de superfície, volumes como variações, encomendas por fatura e hreflang.',
    story: youcareStoryPt,
  },
  {
    slug: 'kolesa-club',
    title: 'Kolesa Club — loja de pneus e jantes',
    sector: 'Pneus e jantes · Moscovo, entrega em toda a Rússia',
    summary:
      'Um catálogo com 2192 endereços públicos: 741 tamanhos de pneus e 1051 jante, seleção pelo automóvel e por parâmetros, stock em armazém, entrega em Moscovo e na Rússia, serviço de pneus e exportações para marketplaces.',
    task: 'O comprador precisa de encontrar pneus ou jantes para o seu carro e ver o preço e o stock; a loja precisa de manter num só catálogo as tabelas dos fornecedores, as exportações para marketplaces e as encomendas, sem reconciliação manual.',
    solution: [
      'Construí um catálogo com 66 marcas de pneus e 110 marcas de jantes: 741 tamanhos e 1051 jante, secções por marca e modelo, seleção por carro e por parâmetros.',
      'Configurei a ficha com preço, stock, características e compra num clique, além do carrinho, comparação, guardados e conta.',
      'Automatizei a troca com fornecedores e marketplaces: importação XLSX/XML para o Bitrix, exportações para Avito, VK, Facebook e Yandex Business, bot de Telegram e dashboard para controlar as execuções.',
    ],
    stack: ['1C-Bitrix', 'Aspro Tires 2', 'PHP 8.2', 'MySQL 8', 'nginx', 'VPS 4 vCPU · 8 GB'],
    pages: '2192 URLs',
    features: [
      'Seleção por carro',
      'Seleção por parâmetros',
      'Stock em armazém',
      'Comparação e guardados',
      'Serviço de pneus',
      'Entrega e recolha',
    ],
    integrations: ['Avito', 'VK e Facebook', 'Yandex Business', 'ASSIST'],
    effect: [
      'O comprador encontra o tamanho pelo carro ou pelos parâmetros e vê preço e stock antes de ligar.',
      'O catálogo atualiza-se a partir das tabelas dos fornecedores por calendário, não à mão.',
      'Os produtos saem para Avito, VK, Facebook e Yandex Business a partir de uma só base.',
      'O serviço de pneus e o ponto de recolha em Moscovo fazem parte do percurso do produto e da encomenda.',
    ],
    image: '/images/case-kolesa-club.webp',
    url: 'https://kolesaclub.ru/',
    metaTitle: 'Estudo de caso: a loja de pneus e jantes Kolesa Club — 2192 URLs e seleção por carro',
    metaDescription:
      'Como a Kolesa Club construiu um catálogo em Bitrix: 741 tamanhos de pneus, 1051 jante, seleção pelo automóvel, stock, entrega, serviço de pneus e exportações para marketplaces.',
    story: kolesaClubStoryPt,
  },
  {
    slug: 'uneco',
    title: 'OEK — o site corporativo da empresa de energia',
    sector: 'Redes eléctricas · Moscovo',
    summary:
      'Um site com 4 962 endereços no mapa: 2 096 notícias, 111 páginas de divulgação, 74 páginas de vagas e 2 562 páginas de compras atrás de sessão. Vídeo de Moscovo à noite, tipografia grande Suisse Intl e uma grelha estrita a preto e branco com um acento laranja.',
    task: 'Um residente precisa de um telefone, de um formulário ou de um documento; um empreiteiro precisa das compras; um jornalista precisa de notícias. O site tem de levar cada um desde o ecrã inicial sem se transformar num comunicado.',
    solution: [
      'Construí o ecrã inicial em torno da visita, não da empresa: vídeo de Moscovo, título de 92 px e três entradas expansíveis — aconselhamento, serviços, parceiros.',
      'Implementei o modelo Bitrix ds-uneco: contentor de 1 248 px, grelha de 12 colunas, escala Suisse Intl de 20 a 92 px, megamenu de serviços, cartões de notícias, listas de documentos e menu móvel.',
      'Mantive o conteúdo em blocos de informação do Bitrix — 2 096 notícias, 111 páginas de divulgação, 74 páginas de vagas e compras — e liguei o portal e o gabinete pessoal como serviços externos.',
    ],
    stack: ['1C-Bitrix', 'modelo ds-uneco', 'Suisse Intl', 'HTML/CSS/JS', 'WebP'],
    pages: '2 400 páginas',
    features: [
      'Vídeo no ecrã inicial',
      'Menus de serviços expansíveis',
      'Feed de notícias',
      'Secções de divulgação',
      'Vagas',
      'Percurso Energoostrov',
    ],
    integrations: ['Portal OEK', 'Gabinete pessoal', 'Inquéritos Testograf'],
    effect: [
      'Um residente chega ao telefone ou ao formulário de serviço a partir do ecrã inicial.',
      'Notícias, documentos e vagas parecem um só sistema, não quatro sites separados.',
      'O mapa com 4 962 endereços mantém-se gerível porque as listas são geradas a partir de blocos de informação.',
      'O projecto Energoostrov tem página própria e selector EN dentro do modelo corporativo.',
    ],
    image: '/images/case-uneco.webp',
    url: 'https://uneco.ru/',
    metaTitle: 'Estudo de caso: o site da OEK — 4 962 endereços, vídeo e modelo Bitrix',
    metaDescription:
      'Como a AO OEK obteve um site corporativo: 2 400 páginas abertas, 2 096 notícias, 111 páginas de divulgação, vídeo no ecrã inicial e tipografia Suisse Intl.',
    story: unecoStoryPt,
  },
  {
    slug: 'aglaya-hotel',
    title: 'Aglaya — site de um hotel de design em São Petersburgo',
    sector: 'Hotel 3★ · São Petersburgo',
    summary:
      '34 endereços públicos em RU e EN, 50 quartos em 8 categorias, 15 slides no topo, reservas TravelLine e o restaurante Brasserie Pascal. O site público é estático; WordPress e Bricks ficam num admin em subdomínio separado.',
    task: 'O hóspede precisa do quarto, do preço e da reserva sem passos extra; o hotel precisa de editar textos e fotos num admin familiar, não em código; o site tem de abrir como uma página normal e deixar de expor o WordPress.',
    solution: [
      'Movi 17 pares de páginas RU/EN do Bricks para um build estático: os componentes React são pré-renderizados em HTML e o browser só recebe comportamento — slider, menu e lightbox.',
      'Mantive o admin: WordPress e Bricks passaram para cms.aglaya-hotel.ru, e guardar uma página desencadeia um build e release no GitHub Actions.',
      'Fechei os endereços antigos do WordPress: /wp-admin e /wp-login.php redirecionam para o CMS, /wp-json e /wp-includes devolvem 410, e caminhos desconhecidos recebem uma 404 própria.',
    ],
    stack: ['React', 'Vite', 'Bricks', 'WordPress', 'GitHub Actions', 'OpenLiteSpeed'],
    pages: '34 páginas',
    features: [
      'Reservas TravelLine',
      '15 slides no topo',
      '50 quartos, 8 categorias',
      'Galeria e tour 3D',
      'Restaurante e pequeno-almoço',
      'Versão em inglês',
    ],
    integrations: ['TravelLine', 'Jivo', 'Yandex Metrica'],
    effect: [
      'O hóspede vê o quarto, o preço e a reserva em páginas estáticas; o formulário fica no TravelLine.',
      'Uma alteração no Bricks desencadeia um build e publica um novo release sem trabalho manual.',
      'O domínio público deixou de servir WordPress: restam as páginas estáticas e o CMS no subdomínio.',
      '34 endereços em russo e inglês saem de uma só estrutura e entram no sitemap com hreflang.',
    ],
    image: '/images/case-aglaya-hotel-en.webp',
    imageBase: '/images/case-aglaya-hotel-en',
    ogImage: '/images/og/case-aglaya-hotel-en-og.jpg',
    url: 'https://aglaya-hotel.ru/',
    metaTitle: 'Caso: site do hotel Aglaya — 34 páginas, reservas e build estático',
    metaDescription:
      'Como o hotel Aglaya em São Petersburgo ganhou um site estático com 34 endereços RU/EN: 50 quartos, 8 categorias, reservas TravelLine, CMS num subdomínio e edição em Bricks.',
    story: aglayaStoryPt,
  },
  {
    slug: 'shtrih-design',
    title: 'Anastasia Shtrih — estúdio de design de interiores em Batumi',
    sector: 'Design de interiores · Batumi, Geórgia · EN, KA, RU',
    summary:
      'Site de um estúdio de design de interiores em três línguas: seis projetos com 3D e fotografias da obra, cinco planos a partir de 15 $/m², calculadora, formulários com registo no servidor e páginas legais ao abrigo da lei georgiana. 45 páginas públicas em Astro estático.',
    task: 'O cliente fora da Geórgia tem de avaliar o trabalho do estúdio, o preço por metro quadrado e a pessoa por trás dele antes de escrever. O estúdio precisava do portefólio, dos preços e de um canal de pedido em inglês, georgiano e russo — sem CMS nem CRM.',
    solution: [
      'Construí um só caminho: autora → seis projetos com 3D e fotografias da obra → serviços → cinco planos → pedido.',
      'Coloquei o preço por metro quadrado e o que cada plano inclui ao lado de uma calculadora e de um formulário curto.',
      'Publiquei uma base Astro em três compilações linguísticas, com um endpoint PHP que regista cada pedido antes de o enviar.',
    ],
    stack: ['Astro 7', 'TypeScript', 'Tailwind 4', 'PHP 8.3', 'HLS.js', 'sharp'],
    pages: '45 páginas',
    features: [
      'Três línguas: EN, KA, RU',
      'Seis projetos com 3D e fotos',
      'Cinco planos em dólares',
      'Calculadora de custo',
      'Formulário com registo',
      'Equipa de quatro',
    ],
    integrations: ['Endpoint PHP', 'mail()', 'Registo JSONL', 'Pinterest e Behance'],
    effect: [
      'O cliente vê seis projetos com a área e compara o 3D com a obra construída.',
      'O preço e o que cada plano inclui são claros antes de escrever; a calculadora funciona no navegador.',
      'Os pedidos chegam a um endpoint e ficam registados mesmo que o email falhe.',
      'O estúdio atualiza o portefólio e os textos num só lugar, sem painel de administração.',
    ],
    image: '/images/case-shtrih-design.webp',
    url: 'https://shtrih-design.com/en/',
    metaTitle: 'Estudo de caso: estúdio de design de interiores Anastasia Shtrih — 45 páginas em três línguas',
    metaDescription:
      'Como um site de design de interiores reuniu seis projetos com 3D e fotos da obra, cinco planos em dólares, calculadora, formulários com registo no servidor e páginas legais georgianas.',
    story: shtrihDesignStoryPt,
  },
  {
    slug: 'service-network',
    title: 'I CAN FIX: uma rede de centros de assistência',
    sector: 'Reparação de equipamentos · São Petersburgo e Moscovo',
    summary:
      'Um site e uma tabela de preços no Google Sheets: preço e prazo para 76 modelos, pedidos no Telegram, 100 dias de garantia.',
    task: 'Os preços mudavam várias vezes por dia. A equipa editava a tabela de preços do site à mão, os contactos chegavam por canais diferentes e alguns perdiam-se ao passar para o gestor.',
    solution: [
      'Liguei a tabela de preços ao Google Sheets: a equipa edita a folha, o site mostra preços e prazos.',
      'Criei tabelas para 76 modelos e formulários de pedido que seguem para o Telegram com contexto.',
      'Separei os preços por duas cidades e acrescentei avaliações, vídeos e notas de três mapas.',
    ],
    stack: ['WordPress', 'Elementor', 'PHP', 'Google Sheets API', 'Telegram Bot API'],
    pages: '29 páginas',
    features: [
      'Tabela de preços no Google Sheets',
      '76 modelos com preço e prazo',
      'Pedidos no Telegram',
      'Preços para duas cidades',
      'Avaliações e notas',
    ],
    integrations: ['Google Sheets API', 'Telegram', 'Yandex Maps'],
    effect: [
      'A tabela de preços é editada na folha, sem programador.',
      'O pedido chega ao Telegram com o nome do formulário e o equipamento.',
      'O cliente vê preço, prazo e garantia antes da chamada.',
    ],
    image: '/images/case-service-network.webp',
    url: 'https://icanfix.ru',
    metaTitle: 'Estudo de caso: I CAN FIX — site da rede de centros de assistência e tabela de preços no Google Sheets',
    metaDescription:
      'Como o site de uma rede de centros de assistência passou a ter tabela de preços no Google Sheets para 76 modelos, pedidos no Telegram, preços para duas cidades e 100 dias de garantia.',
    story: serviceNetworkStoryPt,
  },
  {
    slug: 'dance-school',
    title: 'Uma escola de dança online',
    sector: 'Educação · online',
    summary: 'Um site com LMS e horário, cujo conteúdo é gerido pela equipa da escola.',
    task: 'A escola precisava de um site que juntasse horário, pagamento e aprendizagem, com o conteúdo atualizado pela equipa e não pelo programador.',
    solution: [
      'Construí o site com conta pessoal e integração com o LMS.',
      'Passei o horário e os preços para folhas de cálculo geridas pela própria equipa.',
      'Configurei a compilação e a implementação para que as atualizações não fossem uma operação manual.',
    ],
    stack: ['WordPress', 'LMS', 'Google Sheets', 'Gulp', 'PHP'],
    pages: 'não fixo',
    features: [
      'Horário e preços',
      'Conta pessoal',
      'Pagamento das aulas',
      'Acesso ao LMS',
      'Compilação e implementação automáticas',
    ],
    integrations: ['LMS', 'Google Sheets', 'Gateway de pagamento'],
    effect: [
      'O horário e os preços atualizam-se sem código.',
      'Os alunos pagam as aulas e acedem à formação pela conta.',
      'O desenvolvimento não bloqueia o trabalho diário da escola.',
    ],
    image: '/images/case-dance-school.webp',
    metaTitle: 'Estudo de caso: uma escola online com LMS e gestão de conteúdos',
    metaDescription:
      'Site de uma escola de dança online: conta pessoal, LMS, horário e preços geridos pela equipa, compilação automática.',
  },
  {
    slug: 'travel-guide',
    title: 'Um editor de guias de viagem',
    sector: 'Media e viagens · vendas digitais',
    summary: 'Marcas de água pessoais em PDF: cada cópia vendida difere da seguinte.',
    task: 'A empresa vendia guias de viagem em PDF. Os ficheiros chegavam aos compradores sem proteção e eram copiados e partilhados rapidamente.',
    solution: [
      'Escrevi um serviço que insere uma marca de água pessoal no PDF no momento da venda.',
      'Corri o processamento em alojamento partilhado comum, sem servidor dedicado.',
      'Liguei a entrega do ficheiro à compra, para que o cliente recebesse o documento final de imediato.',
    ],
    stack: ['Python', 'PDF', 'Alojamento partilhado', 'PHP'],
    pages: 'não fixo',
    features: [
      'Marca de água pessoal',
      'Entrega do PDF após pagamento',
      'Rastreabilidade do comprador',
      'Funciona em alojamento partilhado',
    ],
    integrations: ['Gateway de pagamento', 'Alojamento'],
    effect: [
      'Cada cópia é personalizada e rastreável até ao comprador.',
      'Não foi preciso um servidor dedicado nem infraestrutura pesada.',
      'A entrega funciona automaticamente após o pagamento.',
    ],
    image: '/images/case-travel-guide.webp',
    metaTitle: 'Estudo de caso: proteger PDF com marcas de água pessoais',
    metaDescription:
      'Um serviço de personalização de PDF para um editor de guias de viagem: marcas de água no momento da venda, alojamento partilhado, entrega automática.',
  },
  {
    slug: 'media-player',
    title: 'Um guia vídeo de cidades',
    sector: 'Media · vídeo',
    summary: 'Um leitor com vários ângulos, vista espelhada e velocidade, com os fluxos preparados automaticamente.',
    task: 'O conteúdo precisava de um leitor pouco convencional: vários ângulos, espelhamento, controlo de velocidade e fluxos adaptativos para diferentes dispositivos.',
    solution: [
      'Desenvolvi um leitor de vídeo em JavaScript com troca de ângulos e espelhamento.',
      'Configurei o processamento e a preparação de fluxos adaptativos em Bash.',
      'Liguei o leitor ao conteúdo para que os novos vídeos não exigissem montagem manual.',
    ],
    stack: ['JavaScript', 'Vídeo', 'Bash', 'Streaming HTTP'],
    pages: 'não fixo',
    features: [
      'Vários ângulos',
      'Vista espelhada e velocidade',
      'Fluxos adaptativos',
      'Preparação automática de vídeo',
    ],
    integrations: ['Streaming HTTP', 'Alojamento de vídeo'],
    effect: [
      'O espetador controla o ângulo e a velocidade sem perder qualidade.',
      'Os fluxos são preparados automaticamente a partir dos ficheiros originais.',
      'O leitor faz parte do processo editorial, não é uma construção manual única.',
    ],
    image: '/images/case-media-player.webp',
    metaTitle: 'Estudo de caso: um leitor de vídeo multiângulo para um projeto de media',
    metaDescription:
      'Um leitor de vídeo JavaScript personalizado com ângulos, espelhamento e controlo de velocidade; preparação automática de fluxos adaptativos em Bash.',
  },
  {
    slug: 'repair-saas',
    title: 'Uma plataforma SaaS de reparação ao domicílio',
    sector: 'Serviços · franquia',
    summary: 'Três papéis, estados de encomenda e um modelo de parceiros numa só plataforma.',
    task: 'Os clientes encomendavam reparações, os técnicos aceitavam trabalhos, os gestores acompanhavam estados — tudo tinha de se tornar um processo único e escalar para novas cidades.',
    solution: [
      'Desenhei a plataforma com papéis de cliente, técnico e gestor.',
      'Adicionei estados de encomenda, contas pessoais e um programa de fidelização.',
      'Incluí um modelo de parceiros para o lançamento numa nova cidade.',
    ],
    stack: ['PHP', 'JavaScript', 'MySQL', 'Integrações CRM'],
    pages: '128 páginas',
    features: [
      'Papéis de cliente, técnico e gestor',
      'Estados de encomenda',
      'Contas pessoais',
      'Programa de fidelização',
      'Modelo de parceiros',
    ],
    integrations: ['CRM', 'Gateway de pagamento'],
    effect: [
      'Os três papéis trabalham num só processo, sem coordenação manual.',
      'Encomendas e estados estão visíveis para todos os envolvidos.',
      'O modelo foi lançado numa segunda cidade através de um parceiro.',
    ],
    image: '/images/case-repair-saas.webp',
    metaTitle: 'Estudo de caso: uma plataforma SaaS de reparação ao domicílio',
    metaDescription:
      'Uma plataforma com papéis de cliente, técnico e gestor, estados de encomenda, fidelização e modelo de parceiros para uma rede de reparação ao domicílio.',
  },
  {
    slug: 'bookstore',
    title: 'A loja online de uma editora',
    sector: 'Edição · comércio eletrónico',
    summary: 'Catálogo e stock num só circuito, sem reconciliação manual entre armazém e site.',
    task: 'A editora precisava de uma loja em que catálogo e stock de armazém não divergissem e as novidades não tivessem de ser introduzidas duas vezes.',
    solution: [
      'Construí a loja online com catálogo e pagamentos.',
      'Liguei produtos e stock ao sistema de contabilidade.',
      'Configurei a exportação de novidades sem reconciliação manual.',
    ],
    stack: ['PHP', 'WooCommerce', 'MySQL', 'Inventory API'],
    pages: 'não fixo',
    features: [
      'Catálogo e pagamentos',
      'Sincronização de stock',
      'Exportação de novidades',
      'Encomendas no processo habitual',
    ],
    integrations: ['Sistema de contabilidade', 'Inventory API', 'Gateway de pagamento'],
    effect: [
      'O stock no site corresponde ao armazém.',
      'O catálogo atualiza-se sem transferência manual.',
      'As encomendas são tratadas no processo habitual da editora.',
    ],
    image: '/images/case-bookstore.webp',
    metaTitle: 'Estudo de caso: a loja online de uma editora com sincronização de stock',
    metaDescription:
      'Comércio eletrónico para editoras: catálogo, pagamentos e sincronização de stock com o sistema de contabilidade, sem reconciliação manual.',
  },
]

export const processSteps = [
  {
    title: 'Chamada de diagnóstico, 30 minutos',
    text: 'Vemos o percurso do contacto e as operações manuais. Sai com o que fazer primeiro, uma faixa de preço e um prazo. Gratuito.',
  },
  {
    title: 'Âmbito escrito',
    text: 'Trabalho, etapas, preço e limites: o que está incluído e o que não está. As revisões ficam dentro de cada etapa.',
  },
  {
    title: 'Protótipo',
    text: 'Estrutura e primeiro ecrã. Aprova antes de existir código.',
  },
  {
    title: 'Desenvolvimento em sprints',
    text: 'Uma demonstração no fim de cada etapa, pagamento por etapa. Pode parar em qualquer momento.',
  },
  {
    title: 'Lançamento e entrega',
    text: 'Domínio, servidor, código, acessos e documentação ficam consigo.',
  },
  {
    title: 'Apoio',
    text: 'Monitorização, cópias de segurança, atualizações e alterações num plano com relatório mensal.',
  },
]

export const developmentPricing = [
  { service: 'Landing page para lançamento', from: '€1,500', term: '2–3 semanas' },
  { service: 'Site institucional', from: '€3,000', term: '4–6 semanas' },
  { service: 'Loja online', from: '€5,000', term: '6–8 semanas' },
  { service: 'Aplicação web, portal, CRM', from: '€8,000', term: 'desde 8 semanas' },
  { service: 'Bot de Telegram', from: '€1,200', term: '1–3 semanas' },
  { service: 'Agente de IA ou automação', from: '€2,500', term: '3–6 semanas' },
  { service: 'Integração de CRM, pagamentos, inventário', from: '€900', term: '1–2 semanas' },
  { service: 'Auditoria a site ou sistema', from: '€300', term: '3–5 dias' },
]

export const supportPlans = [
  {
    name: 'Essencial',
    price: '€300/mês',
    text: 'Monitorização, atualizações, cópias de segurança e até 2 horas de alterações por mês.',
  },
  {
    name: 'Profissional',
    price: '€700/mês',
    text: 'Tudo do Essencial, até 6 horas de alterações, relatório e resposta no mesmo dia útil.',
  },
  {
    name: 'Parceiro',
    price: '€1,400/mês',
    text: 'Tudo do Profissional, prioridade, resposta em 4 horas e um plano de evolução mensal.',
  },
]

export const conditions = [
  'Uma estimativa precisa vem depois da fase de diagnóstico; a faixa indicada no site é honesta e não substitui a estimativa.',
  'Contrato escrito, fatura para cada pagamento e auto de aceitação assinado para cada etapa.',
  'Pagamento por etapas: cada etapa é fechada com um auto de aceitação assinado.',
  'Código, domínio, servidor e acessos são entregues a si.',
  'As revisões dentro da etapa acordada estão incluídas no preço.',
  'Não incluído: fotografia, textos completos, publicidade e licenças de terceiros.',
  'Se o projeto não se adequar ao seu prazo ou orçamento, digo-o desde o início.',
]

export const faq = [
  {
    q: 'Quanto custa um site?',
    a: 'Uma landing page começa em €1,500, um site institucional em €3,000 e uma loja online em €5,000. O preço exato depende da estrutura, das integrações e do conteúdo; a faixa e o prazo são fixados antes de começar.',
  },
  {
    q: 'Podemos começar em pequeno?',
    a: 'Sim. O primeiro passo é muitas vezes uma sessão de diagnóstico e uma única automação: sincronização de tabelas de preços, um bot de marcações ou a passagem de contactos ao CRM. O sistema pode crescer a partir daí.',
  },
  {
    q: 'Quem é dono do código e dos acessos?',
    a: 'O cliente. Após o lançamento, entrego o código, os acessos, o domínio, o servidor e a documentação. Não fica tecnicamente preso a mim.',
  },
  {
    q: 'Como funciona o pagamento?',
    a: 'Por etapas: um sinal no início de cada etapa e a liquidação sobre o resultado. As condições ficam escritas no âmbito antes do início dos trabalhos.',
  },
  {
    q: 'O que inclui o apoio?',
    a: 'Monitorização, atualizações, cópias de segurança com verificação de restauro, alterações dentro das horas do plano e um relatório. Os planos são €300, €700 e €1,400 por mês.',
  },
  {
    q: 'Como são tratados contratos e faturas?',
    a: 'Um contrato escrito antes do início, uma fatura para cada pagamento e um auto de aceitação assinado para cada etapa. Os documentos são emitidos segundo as regras portuguesas e enviados por email.',
  },
]

export const principles = [
  {
    title: 'Penso em processos, não em páginas',
    text: 'Primeiro vejo onde se perdem contactos e tempo, depois decido o que construir.',
  },
  {
    title: 'Uma só pessoa responsável',
    text: 'Fala com o engenheiro que desenha, escreve o código e responde pelo lançamento.',
  },
  {
    title: 'O código e os acessos ficam consigo',
    text: 'Sem dependência de um fornecedor: entrego tudo, documentação incluída.',
  },
  {
    title: 'Sem promessas emprestadas',
    text: 'Publico apenas trabalho que aconteceu de facto. Os nomes aparecem com autorização; os detalhes sob NDA ficam por divulgar.',
  },
  {
    title: 'O apoio faz parte do sistema',
    text: 'O lançamento não é a meta. A estabilidade e a evolução estão cobertas pelo plano, não ficam como surpresas.',
  },
]

export const stackGroups = [
  {
    title: 'Frontend',
    items: ['TypeScript', 'React', 'Next.js', 'Astro', 'Vite', 'acessibilidade', 'Core Web Vitals'],
  },
  {
    title: 'Backend e dados',
    items: ['Node.js', 'PHP', 'PostgreSQL', 'MySQL', 'REST API', 'Redis'],
  },
  {
    title: 'CMS e comércio eletrónico',
    items: ['WordPress', 'Bricks', 'WooCommerce', 'Gutenberg', 'pagamentos', 'integrações de inventário'],
  },
  {
    title: 'Infraestrutura',
    items: ['Linux', 'Nginx', 'OpenLiteSpeed', 'Docker', 'Git', 'SSH', 'cópias de segurança', 'TLS'],
  },
  {
    title: 'Automação e IA',
    items: ['Python', 'LLM API', 'agentes de IA', 'Telegram Bot API', 'n8n', 'extração de dados'],
  },
  {
    title: 'Analítica e SEO',
    items: ['GA4', 'GTM', 'Consent Mode', 'SEO técnico', 'dados estruturados', 'sitemap'],
  },
]

export function getService(slug: string): Service | undefined {
  return services.find((item) => item.slug === slug)
}

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((item) => item.slug === slug)
}
