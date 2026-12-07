import type { CaseStory } from './site'

export const unecoStoryPt: CaseStory = {
  kicker: 'Estudo de caso · site corporativo, design e implementação, Moscovo',
  lead: [
    'Um residente de Moscovo chega ao site de uma empresa de energia num momento concreto: falta a luz, precisa do telefone da central, tem de pedir uma ligação à rede ou encontrar um documento. Um site corporativo com 4 962 endereços no mapa não pode começar com um comunicado de imprensa.',
    'Para a AO OEK construímos um modelo Bitrix: ecrã inicial cinematográfico com vídeo de Moscovo à noite, tipografia grande Suisse Intl, grelha a preto e branco com um único acento laranja, menus de serviços expansíveis, notícias, divulgação de informação, compras e gabinete pessoal. O design e a implementação são meus; o conteúdo e os serviços ficaram no Bitrix.',
  ],
  facts: [
    { label: 'Cliente', value: 'AO United Energy Company · Moscovo' },
    { label: 'Geografia', value: 'Moscovo, Troitsk e os novos distritos' },
    { label: 'Tarefa', value: 'levar um residente, um empreiteiro e um jornalista a um serviço, uma notícia ou um documento' },
    { label: 'Papel', value: 'design, implementação, modelo Bitrix, adaptação a ecrãs' },
    { label: 'Formato', value: '4 962 endereços no mapa do site; 2 400 abertos sem sessão' },
    { label: 'Stack', value: '1C-Bitrix · modelo ds-uneco · Suisse Intl · HTML/CSS/JS' },
  ],
  metrics: [
    { value: '4 962', label: 'endereços no mapa do site', note: '2 096 notícias, 2 562 compras, 111 divulgação, 74 páginas de vagas' },
    { value: '2 400', label: 'páginas abertas sem sessão', note: 'as compras abrem apenas após autenticação' },
    { value: '92 px', label: 'título do ecrã inicial', note: 'Suisse Intl Book, espaçamento entre letras -4' },
    { value: '60', label: 'mil km de linhas eléctricas', note: '27 centros de alimentação e 3 881 subestações' },
  ],
  blocks: [
    {
      kind: 'text',
      title: 'Um site que sustenta a cidade',
      lead: 'Uma empresa de energia tem dois leitores diferentes: o residente e o empreiteiro.',
      paragraphs: [
        'Na página inicial está Moscovo: vídeo aéreo, um título de 92 píxeis e três entradas — obter aconselhamento, obter um serviço, encontrar um parceiro. Abaixo, os números da empresa: 27 centros de alimentação, 3 881 subestações transformadoras, 60 mil km de linhas. Explicam a escala antes de o visitante sair para uma secção.',
        'As páginas interiores são o oposto do ecrã inicial: fundo branco, texto preto, linhas finas, sem blocos decorativos. Um título, uma explicação curta, uma lista de serviços ou documentos. É assim que estão construídas Divulgação de informação, Contactos, Geografia de serviço e a página de ligação tecnológica.',
        'O site vive em Bitrix: o modelo ds-uneco mostra notícias, vagas, documentos e compras a partir de blocos de informação. A implementação não reescreve os dados; dá-lhes ritmo — um contentor de 1 248 px com margens de 24, uma grelha de 12 colunas e uma escala tipográfica de 20 a 92.',
      ],
      aside: {
        title: 'O que tinha de continuar a funcionar',
        items: [
          'Navegação por mais de vinte serviços e secções.',
          '2 096 notícias com datas e categorias.',
          '111 páginas de divulgação de informação.',
          '74 páginas de vagas e a secção de carreiras.',
          'O gabinete pessoal e o portal OEK como serviços externos.',
          'As compras protegidas por autenticação.',
        ],
      },
    },
    {
      kind: 'table',
      title: 'Onde começa a visita',
      lead: 'O ecrã inicial responde a «do que precisa», não a «quem somos».',
      columns: ['Pergunta do visitante', 'Um site corporativo comum', 'O que o ecrã inicial da OEK faz'],
      rows: [
        [
          '«Para quem ligo?»',
          'Telefone no rodapé',
          '«Obter aconselhamento» abre 8 (495) 657 91 01',
        ],
        [
          '«Onde entrego o pedido?»',
          'Uma lista de departamentos',
          '«Obter um serviço»: ligação, transporte, serviços adicionais, centros de atendimento',
        ],
        [
          '«O que se passa na cidade?»',
          'Um comunicado em vez de navegação',
          'Notícias numa secção própria; as três últimas na página inicial',
        ],
        [
          '«Onde está o documento?»',
          'Pesquisa em todo o site',
          'Divulgação dividida em secções com sentido',
        ],
        [
          '«Há alguma vaga?»',
          'Escondida em «Sobre a empresa»',
          '«Carreiras», vagas, quadro de honra e universidade corporativa',
        ],
      ],
      note: 'Cada entrada leva a uma página própria com passos, formulário ou lista de documentos.',
    },
    {
      kind: 'brand',
      title: 'O símbolo Ø e a Suisse Intl',
      lead: 'O logótipo é uma espiral aberta dentro de um círculo: lê-se como Ø e como uma volta da rede.',
      paragraphs: [
        'O símbolo está no cabeçalho a branco sobre preto e repete-se no rodapé. Não compete com a fotografia: o vídeo ocupa todo o ecrã inicial e o logótipo fica no canto com 45 por 45 píxeis.',
        'A tipografia é Suisse Intl: Book nos títulos, Regular no texto. O ecrã inicial é composto a 92 píxeis com -4 de espaçamento; os títulos interiores a 68. Neste tamanho testa-se cada linha: quebras, nomes jurídicos longos, detalhes do cirílico.',
        'O laranja #EE7300 é a única cor fora do par preto e branco. Marca os sinais de mais nos menus expansíveis, os estados activos e as ligações. Também distingue o símbolo quando o logótipo aparece a cor.',
      ],
      logo: '/images/cases/uneco/logo.svg',
      logoAlt: 'Logótipo da AO OEK — uma espiral num círculo',
      type: {
        display: 'Suisse Intl Book',
        text: 'Suisse Intl Regular',
        note: 'Dois ficheiros woff2 locais — book e regular; todo o site assenta em dois pesos.',
      },
    },
    {
      kind: 'palette',
      title: 'Paleta: preto, branco, laranja',
      lead: 'A cor separa os dois modos do site: o ecrã inicial cinematográfico e as páginas de trabalho.',
      items: [
        { name: 'ink', hex: '#000000', role: 'cabeçalho, ecrã inicial, números e rodapé' },
        { name: 'paper', hex: '#FFFFFF', role: 'páginas interiores e cartões de notícias' },
        { name: 'accent', hex: '#EE7300', role: 'sinais de mais nos menus, elementos activos e ligações' },
        { name: 'muted', hex: '#808080', role: 'datas, legendas e texto de serviço' },
        { name: 'wash', hex: '#F8F7F7', role: 'faixas claras e fundos de cartões' },
        { name: 'line', hex: '#C0C0C0', role: 'divisórias e linhas finas' },
      ],
    },
    {
      kind: 'wireframes',
      title: 'Estrutura: da visita ao documento',
      lead: 'Primeiro o percurso, depois os blocos. O ecrã inicial vende escala; as páginas interiores poupam tempo.',
      items: [
        {
          title: 'Ecrã inicial',
          caption: 'Vídeo de Moscovo, título em três linhas, três entradas expansíveis e um cartão de projecto.',
          art: 'hero',
        },
        {
          title: 'Página interior',
          caption: 'Título, explicação em duas linhas, lista de secções com linhas e número de passo.',
          art: 'proof',
        },
        {
          title: 'Notícias',
          caption: 'Três cartões em linha: imagem, categoria, data e título em duas ou três linhas.',
          art: 'process',
        },
      ],
    },
    {
      kind: 'figures',
      title: 'O ecrã inicial e os números da empresa',
      lead: 'Capturas do site em produção. O site principal existe em russo; só o projecto Energoostrov tem versão inglesa, por isso a interface é russa em todas as localizações deste caso.',
      items: [
        {
          src: '/images/cases/uneco/hero.webp',
          src2x: '/images/cases/uneco/hero-2x.webp',
          alt: 'Ecrã inicial de uneco.ru com vídeo de Moscovo à noite e o título «United Energy Company»',
          caption:
            'Ecrã inicial: vídeo de Moscovo à noite, título de 92 px, três entradas expansíveis e o cartão do projecto «Mapa da Guerra».',
          size: 'full',
          width: 1200,
          height: 800,
        },
        {
          src: '/images/cases/uneco/numbers.webp',
          src2x: '/images/cases/uneco/numbers-2x.webp',
          alt: 'Bloco «OEK em números»: 27 centros de alimentação, 3 881 subestações, 60 mil km de linhas',
          caption:
            'Os números da empresa sobre preto: 27 centros, 3 881 subestações, 60 mil km de linhas — sem ícones nem decoração.',
          size: 'full',
          width: 1200,
          height: 455,
        },
      ],
    },
    {
      kind: 'figures',
      title: 'Páginas interiores',
      lead: 'Fundo branco, título grande e lista — uma só moldura para serviços, documentos e notícias.',
      items: [
        {
          src: '/images/cases/uneco/about.webp',
          src2x: '/images/cases/uneco/about-2x.webp',
          alt: 'Página «Sobre»: ecrã inicial preto com título grande e fotografia da cidade',
          caption:
            '«Sobre»: cabeçalho preto com título de 92 px, fotografia da cidade e a missão da empresa abaixo.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/news.webp',
          src2x: '/images/cases/uneco/news-2x.webp',
          alt: 'Página de notícias com três cartões, datas e a categoria OEK',
          caption:
            'Notícias: três cartões em linha, data e categoria à direita; o arquivo abre sem sessão.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/geo.webp',
          src2x: '/images/cases/uneco/geo-2x.webp',
          alt: 'Página «Geografia de serviço» com 11 unidades e uma lista de redes distritais',
          caption:
            'Geografia: 11 unidades operacionais, 10 redes distritais e a rede de alta tensão, 27 centros de 110–220 kV.',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/tp.webp',
          src2x: '/images/cases/uneco/tp-2x.webp',
          alt: 'Página de ligação tecnológica com passos numerados',
          caption:
            'Ligação tecnológica: passos 1 e 2, formulário de pedido e formas de o entregar.',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/contacts.webp',
          src2x: '/images/cases/uneco/contacts-2x.webp',
          alt: 'Página de contactos com endereços de email e telefones',
          caption:
            'Contactos: cinco endereços de email e quatro telefones com finalidade — do gabinete de imprensa à linha de avarias.',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/disclosure.webp',
          src2x: '/images/cases/uneco/disclosure-2x.webp',
          alt: 'Página «Divulgação de informação» com uma lista de secções',
          caption:
            'Divulgação: 111 páginas divididas em secções temáticas em vez de um monte de ficheiros.',
          width: 1248,
          height: 900,
        },
      ],
    },
    {
      kind: 'figures',
      title: 'Energoostrov e o telefone',
      lead: 'Um projecto separado dentro do site corporativo e o mesmo ecrã inicial a 390 px.',
      items: [
        {
          src: '/images/cases/uneco/energoostrov.webp',
          src2x: '/images/cases/uneco/energoostrov-2x.webp',
          alt: 'Página do projecto «Energoostrov» com selector EN e logótipos de parceiros',
          caption:
            '«Energoostrov»: um percurso a pé pela Moscovo da energia, selector EN e logótipos de parceiros dentro do modelo comum.',
          size: 'wide',
          width: 1248,
          height: 900,
        },
        {
          src: '/images/cases/uneco/mobile.webp',
          src2x: '/images/cases/uneco/mobile-2x.webp',
          alt: 'Ecrã inicial de uneco.ru num telefone',
          caption:
            'Telefone: logótipo, pesquisa e menu no cabeçalho; vídeo, título e entradas numa só coluna.',
          size: 'phone',
          width: 390,
          height: 844,
        },
      ],
    },
    {
      kind: 'cards',
      title: 'Detalhes que sustentam o site',
      lead: 'Não «design moderno», mas decisões concretas.',
      items: [
        {
          tag: 'Ecrã inicial',
          title: 'Vídeo em vez de banner',
          text: 'Vídeo de fundo de Moscovo em HEVC e VP9, texto por cima, sem slider nem carrossel.',
        },
        {
          tag: 'Navegação',
          title: 'Três entradas expansíveis',
          text: 'Aconselhamento com telefone, serviços com secções, parceiros. No telefone, o mesmo conjunto no menu.',
        },
        {
          tag: 'Números',
          title: '27 / 3 881 / 60',
          text: 'Três indicadores da empresa sobre preto, compostos em grande; sem ícones nem infografia.',
        },
        {
          tag: 'Notícias',
          title: 'Cartão com data e categoria',
          text: '2 096 notícias: imagem, categoria, data e título. Na página inicial, as três últimas.',
        },
        {
          tag: 'Documentos',
          title: 'Listas em vez de um monte de PDF',
          text: 'A divulgação está dividida em 111 páginas temáticas; as compras ficam atrás de autenticação.',
        },
        {
          tag: 'Projecto',
          title: 'Energoostrov',
          text: 'Um percurso turístico com selector EN e parceiros — uma história própria dentro do modelo corporativo.',
        },
      ],
    },
    {
      kind: 'bars',
      title: 'Do que é feito o mapa do site',
      lead: '4 962 endereços não são uma página inicial comprida, mas quatro grandes arquivos.',
      unit: 'endereços no mapa do site',
      items: [
        { label: 'Notícias', value: 2096, display: '2 096' },
        { label: 'Compras', value: 2562, display: '2 562' },
        { label: 'Divulgação de informação', value: 111, display: '111' },
        { label: 'Vagas', value: 74, display: '74' },
        { label: 'Restantes', value: 119, display: '119' },
      ],
      note: 'Fonte: sitemap.xml uneco.ru, 1 de dezembro de 2026. 2 562 endereços de compras abrem apenas após sessão; 2 400 páginas estão disponíveis sem autenticação.',
    },
    {
      kind: 'table',
      title: 'Engenharia: um modelo Bitrix com dois modos de página',
      lead: 'Um site corporativo mantém-se gerível quando os dados vivem em blocos de informação, não na implementação.',
      columns: ['Camada', 'Solução', 'O que dá'],
      rows: [
        ['Plataforma', '1C-Bitrix, modelo ds-uneco', 'Notícias, vagas, documentos e compras gerem-se no painel; o modelo trata da apresentação.'],
        ['Grelha', 'Contentor de 1 248 px, margens de 24 px, 12 colunas', 'Um só ritmo na página inicial, nas páginas interiores e nos cartões.'],
        ['Tipografia', 'Suisse Intl Book e Regular, woff2 locais', 'Títulos a 92/68 px, texto a 20/24/32; sem serviços externos de fontes.'],
        ['Ecrã inicial', 'Vídeo HEVC e VP9, texto por cima', 'O movimento dá a escala da cidade; o vídeo não bloqueia a leitura do título.'],
        ['Navegação', 'Megamenu de serviços, pesquisa, menu', 'Mais de vinte secções não caem numa só linha.'],
        ['Dados', 'Blocos de notícias, documentos, vagas e compras', 'Um modelo mostra tipos diferentes de conteúdo; os arquivos não são montados à mão.'],
        ['Serviços externos', 'Portal OEK, gabinete pessoal, inquéritos Testograf', 'O site fica como montra e as operações vivem nos seus sistemas.'],
        ['Imagens', 'WebP no conteúdo e loading="lazy"', 'Fotografias pesadas não atrasam páginas longas.'],
        ['SEO', 'Índice de sitemap com quatro mapas, robots com exclusões', 'A pesquisa vê notícias, documentos, vagas e páginas de serviço.'],
      ],
    },
    {
      kind: 'flow',
      title: 'O percurso do visitante',
      lead: 'Quatro passos, iguais para o residente e para o empreiteiro.',
      steps: [
        { label: '01', text: 'Chega à página inicial pela pesquisa ou por uma ligação directa.' },
        { label: '02', text: 'Abre «Obter um serviço» e escolhe a secção: ligação, transporte, serviços adicionais.' },
        { label: '03', text: 'Lê os passos, descarrega um formulário ou deixa um pedido na recepção online.' },
        { label: '04', text: 'Volta às notícias e à divulgação; quem procura emprego segue para as vagas.' },
      ],
    },
    {
      kind: 'text',
      title: 'Resultado',
      lead: 'O site deixou de ser um comunicado e passou a ser uma entrada para os serviços.',
      paragraphs: [
        'O ecrã inicial separa a visita privada da história corporativa: telefone, serviço e parceiros estão disponíveis antes de qualquer deslocamento. As páginas interiores são previsíveis — título, explicação, lista — por isso uma nova página é montada com os mesmos blocos.',
        'O mapa com 4 962 endereços continua gerível: notícias, documentos, vagas e compras são apresentados por componentes a partir de blocos de informação. 2 400 páginas abrem sem sessão e as compras ficam protegidas por autenticação — faz parte da tarefa, não é um erro.',
        'O design assenta em três decisões: vídeo de Moscovo à noite, tipografia grande Suisse Intl e o acento laranja. Tudo o resto é grelha, linhas e listas que não atrapalham a leitura.',
      ],
      aside: {
        title: 'O que pode verificar',
        items: [
          'Abrir uneco.ru: vídeo, título, «Obter um serviço».',
          'Abrir /news/: 2 096 notícias com datas e categorias.',
          'Abrir /geografiya-obsluzhivaniya/: 11 unidades e 27 centros de alimentação.',
          'Abrir /tehnologicheskoe-prisoedinenie-k-elektricheskim-setyam/: passos e formulário.',
          'Abrir /energoostrov/: o selector EN dentro do modelo corporativo.',
        ],
      },
    },
  ],
  closing: {
    title: 'Uma tarefa semelhante?',
    text: 'Se tem um grande site corporativo em Bitrix que precisa de um novo ecrã inicial e de páginas interiores claras, mostro-lhe como montar o modelo sem reescrever o conteúdo.',
  },
}
