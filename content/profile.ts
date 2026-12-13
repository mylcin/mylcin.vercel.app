import type { Profile } from '@/lib/content/types';

export const profile: Profile = {
  name: 'Mustafa Yalçın',
  /**
   * Shown in the console prompt (`visitor@mustafa`) and `neofetch`.
   */
  handle: 'mustafa',
  role: {
    en: 'Front-end software developer',
    tr: 'Front-end yazılım geliştirici',
  },
  email: 'mustafa00yalcin@gmail.com',
  location: {
    city: 'Eskişehir',
    country: { en: 'Türkiye' },
    timeZone: 'Europe/Istanbul',
  },

  description: {
    en: 'Front-end developer in Eskişehir, shipping fast React and Next.js apps at PITON Technology.',
    tr: 'Eskişehir’de front-end geliştirici; PITON Technology’de hızlı React ve Next.js uygulamaları geliştiriyor.',
  },

  intro: {
    en: [
      'Front-end developer in Eskişehir, shipping fast React and Next.js apps at PITON Technology. After studying Computer Engineering at SDÜ and doing some freelance work, I finally crossed over to the corporate side. Currently obsessed with clean UI and keeping bundle sizes small.',
    ],
    tr: [
      'Eskişehir’de front-end geliştiriciyim; PITON Technology’de hızlı React ve Next.js uygulamaları geliştiriyorum. SDÜ’de Bilgisayar Mühendisliği okuyup bir süre serbest çalıştıktan sonra sonunda kurumsal tarafa geçtim. Şu sıralar temiz arayüzlere ve bundle boyutlarını küçük tutmaya kafayı takmış durumdayım.',
    ],
  },

  about: {
    en: [
      'I’m Mustafa, a front-end developer based in Eskişehir who has spent the last five years building web apps with React and Next.js. I graduated in Computer Engineering from Süleyman Demirel University, where I ran workshops with the Google Developer Student Clubs team. After graduating I freelanced for a year, and I’ve been at PITON Technology since 2023.',
    ],
    tr: [
      'Ben Mustafa; Eskişehir’de yaşayan ve beş yıldır React ve Next.js ile web uygulamaları geliştiren bir front-end geliştiriciyim. Süleyman Demirel Üniversitesi Bilgisayar Mühendisliği mezunuyum. Üniversitede Google Developer Student Clubs ekibinde atölyeler düzenledim, mezuniyet sonrası bir yıl freelance çalıştım ve 2023’ten beri PITON Technology’deyim.',
    ],
  },

  stack: ['React', 'Next.js', 'TypeScript'],

  languages: {
    en: 'Turkish (native), English, German',
    tr: 'Türkçe (ana dil), İngilizce, Almanca',
  },
  hobbies: { en: 'books, video games', tr: 'kitaplar, video oyunları' },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@mylcin',
      href: 'https://github.com/mylcin',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'mustfylcin',
      href: 'https://linkedin.com/in/mustfylcin',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@mustfylcin',
      href: 'https://instagram.com/mustfylcin',
    },
  ],
};
