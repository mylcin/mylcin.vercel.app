import { ImageResponse } from 'next/og';
import { defaultLocale, isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { format } from '@/i18n/format';
import { getProfile } from './content/site';
import { SITE_URL } from './site';

/**
 * Open Graph cards in the site's dark terminal style. Fonts are fetched from
 * Google Fonts at build time, subset to the exact characters used; if that
 * fails (offline build), Satori's bundled font is used instead.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

// Hex equivalents of the dark theme tokens (Satori doesn't read CSS variables).
const colors = {
  bg: '#0b110f',
  fg: '#e1eae5',
  muted: '#a2aea8',
  faint: '#697570',
  line: '#28302d',
  dot: '#1a221f',
  accent: '#68e099',
};

async function loadFont(family: string, weight: number, text: string) {
  const query = `family=${family.replace(/ /g, '+')}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await fetch(`https://fonts.googleapis.com/css2?${query}`).then(
    r => r.text()
  );
  const url = css.match(
    /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/
  )?.[1];
  if (!url) throw new Error(`No font file for ${family}`);
  return fetch(url).then(r => r.arrayBuffer());
}

export async function ogImage({
  eyebrow,
  title,
  subtitle,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  footer: string;
}) {
  const monoText = `${title}${eyebrow}${footer}/`;
  const sansText = subtitle ?? '';

  let fonts: { name: string; data: ArrayBuffer; weight: 400 | 700 }[] = [];
  try {
    fonts = [
      {
        name: 'Kode Mono',
        data: await loadFont('Kode Mono', 700, monoText),
        weight: 700,
      },
      ...(sansText
        ? [
            {
              name: 'Archivo',
              data: await loadFont('Archivo', 400, sansText),
              weight: 400 as const,
            },
          ]
        : []),
    ];
  } catch {
    fonts = [];
  }

  const titleSize = title.length > 48 ? 52 : title.length > 28 ? 64 : 80;
  const clampedSubtitle =
    subtitle && subtitle.length > 140
      ? `${subtitle.slice(0, 137).trimEnd()}…`
      : subtitle;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: colors.bg,
        backgroundImage: `radial-gradient(${colors.dot} 2px, transparent 2px)`,
        backgroundSize: '32px 32px',
        color: colors.fg,
        padding: '56px 72px',
        fontFamily: 'Kode Mono',
      }}
    >
      <div style={{ display: 'flex', fontSize: 24, color: colors.muted }}>
        <span style={{ color: colors.accent, marginRight: 16 }}>{'//'}</span>
        <span>{eyebrow}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            fontWeight: 700,
            fontSize: titleSize,
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
          }}
        >
          <span>{title}</span>
          <div
            style={{
              width: titleSize * 0.5,
              height: titleSize * 0.82,
              marginLeft: titleSize * 0.15,
              marginBottom: titleSize * 0.1,
              background: colors.accent,
            }}
          />
        </div>
        {clampedSubtitle && (
          <div
            style={{
              marginTop: 28,
              fontFamily: 'Archivo',
              fontSize: 32,
              lineHeight: 1.35,
              color: colors.muted,
              maxWidth: 980,
            }}
          >
            {clampedSubtitle}
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `2px solid ${colors.line}`,
          paddingTop: 24,
          fontSize: 22,
          color: colors.faint,
        }}
      >
        <span>{footer}</span>
        <div style={{ width: 96, height: 10, background: colors.accent }} />
      </div>
    </div>,
    { ...ogSize, fonts }
  );
}

export const ogHost = SITE_URL.replace(/^https?:\/\//, '');

/** The image's alt text: the author's name (the card itself says the rest). */
export const ogAlt = getProfile(defaultLocale).name;

export function localeParams() {
  return locales.map(locale => ({ locale }));
}

/** Default export for a section's opengraph-image.tsx (work, blog, about). */
export function sectionOgImage(section: 'work' | 'blog' | 'about') {
  return async function Image({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }) {
    const { locale: raw } = await params;
    const locale = isLocale(raw) ? raw : defaultLocale;
    const t = getDictionary(locale);
    const { name } = getProfile(locale);
    const copy = {
      work: {
        title: t.work.title,
        subtitle: format(t.meta.workDescription, { name }),
      },
      blog: { title: t.blog.title, subtitle: t.meta.blogDescription },
      about: {
        title: t.about.title,
        subtitle: format(t.meta.aboutDescription, { name }),
      },
    }[section];
    return ogImage({ eyebrow: name, ...copy, footer: `${ogHost}/${section}` });
  };
}
