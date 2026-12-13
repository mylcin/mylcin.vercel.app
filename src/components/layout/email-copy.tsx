'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon } from '@/components/ui/icons';
import { noiseFor, prefersReducedMotion, scramble } from '@/lib/scramble';

/** Noise that still reads as an address: lowercase, with its @ and dots. */
const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789#%&$/*+=';
const KEEP = '@. ';

/**
 * The footer's email, encrypted until it scrolls into view, then decrypted a
 * letter at a time. Clicked, it copies itself and decrypts into "copied" for
 * a moment, then back. The address is in the markup as it is, for screen
 * readers and anyone without JavaScript.
 */
export function EmailCopy({
  email,
  copyLabel,
  copiedLabel,
}: {
  email: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const textRef = useRef<HTMLSpanElement>(null);
  const stop = useRef<() => void>(() => {});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [copied, setCopied] = useState(false);
  const width = Math.max(email.length, copiedLabel.length);

  function show(text: string) {
    const element = textRef.current;
    if (!element) return;
    stop.current();
    stop.current = scramble(element, text, {
      lead: 80,
      stagger: 34,
      glyphs: GLYPHS,
      keep: KEEP,
    });
  }

  // Encrypted until seen, decrypted once on the way in.
  useEffect(() => {
    const element = textRef.current;
    if (!element || prefersReducedMotion()) return;
    element.textContent = noiseFor(email, KEEP, GLYPHS);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        show(email);
      },
      { threshold: 0.6 }
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      stop.current();
      clearTimeout(timer.current);
    };
  }, [email]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // Clipboard blocked: the address is still there to select.
    }
    setCopied(true);
    show(copiedLabel.toLocaleLowerCase());
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(false);
      show(email);
    }, 1800);
  }

  return (
    <button
      type="button"
      onClick={copy}
      data-testid="footer-email-copy"
      data-copied={copied || undefined}
      className="group inline-flex max-w-full items-center gap-2 text-left font-mono text-lg transition-colors duration-(--dur-fast) hover:text-accent-ink"
    >
      <span
        ref={textRef}
        aria-hidden="true"
        style={{ minWidth: `${width}ch` }}
        className="break-all"
      >
        {email}
      </span>
      <span className="sr-only">
        {email}, {copyLabel}
      </span>
      {copied ? (
        <CheckIcon className="shrink-0 text-accent-ink" />
      ) : (
        <CopyIcon className="shrink-0 text-muted group-hover:text-accent-ink" />
      )}
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ''}
      </span>
    </button>
  );
}
