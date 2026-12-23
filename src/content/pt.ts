import type { SiteContent } from './types'

export const pt: SiteContent = {
  meta: {
    description:
      'Sérgio Almeida, software engineer no Porto. Backend e inteligência artificial. Estudante de Engenharia Informática e Computação na FEUP.',
    ogDescription:
      'Software engineer no Porto. Backend e inteligência artificial. Estudante na FEUP.',
  },

  ui: {
    skipToContent: 'Saltar para o conteúdo',
    open: 'Abrir',
    close: 'Fechar',
    backToTop: 'Voltar ao topo',
    menu: 'Menu',
    language: 'Idioma',
  },

  nav: {
    links: [
      { label: 'Experiência', href: '#work' },
      { label: 'Open source', href: '#open-source' },
      { label: 'Projetos e competições', href: '#projects' },
      { label: 'Competências', href: '#skills' },
      { label: 'Formação', href: '#education' },
      { label: 'Contacto', href: '#contact' },
    ],
    contact: 'Contacto',
    cv: 'CV',
  },

  hero: {
    eyebrow: 'Software engineer · Porto',
    lede: 'Estudo Engenharia Informática na FEUP e trabalho sobretudo em backend e inteligência artificial.',
    primaryCta: 'Ver trabalho',
    cvCta: 'Descarregar CV',
    contactCta: 'Contacto',
  },

  now: {
    title: 'Esta semana',
    window: 'últimos 7 dias no GitHub',
    commits: 'commits',
    pullRequests: 'pull requests',
    issues: 'issues',
    reposLabel: 'Sobretudo em',
    status: 'Último ano da licenciatura · aberto a novas oportunidades',
    updated: 'Atualizado a',
    unavailable: 'Atividade indisponível no momento do build.',
  },

  internships: {
    title: 'Experiência profissional',
    roles: [
      {
        org: 'WEBA',
        role: 'Software Engineer, estágio de verão',
        when: 'Jul 2026 – Set 2026',
        summary:
          'Aplicação que lê faturas por QR code e OCR e dispensa a introdução manual dos dados. Fui o único developer, até à produção.',
        stack: ['Angular', '.NET', 'C#', 'Docker', 'CI/CD', 'OCR'],
        detail: [
          'Frontend em Angular e backend em .NET',
          'Extração de dados de documentos com formatos e estruturas diferentes',
          'Docker, CI/CD e deployment',
          'Suporta mais de 10 000 faturas por ano',
        ],
      },
      {
        org: 'ARMIS Group',
        role: 'AI Engineer, estágio curricular',
        when: 'Fev 2026 – Jul 2026',
        summary:
          'Análise de bilheteira e previsão da lotação do estádio para a Federação Portuguesa de Futebol e a Liga Portugal. Numa equipa de dez, fiquei com a API e os modelos.',
        stack: ['Python', 'C#', 'ASP.NET Core', 'Azure SQL', 'ML'],
        detail: [
          'Modelos preditivos em Python, a partir do histórico de vendas de bilhetes',
          'API REST em ASP.NET Core, ligada a Azure SQL, que expõe a análise ao produto',
        ],
      },
    ],
  },

  contributions: {
    title: 'Open source',
    listLabel: 'Últimas contribuições integradas',
    merged: 'merged',
    more: 'Mais no GitHub',
    moreHref: 'https://github.com/SergioAlmeida29',
  },

  projects: {
    title: 'Projetos e competições',
    items: [
      {
        name: 'Assistente por voz para invisuais',
        kind: 'AI Critical Challenge, 2.º lugar',
        when: '2025',
        summary:
          'Assistente que ouve, interpreta o pedido e responde por voz, em tempo real. Construído em menos de uma semana.',
        stack: ['Speech-to-text', 'LLMs', 'RAG', 'text-to-speech', 'Web Audio API'],
        detail: [
          'Equipa de dois, contra equipas de cinco: fiz o sistema, o meu colega a documentação',
          'Visualizador de áudio em Canvas, sem bibliotecas',
          'Prémio de 500 €, num desafio da Critical Software e da AEFEUP',
          'O código do desafio é privado; o frontend é público',
        ],
        links: [
          { label: 'Demo do frontend', href: 'https://sergioalmeida29.github.io/Critical-FrontEnd/' },
          { label: 'Código do frontend', href: 'https://github.com/SergioAlmeida29/Critical-FrontEnd' },
        ],
      },
      {
        name: 'sergioalmeida.dev',
        kind: 'Projeto pessoal, este site',
        when: '2026',
        summary:
          'Este site corre num portátil antigo, em minha casa, sem custos de cloud.',
        stack: ['React', 'TypeScript', 'Tailwind', 'Nginx', 'Cloudflare Tunnel', 'GitHub Actions'],
        detail: [
          'Cloudflare Tunnel à frente do Nginx, sem portas expostas',
          'Staging e produção separados, com deploys atómicos por GitHub Actions',
          'Navegação por teclado e suporte a reduced motion',
        ],
        links: [
          { label: 'Código', href: 'https://github.com/SergioAlmeida29/portfolio' },
        ],
      },
      {
        name: 'Servidor de roleplay FiveM',
        kind: 'Cofundador e developer',
        when: '2019 – 2023',
        summary:
          'Servidor de jogo com sistemas próprios, centenas de contas e mais de 100 jogadores em simultâneo.',
        stack: ['Lua', 'PHP', 'MySQL', 'Blender'],
        detail: [
          'Base de dados e scripts do servidor, com caching para aguentar as escritas em simultâneo',
          'Adaptação e otimização de assets 3D',
          'Gestão da equipa, da moderação e do apoio aos jogadores',
        ],
      },
      {
        name: 'iaedu',
        kind: 'Projeto pessoal',
        when: '2026',
        summary:
          'A faculdade dá aos alunos um endpoint de IA que só aceita e devolve texto. Este router acrescenta-lhe ferramentas, ficheiros e gestão de contexto.',
        stack: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'Vercel'],
        detail: [
          'Chamada de ferramentas suficiente para ligar um agente de código',
          'Imagens, PDFs e áudio convertidos em texto',
          'RAG sobre documentos e páginas web, com proteção contra SSRF',
          'Níveis de esforço que dividem uma pergunta em várias passagens',
          'Usado todos os dias na época de exames, por mim e por alguns amigos',
        ],
        links: [
          { label: 'Demo', href: 'https://iafeup.vercel.app' },
          { label: 'Código', href: 'https://github.com/SergioAlmeida29/ai_interface' },
        ],
      },
      {
        name: 'FEUP Engineering Days',
        kind: 'Competição, 1.º lugar',
        when: '2026',
        summary:
          'Primeiro lugar entre mais de 200 participantes, numa série de desafios de engenharia.',
        stack: [],
        detail: [
          'Prova individual, com desafios práticos e de resolução de problemas',
          'Avaliação por júris de várias empresas',
        ],
      },
      {
        name: 'EBEC',
        kind: 'Competição europeia',
        when: '2026',
        summary:
          'Robô que recolhe objetos de uma pista, construído em equipa em 24 horas.',
        stack: ['Arduino', 'sensores ultrassónicos', 'eletrónica', 'madeira'],
        detail: [
          'Estrutura em madeira, circuito e firmware feitos de raiz',
          'Peças compradas com um orçamento fixo de pontos',
          'Recolha comandada por sensores de distância',
        ],
      },
    ],
  },

  skills: {
    title: 'Competências',
    groups: [
      {
        label: 'Backend',
        items: ['Python', 'C#', 'ASP.NET Core', 'FastAPI', 'APIs REST', 'microserviços', 'SQL', 'PostgreSQL', 'Azure SQL', 'Prisma'],
      },
      {
        label: 'Frontend',
        items: ['TypeScript', 'Angular', 'React', 'Next.js', 'Tailwind'],
      },
      {
        label: 'IA e dados',
        items: ['LLMs', 'RAG', 'modelos preditivos', 'computer vision', 'YOLO', 'OCR', 'Pandas'],
      },
      {
        label: 'Infraestrutura',
        items: ['Docker', 'CI/CD', 'GitHub Actions', 'Nginx', 'Cloudflare'],
      },
    ],
  },

  education: {
    title: 'Formação',
    rows: [
      {
        when: '2023 – 2027 (previsão)',
        role: 'Licenciatura em Engenharia Informática e Computação',
        org: 'FEUP',
        note: 'Programação, estruturas de dados, engenharia de software, bases de dados e processamento de imagem.',
      },
      {
        when: '2023 – Presente',
        role: 'Membro',
        org: 'Tuna de Engenharia da U.Porto',
        note: 'Organizador principal do XI Encontro Solidário de Tunas, com mais de mil pessoas envolvidas: orçamento, logística e patrocínios.',
      },
      {
        when: '2024 – Presente',
        role: 'Apoio técnico a eventos',
        org: 'FEUP',
        note: 'Montagem e operação de som, imagem e iluminação em eventos ao vivo.',
      },
    ],
    languagesLabel: 'Idiomas',
    languages: [
      'Português — nativo',
      'Inglês — C1, fluente em contexto profissional',
    ],
  },

  notFound: {
    code: 'Erro 404',
    title: 'Página não encontrada',
    back: 'Voltar ao início',
  },

  contact: {
    heading: 'Vamos falar.',
    email: 'sergioalmeida29.05@gmail.com',
    cv: 'Descarregar CV',
    location: 'Porto, Portugal',
  },
}
