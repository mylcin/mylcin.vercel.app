'use client';

import { useRef } from 'react';
import { PixelMoonIcon, PixelSunIcon } from '@/components/ui/icons';
import { useI18n } from '@/i18n/client';
import { cx } from '@/lib/cx';
import { prefersReducedMotion } from '@/lib/scramble';
import { useTheme } from '@/lib/theme';

/**
 * A switch, on for the dark theme. Flipped, its block jumps across with a
 * glitch, and the new theme sweeps down the page behind a scan line (a view
 * transition; see "Theme sweep" in globals.css). Where it sits follows
 * `data-theme` in CSS, so it's right before hydration too.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { t } = useI18n();
  const { theme, setPreference } = useTheme();
  const thumbRef = useRef<HTMLSpanElement>(null);

  function flip() {
    const next = theme === 'dark' ? 'light' : 'dark';
    const thumb = thumbRef.current;
    if (thumb) {
      thumb.classList.remove('glitch');
      void thumb.offsetWidth; // restart the animation
      thumb.classList.add('glitch');
    }
    if (!document.startViewTransition || prefersReducedMotion()) {
      setPreference(next);
      return;
    }
    const root = document.documentElement;
    root.classList.add('theme-sweep');
    const transition = document.startViewTransition(() => {
      setPreference(next);
      const scan = document.createElement('div');
      scan.className = 'scan-line';
      document.body.append(scan);
      setTimeout(() => scan.remove(), 1000);
    });
    transition.finished.finally(() => root.classList.remove('theme-sweep'));
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme ? theme === 'dark' : undefined}
      aria-label={t.controls.darkTheme}
      title={t.controls.darkTheme}
      onClick={flip}
      data-testid="theme-toggle"
      data-theme-state={theme ?? undefined}
      className={cx('theme-switch', className)}
    >
      <PixelSunIcon className="theme-switch-sun" />
      <PixelMoonIcon className="theme-switch-moon" />
      <span ref={thumbRef} aria-hidden="true" className="theme-switch-thumb" />
    </button>
  );
}
