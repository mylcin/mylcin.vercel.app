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
      en: 'Weather for your terminal, status bar and AI assistant: moving ASCII skies, forecasts and air quality.',
      tr: 'Terminal, durum çubuğu ve yapay zekâ asistanı için hava durumu: hareketli ASCII gökyüzü, tahminler ve hava kalitesi.',
    },
    category: 'cli',
    status: 'live',
    year: 2026,
    featured: true,
    summary: {
      en: 'A weather CLI for any place on Earth: “npx skycast Istanbul” and that’s it. The current weather comes with a small pixel sky drawn from the readings, which plays for a moment when the weather is new: rain leaning with the wind, snow settling, the moon in its phase. Daily and hourly forecasts, air quality and pollen, a wttr.in-style status-bar line and an MCP server for AI assistants come with it. No API key: the data comes from Open-Meteo, and the last answer is kept for when the network is down.',
      tr: 'Dünyanın her yeri için bir hava durumu CLI’ı: “npx skycast Istanbul” yazman yeterli. Anlık durumun yanında değerlerden çizilen ve hava değiştiğinde bir an hareketlenen küçük bir piksel gökyüzü var: rüzgârla eğilen yağmur, yere çöken kar, evresindeki ay. Günlük ve saatlik tahminler, hava kalitesi ve polen, wttr.in tarzı bir durum çubuğu satırı ve yapay zekâ asistanları için bir MCP sunucusu da içinde. API anahtarı gerekmiyor: veri Open-Meteo’dan geliyor ve ağ yokken son yanıt önbellekten gösteriliyor.',
    },
    why: {
      en: 'Most weather CLIs are a curl one-liner or a thin API wrapper. I wanted one built like a product: output that stays readable in a narrow window and in a pipe, errors that say what to do next, and a test suite that proves it.',
      tr: 'Çoğu hava durumu CLI’ı tek satırlık bir curl ya da ince bir API sarmalayıcı. Ben ürün gibi yapılmış bir tane istedim: dar bir pencerede de pipe’ta da okunabilen çıktı, ne yapılacağını söyleyen hata mesajları ve bunu kanıtlayan bir test paketi.',
    },
    role: {
      en: 'All of it — design, code, tests, CI and the npm releases.',
      tr: 'Hepsi — tasarım, kod, testler, CI ve npm yayınları.',
    },
    highlights: {
      en: [
        'A sky drawn from the readings that plays for a moment when the weather is new, rain, snow, fog and lightning included; skycast live fills the terminal with it',
        'Air quality and pollen, and a line when the next hours bring rain, strong gusts or a much warmer or colder day',
        'An MCP server with six read-only weather tools for Claude, Cursor, VS Code and others',
        'A status-bar line in wttr.in’s % codes, answered from the cache at once',
        'A light theme for light terminals, keeping text at 4.5:1 contrast',
        'With no place given, the city your time zone is named after, with no IP lookup',
        'English and Turkish throughout, versioned --json output and shell completion',
        'One bundled file with no runtime dependencies, and no telemetry',
      ],
      tr: [
        'Değerlerden çizilen ve hava değiştiğinde bir an hareketlenen gökyüzü: yağmur, kar, sis ve şimşek dahil; skycast live terminali onunla dolduruyor',
        'Hava kalitesi ve polen; önümüzdeki saatler yağmur, sert rüzgâr ya da çok daha sıcak veya soğuk bir gün getirirse tek satırlık bir not',
        'Claude, Cursor, VS Code ve diğerleri için altı salt okunur hava durumu aracı sunan bir MCP sunucusu',
        'wttr.in’in % kodlarıyla durum çubuğu satırı; önbellekten anında yanıt veriyor',
        'Açık arka planlı terminaller için metni 4.5:1 kontrastta tutan açık tema',
        'Yer verilmezse IP sorgusu yapmadan saat diliminin adını aldığı şehir',
        'Baştan sona İngilizce ve Türkçe, sürümlü --json çıktısı ve kabuk tamamlama',
        'Çalışma zamanı bağımlılığı olmayan tek bir paket dosyası; telemetri yok',
      ],
    },
    decisions: [
      {
        title: {
          en: 'Layers kept apart by lint rules',
          tr: 'Katmanları lint kuralları ayırıyor',
        },
        body: {
          en: 'The core knows nothing about the CLI, HTTP or Open-Meteo; renderers never fetch and providers never render, and ESLint import rules enforce it. API answers are validated with Zod at the edge, so another weather service is two interfaces away.',
          tr: 'Çekirdek CLI’dan, HTTP’den ya da Open-Meteo’dan habersiz; görünümler veri çekmiyor, sağlayıcılar görünüm üretmiyor ve bunu ESLint import kuralları zorunlu kılıyor. API yanıtları sınırda Zod ile doğrulanıyor; başka bir hava durumu servisi iki arayüz uzaklıkta.',
        },
      },
      {
        title: {
          en: 'Layouts that degrade, not overflow',
          tr: 'Taşmayan, kademeli daralan görünümler',
        },
        body: {
          en: 'Tables drop their least important columns first and every view fits a 30-column terminal. Colors fall back from truecolor to 256 and 16, and disappear in pipes or with NO_COLOR.',
          tr: 'Tablolar önce en önemsiz sütunlarını bırakıyor ve her görünüm 30 sütunluk bir terminale sığıyor. Renkler truecolor’dan 256 ve 16 renge düşüyor; pipe’ta ya da NO_COLOR ile tamamen kayboluyor.',
        },
      },
      {
        title: {
          en: 'Tested against real responses',
          tr: 'Gerçek yanıtlarla test',
        },
        body: {
          en: 'Over 800 tests run on recorded Open-Meteo responses: snapshot views, a layout sweep from 24 to 160 columns, and end-to-end runs of the built CLI and its MCP server, on Linux, macOS and Windows with Node 22, 24 and 26.',
          tr: '800’ü aşkın test kaydedilmiş gerçek Open-Meteo yanıtları üzerinde çalışıyor: görünüm snapshot’ları, 24’ten 160 sütuna genişlik taraması ve derlenmiş CLI’ın ve MCP sunucusunun uçtan uca çalıştırılması; Linux, macOS ve Windows’ta Node 22, 24 ve 26 ile.',
        },
      },
    ],
    stack: [
      'Node.js',
      'TypeScript',
      'Commander.js',
      'Zod',
      'MCP SDK',
      'Vitest',
      'msw',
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
        en: 'skycast now Istanbul at sunset: a pixel sky with orange clouds and the setting sun next to the current temperature, wind, humidity, UV, air quality, today’s range and sun times',
        tr: 'skycast now İstanbul --lang tr: yıldızlı, dolunaylı açık bir gece gökyüzü ve yanında anlık sıcaklık, rüzgâr, nem, hava kalitesi, günün aralığı ve gün doğumu-batımı saatleri',
      },
      width: 750,
      height: 374,
    },
  },
];
