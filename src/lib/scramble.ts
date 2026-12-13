import { useEffect, useRef } from 'react';

/**
 * Letters that cycle through noise before they settle, for the language
 * switch, the console's title and the footer's email. Written straight to the
 * element, so React never re-renders mid-effect.
 */

const NOISE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@$/<>*+=01';

export function prefersReducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** `text` as noise of the same length, but for the characters in `keep`. */
export function noiseFor(text: string, keep = ' ', glyphs = NOISE): string {
  return [...text]
    .map((char, i) =>
      keep.includes(char) ? char : glyphs[(i * 7 + text.length) % glyphs.length]
    )
    .join('');
}

/**
 * Cycles `element`'s letters through noise (from `glyphs`), settling one by
 * one on `to`. Characters in `keep` hold still throughout.
 */
export function scramble(
  element: HTMLElement,
  to: string,
  {
    lead = 120,
    stagger = 110,
    step = 38,
    keep = ' ',
    glyphs = NOISE,
    onDone = () => {},
  } = {}
): () => void {
  if (prefersReducedMotion()) {
    element.textContent = to;
    onDone();
    return () => {};
  }
  const start = performance.now();
  let frame = 0;
  const tick = (now: number) => {
    const elapsed = now - start;
    let text = '';
    let settled = true;
    for (let i = 0; i < to.length; i++) {
      if (elapsed >= lead + i * stagger || keep.includes(to[i])) {
        text += to[i];
      } else {
        settled = false;
        text += glyphs[Math.floor(elapsed / step + i * 7) % glyphs.length];
      }
    }
    element.textContent = text;
    if (settled) onDone();
    else frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}

/**
 * Keeps an element's text in step with `text` once an effect may have written
 * to it directly (React's own text node may be detached by then). With
 * `animate`, a change scrambles from the old text to the new.
 */
export function useScrambleText<T extends HTMLElement>(
  text: string,
  { animate = false, stagger = 40 } = {}
) {
  const ref = useRef<T>(null);
  const shown = useRef(text);
  useEffect(() => {
    const element = ref.current;
    if (!element || shown.current === text) return;
    const from = shown.current;
    shown.current = text;
    if (!animate) {
      element.textContent = text;
      return;
    }
    element.textContent = from;
    return scramble(element, text, { lead: 40, stagger });
  }, [text, animate, stagger]);
  return ref;
}
