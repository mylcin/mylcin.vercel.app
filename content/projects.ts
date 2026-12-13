import type { Project } from '@/lib/content/types';

/**
 * Oldest first, and listed in this order everywhere: add new projects at the
 * end. Only `slug`, `title`, `tagline`, `category`, `status` and `stack` are
 * required — the detail page renders whichever of the optional sections exist,
 * so a project can start small and grow a story later.
 */
export const projects: Project[] = [
  {
    slug: 'skycast',
    title: { en: 'skycast' },
    tagline: {
      en: 'Weather in the terminal: ASCII art, color-coded temperatures, forecasts and comparisons.',
      tr: 'Terminalde hava durumu: ASCII çizimler, renk kodlu sıcaklıklar, tahminler ve karşılaştırmalar.',
    },
    category: 'cli',
    status: 'live',
    year: 2026,
    featured: true,
    summary: {
      en: 'A command-line weather app for any place on Earth. “skycast Istanbul” shows the current weather with ASCII art; forecast, hourly and compare add up to 16 days, hourly sparklines and cities side by side. No API key: the data comes from Open-Meteo.',
      tr: 'Dünyanın her yeri için bir komut satırı hava durumu uygulaması. “skycast Istanbul” anlık durumu ASCII çizimle gösteriyor; forecast, hourly ve compare ile 16 güne kadar tahmin, saatlik sparkline grafikler ve yan yana şehirler geliyor. API anahtarı gerekmiyor: veri Open-Meteo’dan.',
    },
    why: {
      en: 'Most weather CLIs are a curl one-liner or a thin API wrapper. I wanted one built like a product: output that stays readable at 30 columns and in a pipe, errors that say what to do next, and a test suite that proves it.',
      tr: 'Çoğu hava durumu CLI’ı tek satırlık bir curl ya da ince bir API sarmalayıcı. Ben ürün gibi yapılmış bir tane istedim: 30 sütunda da pipe’ta da okunabilen çıktı, ne yapılacağını söyleyen hata mesajları ve bunu kanıtlayan bir test paketi.',
    },
    role: {
      en: 'All of it — design, code, tests, CI and the npm release.',
      tr: 'Hepsi — tasarım, kod, testler, CI ve npm yayını.',
    },
    highlights: {
      en: [
        'Any place on Earth; asks only when a name is truly ambiguous',
        'English and Turkish, metric and imperial, picked from the system locale',
        'Versioned --json output and meaningful exit codes for scripts',
        'Works offline from a cache, with a clear warning',
        'Shell completion for bash, zsh and fish',
        'One bundled file with zero runtime dependencies',
      ],
      tr: [
        'Dünyanın her yeri; yalnızca ad gerçekten belirsizse soruyor',
        'Sistem diline göre seçilen İngilizce ve Türkçe, metrik ve imperial birimler',
        'Betikler için sürümlü --json çıktısı ve anlamlı çıkış kodları',
        'Önbellekten çevrimdışı çalışma, açık bir uyarıyla',
        'bash, zsh ve fish için kabuk tamamlama',
        'Çalışma zamanı bağımlılığı olmayan tek bir paket dosyası',
      ],
    },
    decisions: [
      {
        title: {
          en: 'Providers behind an interface',
          tr: 'Sağlayıcılar bir arayüzün arkasında',
        },
        body: {
          en: 'API responses are validated with Zod and mapped to domain models at the edge. Commands and renderers never see Open-Meteo, so another weather API is one new provider away.',
          tr: 'API yanıtları sınırda Zod ile doğrulanıp alan modellerine dönüştürülüyor. Komutlar ve görünümler Open-Meteo’yu hiç görmüyor; başka bir hava durumu API’si tek bir yeni sağlayıcı uzaklıkta.',
        },
      },
      {
        title: {
          en: 'Layouts that degrade, not overflow',
          tr: 'Taşmayan, kademeli daralan görünümler',
        },
        body: {
          en: 'Tables drop their least important columns first and every view is tested down to 30 columns. Colors fall back from truecolor to 256 and 16, and disappear in pipes or with NO_COLOR.',
          tr: 'Tablolar önce en önemsiz sütunlarını bırakıyor ve her görünüm 30 sütuna kadar test ediliyor. Renkler truecolor’dan 256 ve 16 renge düşüyor; pipe’ta ya da NO_COLOR ile tamamen kayboluyor.',
        },
      },
      {
        title: {
          en: 'Tested against real responses',
          tr: 'Gerçek yanıtlarla test',
        },
        body: {
          en: 'Over 400 tests run on recorded API responses: snapshot views, a layout sweep from 30 to 160 columns and end-to-end runs of the built CLI, on Linux, macOS and Windows with Node 20, 22 and 24.',
          tr: '400’ü aşkın test kaydedilmiş gerçek API yanıtları üzerinde çalışıyor: görünüm snapshot’ları, 30’dan 160 sütuna genişlik taraması ve derlenmiş CLI’ın uçtan uca çalıştırılması; Linux, macOS ve Windows’ta Node 20, 22 ve 24 ile.',
        },
      },
    ],
    stack: [
      'Node.js',
      'TypeScript',
      'Commander.js',
      'Zod',
      'Vitest',
      'Open-Meteo',
    ],
    links: {
      package: 'https://www.npmjs.com/package/skycast',
      source: 'https://github.com/mylcin/skycast',
    },
    cover: {
      src: {
        en: '/work/skycast-now.svg',
        tr: '/work/skycast-now-tr.svg',
      },
      alt: {
        en: 'skycast now Istanbul in a terminal: an ASCII cloud next to the current temperature, wind, humidity, today’s range and sun times',
        tr: 'Terminalde skycast now İstanbul: ASCII bir bulutun yanında anlık sıcaklık, rüzgâr, nem, günün en düşük ve en yüksek değerleri ile gün doğumu ve batımı',
      },
      width: 750,
      height: 334,
    },
  },
];
