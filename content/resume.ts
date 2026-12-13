import type { Education, Role, SkillGroup } from '@/lib/content/types';

/** Experience, skills and education for the About page. Newest first. */
export const experience: Role[] = [
  {
    company: { en: 'PITON Technology' },
    url: 'https://piton.com.tr',
    title: { en: 'Front-end developer', tr: 'Front-end geliştirici' },
    location: { en: 'Eskişehir, Türkiye' },
    type: 'full-time',
    start: '2023-01',
    summary: {
      en: 'Front-end architecture and refactoring for two production platforms.',
      tr: 'İki canlı platformun front-end mimarisi ve yeniden yapılandırılması.',
    },
    highlights: {
      en: [
        'Led the front-end refactoring of two production platforms with modern React rendering patterns and Next.js dynamic imports, cutting page load times by up to 70%',
        'Built a shared component library on clean architecture principles, reducing production bugs and hotfixes',
        'Mentored junior developers and interns, and introduced a structured code review process',
      ],
      tr: [
        'İki canlı platformun front-end’ini modern React render desenleri ve Next.js dinamik import’larıyla yeniden yapılandırdım; sayfa yükleme süreleri %70’e varan oranda kısaldı',
        'Clean architecture ilkelerine dayanan ortak bir bileşen kütüphanesi kurdum; canlıdaki hataları ve hotfix’leri azalttım',
        'Junior geliştiricilere ve stajyerlere mentorluk yaptım, yapılandırılmış bir kod inceleme süreci başlattım',
      ],
    },
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Material UI',
      'Chakra UI',
      'Zustand',
      'React Query',
    ],
  },
  {
    company: { en: 'Freelance', tr: 'Serbest' },
    title: { en: 'Front-end web developer', tr: 'Front-end web geliştirici' },
    location: { en: 'Isparta, Türkiye' },
    type: 'contract',
    start: '2021-12',
    end: '2023-01',
    summary: {
      en: 'Responsive websites for 7+ independent clients, built and maintained.',
      tr: '7’den fazla bağımsız müşteri için responsive web siteleri; geliştirme ve bakım.',
    },
    highlights: {
      en: [
        'Built and maintained responsive websites for 7+ clients, from the first layout to launch',
        'Worked directly with each client through revisions on layout, accessibility and SEO',
      ],
      tr: [
        '7’den fazla müşteri için ilk taslaktan yayına kadar responsive web siteleri geliştirip bakımını yaptım',
        'Her müşteriyle yerleşim, erişilebilirlik ve SEO üzerine revizyonlarda doğrudan çalıştım',
      ],
    },
    stack: ['React', 'jQuery', 'Bootstrap', 'MongoDB', 'Node.js', 'Figma'],
  },
];

export const skills: SkillGroup[] = [
  {
    name: { en: 'Languages', tr: 'Diller' },
    items: {
      en: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Python'],
    },
  },
  {
    name: { en: 'Front-end' },
    items: {
      en: [
        'React',
        'Next.js',
        'Svelte',
        'SvelteKit',
        'Tailwind CSS',
        'shadcn/ui',
        'TanStack Query',
        'Zustand',
        'React Hook Form',
        'Zod',
        'i18n (RTL support)',
      ],
      tr: [
        'React',
        'Next.js',
        'Svelte',
        'SvelteKit',
        'Tailwind CSS',
        'shadcn/ui',
        'TanStack Query',
        'Zustand',
        'React Hook Form',
        'Zod',
        'i18n (RTL desteği)',
      ],
    },
  },
  {
    name: { en: 'Back-end & APIs', tr: 'Back-end ve API’ler' },
    items: {
      en: [
        'Node.js',
        'Express',
        'NestJS',
        'REST APIs',
        'GraphQL',
        'Next.js API Routes (BFF)',
        'WebSocket',
        'SignalR',
        'MQTT',
        'Server-Sent Events',
        'Token-based authentication',
      ],
      tr: [
        'Node.js',
        'Express',
        'NestJS',
        'REST API’ler',
        'GraphQL',
        'Next.js API Routes (BFF)',
        'WebSocket',
        'SignalR',
        'MQTT',
        'Server-Sent Events',
        'Token tabanlı kimlik doğrulama',
      ],
    },
  },
  {
    name: { en: 'Databases & BaaS', tr: 'Veritabanları ve BaaS' },
    items: { en: ['MongoDB', 'Firebase', 'Supabase'] },
  },
  {
    name: { en: 'GIS & transportation', tr: 'CBS ve ulaşım' },
    items: {
      en: [
        'OpenLayers',
        'MapLibre GL',
        'GeoJSON',
        'GTFS',
        'GBFS',
        'ITS',
        'Real-time vehicle tracking',
      ],
      tr: [
        'OpenLayers',
        'MapLibre GL',
        'GeoJSON',
        'GTFS',
        'GBFS',
        'ITS',
        'Gerçek zamanlı araç takibi',
      ],
    },
  },
  {
    name: { en: 'Testing & quality', tr: 'Test ve kalite' },
    items: {
      en: ['Vitest', 'Playwright', 'Unit testing', 'E2E testing', 'ESLint'],
      tr: ['Vitest', 'Playwright', 'Birim testi', 'Uçtan uca test', 'ESLint'],
    },
  },
  {
    name: { en: 'DevOps & tools', tr: 'DevOps ve araçlar' },
    items: {
      en: ['Git', 'Docker', 'Jenkins (CI/CD)', 'Agile methodology'],
      tr: ['Git', 'Docker', 'Jenkins (CI/CD)', 'Agile metodolojisi'],
    },
  },
  {
    name: {
      en: 'AI-assisted development',
      tr: 'Yapay zekâ destekli geliştirme',
    },
    items: { en: ['Claude Code', 'OpenAI Codex', 'Cursor'] },
  },
  {
    name: { en: 'Practices', tr: 'Pratikler' },
    items: {
      en: [
        'Clean architecture',
        'Performance optimization',
        'Accessibility',
        'Responsive design',
        'Multi-tenant SaaS',
        'Code review',
        'Mentoring',
      ],
      tr: [
        'Clean architecture',
        'Performans optimizasyonu',
        'Erişilebilirlik',
        'Responsive tasarım',
        'Multi-tenant SaaS',
        'Kod inceleme',
        'Mentorluk',
      ],
    },
  },
];

export const education: Education[] = [
  {
    school: {
      en: 'Süleyman Demirel University',
      tr: 'Süleyman Demirel Üniversitesi',
    },
    degree: { en: 'B.Sc.', tr: 'Lisans' },
    field: { en: 'Computer Engineering', tr: 'Bilgisayar Mühendisliği' },
    location: { en: 'Isparta, Türkiye' },
    start: '2018-09',
    end: '2022-10',
    gpa: { en: '3.28 / 4.00', tr: '3,28 / 4,00' },
    notes: {
      en: [
        'Graduated with an honor certificate',
        'Core team member of Google Developer Student Clubs',
        'Led technical workshops and coding sessions',
        'Took part in hackathons and coding competitions',
      ],
      tr: [
        'Onur belgesiyle mezun oldum',
        'Google Developer Student Clubs çekirdek ekibindeydim',
        'Teknik atölyeler ve kodlama oturumları yürüttüm',
        'Hackathon’lara ve kodlama yarışmalarına katıldım',
      ],
    },
  },
];
