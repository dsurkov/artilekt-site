import type { CaseStory } from './site'

export const aglayaStoryPt: CaseStory = {
  kicker: 'Caso · hotel, site e reservas, São Petersburgo',
  lead: [
    'Um hóspede escolhe um hotel por três coisas: onde fica, como é o quarto e quanto custa a noite. Se o site demora a abrir ou a reserva se esconde atrás de um menu, o hóspede volta à pesquisa e compara o hotel seguinte.',
    'Para o hotel Aglaya, na rua Razyezzhaya, construí uma versão estática do site: 34 endereços públicos em russo e inglês, 50 quartos em 8 categorias, galeria, restaurante, sala de conferências e reservas TravelLine. O conteúdo ficou no WordPress e no Bricks; o site público deixou de depender de PHP.',
  ],
  facts: [
    { label: 'Cliente', value: 'Aglaya Hotel & Courtyard, hotel de design 3★ · São Petersburgo' },
    { label: 'Localização', value: 'Rua Razyezzhaya, 38, São Petersburgo · centro' },
    { label: 'Tarefa', value: 'mostrar o quarto, o preço e a reserva sem espera nem passos extra' },
    { label: 'Papel', value: 'estrutura, build estático, migração de conteúdo, CI, servidor' },
    { label: 'Formato', value: '34 endereços: 9 páginas e 8 quartos em duas línguas' },
    { label: 'Stack', value: 'React · Vite · Bricks · WordPress · GitHub Actions · OpenLiteSpeed' },
  ],
  metrics: [
    { value: '34', label: 'endereços públicos', note: '17 pares RU/EN: 9 páginas e 8 quartos' },
    { value: '50', label: 'quartos em 8 categorias', note: 'sete andares, dois elevadores' },
    { value: '15', label: 'slides no topo', note: 'fachada, salas, quartos e restaurante' },
    { value: '65 m²', label: 'sala de conferências', note: '20–40 pessoas no sétimo andar' },
  ],
  blocks: [
    {
      kind: 'text',
      title: 'Um hotel que vende um lugar e um quarto',
      lead: 'O site tem dois leitores: o hóspede e o organizador de eventos.',
      paragraphs: [
        'O hóspede chega da pesquisa ou do mapa com uma pergunta concreta: fica longe do centro, há um quarto com terraço, a que horas é o pequeno-almoço. O organizador precisa de uma sala para 20–40 pessoas, ecrã e coffee breaks. Ambos precisam do mesmo site a responder antes do telefonema.',
        'A página inicial abre com 15 slides da fachada, das salas e dos quartos, uma linha de contactos e sete entradas: sobre, quartos, galeria, restaurante, sala de conferências, apoio de vistos e excursões. Abaixo ficam o formulário TravelLine, os números do hotel e o mapa. O que o hóspede costuma perguntar por mensagem está num só ecrã.',
        'A parte pública é estática: os componentes React são pré-renderizados em HTML e o browser só recebe comportamento — slider, menu, lightbox. O conteúdo ficou no Bricks num subdomínio separado: editar uma página desencadeia um rebuild e um novo release, em vez de alterar um template em produção.',
      ],
      aside: {
        title: 'O que não podia desaparecer',
        items: [
          '34 endereços em russo e inglês com os mesmos caminhos.',
          '8 páginas de quartos com área, comodidades e fotos.',
          'Reservas TravelLine e ligações a partir do cabeçalho e das páginas dos quartos.',
          'O restaurante, a sala de conferências, o apoio de vistos e as excursões.',
          'A galeria, o tour 3D e os documentos em PDF.',
          'Jivo, Yandex Metrica e o admin Bricks habitual.',
        ],
      },
    },
    {
      kind: 'table',
      title: 'O que o hóspede pergunta antes de reservar',
      lead: 'Um site de hotel típico responde a “quem somos”. Este primeiro ecrã responde às perguntas do hóspede.',
      columns: ['Pergunta do hóspede', 'O que um site de hotel costuma fazer', 'O que o Aglaya faz'],
      rows: [
        [
          '«Onde ficam?»',
          'Morada no rodapé',
          'Morada e telefone no cabeçalho; mapa e percursos do aeroporto e das estações na página inicial',
        ],
        [
          '«Que quarto me serve?»',
          'Uma lista de categorias',
          '8 páginas com área, planta, comodidades e fotos; do individual ao superluxo',
        ],
        [
          '«Quanto custa e há disponibilidade?»',
          'Um formulário «contacte-nos»',
          'Reserva TravelLine na página inicial e na página de reservas: datas, hóspedes, código promocional',
        ],
        [
          '«E o pequeno-almoço?»',
          'Uma linha «pequeno-almoço incluído»',
          'Brasserie Pascal: pequeno-almoço das 7h30 às 11h00, 610 RUB por pessoa',
        ],
        [
          '«Podemos realizar um evento?»',
          'Uma página «serviços» sem números',
          'Sala de 65 m² no 7.º andar: 20–40 pessoas, ecrã de 75″, som e coffee breaks',
        ],
        [
          '«Há versão em inglês?»',
          'Tradução automática',
          'Uma metade /en/ completa com as mesmas 17 páginas, hreflang e seletor de língua',
        ],
      ],
      note: 'Cada entrada leva a uma página com factos, fotos e um passo seguinte: reservar ou ligar.',
    },
    {
      kind: 'brand',
      title: 'Um monograma, ouro e Playfair',
      lead: 'O logótipo é um monograma manuscrito com três estrelas e a palavra «ОТЕЛЬ».',
      paragraphs: [
        'No cabeçalho o monograma fica numa faixa preta ao lado da morada, do telefone e do email. A mesma marca regressa no rodapé e na página de reservas: o hotel não muda de rosto entre secções.',
        'Os títulos usam Playfair Display SC, uma serifada em versaletes que se lê como uma placa de hotel. O texto corrido é Playfair: o mesmo carácter, mais calmo. O par sustenta a atmosfera de finais do século XIX que o próprio hotel descreve.',
        'O ouro é a única cor fora do preto e do branco. Marca as estrelas, o item ativo do menu, os botões de reserva e os títulos dos cartões. As fotografias continuam a ser fotografias: não são tingidas nem cobertas por painéis coloridos.',
      ],
      logo: '/images/cases/aglaya-hotel/logo-ink.svg',
      logoAlt: 'Logótipo do hotel Aglaya — monograma dourado com três estrelas',
      type: {
        display: 'Playfair Display SC',
        text: 'Playfair',
        note: 'Versaletes para títulos, serifas para texto; dois pesos e um acento dourado.',
      },
    },
    {
      kind: 'palette',
      title: 'Paleta: preto, ouro, papel',
      lead: 'A cor separa dois modos: faixas escuras de marca e páginas claras de quartos.',
      items: [
        { name: 'ink', hex: '#211313', role: 'cabeçalho, rodapé, bloco de reserva e secções escuras' },
        { name: 'paper', hex: '#FFFFFF', role: 'páginas de quartos, restaurante e sala de conferências' },
        { name: 'gold', hex: '#C8A04B', role: 'botões, itens ativos do menu e estrelas' },
        { name: 'brand', hex: '#8E6B2A', role: 'ligações e acentos em fundos claros' },
        { name: 'cream', hex: '#FFF5E5', role: 'fundo dos cartões de quartos' },
        { name: 'text', hex: '#363636', role: 'texto principal sobre branco' },
      ],
    },
    {
      kind: 'wireframes',
      title: 'Estrutura: da foto à reserva',
      lead: 'Primeiro o hóspede vê o lugar, depois o quarto, depois o preço e o botão.',
      items: [
        {
          title: 'Primeiro ecrã',
          caption: 'Slider de largura total, linha de contactos, sete entradas com fotos e o bloco de reserva.',
          art: 'hero',
        },
        {
          title: 'Categoria de quarto',
          caption: 'Foto, nome, área e descrição; abaixo, comodidades e botão de reserva.',
          art: 'proof',
        },
        {
          title: 'Reserva',
          caption: 'Datas, hóspedes, código promocional e botão de pesquisa; widget TravelLine dentro da página.',
          art: 'process',
        },
      ],
    },
    {
      kind: 'compare',
      title: 'Um layout, duas línguas',
      lead: 'O site inglês repete a estrutura russa página a página; muda apenas o texto.',
      items: [
        {
          src: '/images/cases/aglaya-hotel/ru-home-hero.webp',
          src2x: '/images/cases/aglaya-hotel/ru-home-hero-2x.webp',
          alt: 'Página inicial do Aglaya em russo: monograma, foto da fachada e sete secções',
          label: 'RU',
          caption: 'Página inicial russa: contactos no cabeçalho, sete secções e o bloco de reserva.',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/aglaya-hotel/en-home-hero.webp',
          src2x: '/images/cases/aglaya-hotel/en-home-hero-2x.webp',
          alt: 'Página inicial do Aglaya em inglês: a mesma foto da fachada e secções em inglês',
          label: 'EN',
          caption: 'Página inicial inglesa em /en/: a mesma hierarquia, fotos e ordem de secções.',
          width: 1248,
          height: 900,
        },
      ],
      note: 'O bloco de reservas TravelLine mantém a sua própria língua e fica em russo nas duas versões; o resto do texto do site está traduzido.',
    },
    {
      kind: 'figures',
      title: 'Primeiro ecrã e morada',
      lead: 'Ecrãs do site inglês em produção. A página inicial mostra o hotel, não um banner abstrato.',
      items: [
        {
          src: '/images/cases/aglaya-hotel/en-home-hero.webp',
          src2x: '/images/cases/aglaya-hotel/en-home-hero-2x.webp',
          alt: 'Página inicial inglesa do aglaya-hotel.ru: cabeçalho preto com monograma, foto da fachada, sete secções e reserva',
          caption:
            'Primeiro ecrã: monograma, morada e telefone no cabeçalho, slider da fachada e dos quartos, sete entradas e reserva logo abaixo.',
          size: 'full',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/aglaya-hotel/en-home-about.webp',
          src2x: '/images/cases/aglaya-hotel/en-home-about-2x.webp',
          alt: 'Bloco de boas-vindas ao hotel de design Aglaya com descrição e foto do lounge',
          caption:
            '«Welcome»: 50 quartos, sete andares e dois elevadores explicados em texto, não numa lista de comodidades.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
      ],
    },
    {
      kind: 'figures',
      title: 'Quartos e reservas',
      lead: 'Oito categorias são oito páginas separadas, não cartões numa lista.',
      items: [
        {
          src: '/images/cases/aglaya-hotel/en-rooms.webp',
          src2x: '/images/cases/aglaya-hotel/en-rooms-2x.webp',
          alt: 'Página de quartos em inglês: descrição de 50 quartos e cartões com fotos e botão de reserva',
          caption:
            '«Rooms»: 50 quartos em sete andares; cada categoria tem foto, área, descrição e o seu botão de reserva.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/aglaya-hotel/en-room-lux.webp',
          src2x: '/images/cases/aglaya-hotel/en-room-lux-2x.webp',
          alt: 'Página do quarto Lux em inglês: 55 m², duas salas, quarto, lareira e dois ecrãs LED',
          caption:
            '«Lux»: 55 m², duas salas e um quarto, lareira e dois ecrãs LED. Área e planta vêm primeiro.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/aglaya-hotel/en-rooms-mobile.webp',
          src2x: '/images/cases/aglaya-hotel/en-rooms-mobile-2x.webp',
          alt: 'Página de quartos em inglês no telemóvel: descrição e o primeiro cartão de quarto',
          caption:
            'Telemóvel: a mesma página numa coluna; o cartão do quarto mantém foto, área e descrição.',
          size: 'phone',
          width: 390,
          height: 844,
        },
      ],
    },
    {
      kind: 'figures',
      title: 'Restaurante e eventos',
      lead: 'Além da noite, o hotel vende pequeno-almoço, um evento e uma primeira impressão.',
      items: [
        {
          src: '/images/cases/aglaya-hotel/en-restaurant.webp',
          src2x: '/images/cases/aglaya-hotel/en-restaurant-2x.webp',
          alt: 'Página inglesa do Brasserie Pascal com horários, preço do pequeno-almoço e fotos da sala',
          caption:
            'Brasserie Pascal: pequeno-almoço das 7h30 às 11h00 por 610 RUB, bar Pascal Terrace a partir das 17h00, cozinha até às 22h15.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/aglaya-hotel/en-conference.webp',
          src2x: '/images/cases/aglaya-hotel/en-conference-2x.webp',
          alt: 'Página inglesa da sala de conferências: 65 m², 20–40 pessoas, ecrã de 75 polegadas e coffee breaks',
          caption:
            'Sala de conferências: 65 m² no 7.º andar, 20–40 pessoas, ecrã de 75″, dois microfones de 100 W e coffee breaks.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
      ],
    },
    {
      kind: 'cards',
      title: 'Detalhes que sustentam o site',
      lead: 'Não é «design moderno», são respostas concretas às perguntas do hóspede.',
      items: [
        {
          tag: 'Primeiro ecrã',
          title: '15 slides em vez de um banner',
          text: 'Fachada, salas, quartos e restaurante alternam; texto e contactos ficam no lugar.',
        },
        {
          tag: 'Reservas',
          title: 'TravelLine em todas as entradas',
          text: 'O bloco de reserva está na página inicial; páginas próprias em /reservation/ e /en/booking/.',
        },
        {
          tag: 'Quartos',
          title: '8 categorias com números',
          text: 'Área, planta, camas e comodidades numa página separada para cada categoria.',
        },
        {
          tag: 'Restaurante',
          title: 'Pequeno-almoço e bar por horário',
          text: 'Brasserie Pascal e Pascal Terrace: horários, preço do pequeno-almoço, cozinha até às 22h15.',
        },
        {
          tag: 'Eventos',
          title: 'Uma sala com rider técnico',
          text: 'Capacidade, área, ecrã, som e coffee breaks antes de pedir uma proposta.',
        },
        {
          tag: 'Documentos',
          title: 'PDF no rodapé',
          text: 'Regras de estadia, contrato de oferta, classificação 3★ e política de dados em links diretos.',
        },
      ],
    },
    {
      kind: 'bars',
      title: 'De que é feito o site',
      lead: '17 páginas por língua: página inicial, oito secções e oito quartos.',
      unit: 'páginas por língua',
      items: [
        { label: 'Secções do hotel', value: 8, display: '8' },
        { label: 'Quartos', value: 8, display: '8' },
        { label: 'Página inicial', value: 1, display: '1' },
      ],
      note: 'Fonte: sitemap.xml aglaya-hotel.ru, 2 de dezembro de 2026. 17 páginas RU e 17 EN — 34 endereços no total.',
    },
    {
      kind: 'table',
      title: 'Engenharia: estático sobre Bricks',
      lead: 'O site público deixou de ser WordPress; o admin ficou o mesmo.',
      columns: ['Camada', 'Decisão', 'O que dá'],
      rows: [
        [
          'Camada pública',
          'Componentes React pré-renderizados em HTML; o browser só recebe comportamento',
          'As páginas são servidas prontas; o React não desenha o conteúdo',
        ],
        [
          'Conteúdo',
          'WordPress e Bricks em cms.aglaya-hotel.ru',
          'O hotel edita textos, fotos e quartos num admin familiar, não em código',
        ],
        [
          'Build',
          'GitHub Actions: 34 páginas, sitemap e verificação de links',
          'Um link quebrado ou um endereço local não chega a produção',
        ],
        [
          'Deploy',
          'rsync para ~/releases/site-<sha>, public_html como symlink',
          'O release sai inteiro; o rollback é trocar o symlink',
        ],
        [
          'Multilíngue',
          'Polylang: pares RU/EN, /en/ com as mesmas páginas',
          'Um template para dois mercados; hreflang e canonical são gerados no build',
        ],
        [
          'Reservas',
          'TravelLine na página inicial e de reservas; service worker para o cenário offline',
          'Se o site cair mas o TravelLine funcionar, o hóspede continua a ver o formulário',
        ],
        [
          'Endereços antigos',
          '/wp-admin e /wp-login.php → 301 para o CMS; /wp-json, /wp-includes, /xmlrpc.php → 410',
          'O domínio público não serve WordPress; os scanners não encontram admin nem REST',
        ],
        [
          'Erros',
          'Página 404 própria e 301 de http/www para o endereço principal',
          'O hóspede não vê um stub do servidor nem fica num domínio duplicado',
        ],
        [
          'Analytics',
          'Yandex Metrica e Jivo',
          'Chamadas e pedidos ficam nas ferramentas habituais do hotel',
        ],
      ],
    },
    {
      kind: 'flow',
      title: 'O percurso do hóspede',
      lead: 'Cinco passos da pesquisa à reserva confirmada.',
      steps: [
        { label: '01', text: 'Encontra o hotel na pesquisa ou no mapa e abre a página inicial.' },
        { label: '02', text: 'Vê a fachada, a morada e sete secções; confirma que fica no centro.' },
        { label: '03', text: 'Abre uma categoria de quarto: área, planta, fotos e comodidades.' },
        { label: '04', text: 'Escolhe datas e hóspedes no bloco TravelLine da página inicial ou de reservas.' },
        { label: '05', text: 'Confirma a reserva; pequeno-almoço, restaurante e sala ficam nas suas páginas.' },
      ],
    },
    {
      kind: 'text',
      title: 'Resultado',
      lead: 'O site ficou estático; o hotel manteve o admin.',
      paragraphs: [
        'O hóspede vê o hotel, o quarto, o preço e a reserva em páginas rápidas: 34 endereços em russo e inglês chegam como documentos HTML normais. O widget de reserva continua a ser TravelLine, por isso o pagamento e a confirmação passam pelo sistema habitual do hotel.',
        'O domínio público já não serve WordPress: os endereços antigos estão fechados e o admin vive em cms.aglaya-hotel.ru. Guardar uma página no Bricks desencadeia um build no GitHub Actions, que verifica links e o mínimo de SEO e publica um release completo.',
        'Para o hotel isto significa que o site muda sem programador, e o hóspede não paga isso com espera. Para mim, significa que uma só estrutura sustenta 17 páginas em duas línguas, galeria, restaurante, sala e reservas sem um template separado por secção.',
      ],
      aside: {
        title: 'O que pode verificar',
        items: [
          'Abrir aglaya-hotel.ru: 15 slides, morada e telefone, sete secções e o bloco de reserva.',
          'Abrir /en/rooms/: 8 categorias com área e comodidades.',
          'Abrir /en/rooms/lux/: 55 m², duas salas, lareira e dois ecrãs LED.',
          'Abrir /en/booking/: datas, hóspedes e código promocional no widget TravelLine.',
          'Abrir /rooms/: a mesma estrutura em russo.',
          'Abrir /sitemap.xml: 34 endereços com hreflang.',
        ],
      },
    },
  ],
  closing: {
    title: 'Uma tarefa parecida?',
    text: 'Se tem um site em WordPress ou Bricks que deve abrir depressa, continuar editável e deixar de expor o admin, mostro como separar o site estático do CMS sem perder as edições habituais.',
  },
}
