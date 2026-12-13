'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { localeMeta, locales, localizePath } from '@/i18n/config';
import { rememberLocale, urlInLocale, useI18n } from '@/i18n/client';
import { format } from '@/i18n/format';
import { cx } from '@/lib/cx';
import { scramble, useScrambleText } from '@/lib/scramble';

/**
 * `lang EN`: one link to the other language. Clicked, the code scrambles and
 * settles on the new one, then the page follows.
 */
export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  // Scrambled by hand on click; kept in step however else the locale changes.
  const codeRef = useScrambleText<HTMLSpanElement>(localeMeta[locale].short);
  const next = locales.find(l => l !== locale) ?? locale;

  return (
    <Link
      href={localizePath(pathname, next)}
      hrefLang={next}
      aria-label={format(t.controls.switchLanguage, {
        language: t.languageNames[next],
      })}
      title={format(t.controls.switchLanguage, {
        language: t.languageNames[next],
      })}
      onClick={event => {
        rememberLocale(next);
        const plainClick =
          event.button === 0 &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey;
        if (!plainClick || !codeRef.current) return;
        event.preventDefault();
        // The href can't know the query or hash without making every page
        // dynamic; urlInLocale adds them on the way out.
        const url = urlInLocale(next);
        router.prefetch(url);
        scramble(codeRef.current, localeMeta[next].short, {
          lead: 140,
          stagger: 130,
          onDone: () => router.push(url),
        });
      }}
      className={cx('chip', className)}
    >
      <span aria-hidden="true">lang</span>
      <span ref={codeRef} aria-hidden="true" className="chip-value">
        {localeMeta[locale].short}
      </span>
    </Link>
  );
}
