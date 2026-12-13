'use client';

import { createContext, use, useLayoutEffect, useRef } from 'react';
import { cx } from '@/lib/cx';
import { prefersReducedMotion } from '@/lib/scramble';

/**
 * Building blocks for command output. Kept deliberately small: text styles,
 * clickable commands, rows and links. Every command renders with these, so
 * all output shares one look.
 */

interface ConsoleActions {
  /** Runs a command as if typed (echoed in the scrollback). */
  run(command: string): void;
  /** Puts text in the prompt for the visitor to finish. */
  fill(text: string): void;
}

export const ConsoleActionsContext = createContext<ConsoleActions | null>(null);

export function Line({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return <div className={cx('min-h-[1lh]', className)}>{children}</div>;
}

export function Gap() {
  return <div aria-hidden="true" className="h-[1lh]" />;
}

export function Muted({ children }: { children: React.ReactNode }) {
  return <span className="text-muted">{children}</span>;
}

export function Strong({ children }: { children: React.ReactNode }) {
  return <span className="font-semibold text-fg">{children}</span>;
}

export function ErrorText({ children }: { children: React.ReactNode }) {
  return <span className="text-err">{children}</span>;
}

/** A command you can click. `run` executes it; `fill` only types it. */
export function Cmd({
  run,
  fill,
  className,
  children,
}: {
  run?: string;
  fill?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const actions = use(ConsoleActionsContext);
  const command = run ?? fill ?? '';
  return (
    <button
      type="button"
      onClick={() => (run ? actions?.run(run) : actions?.fill(command))}
      data-command={command}
      className={cx(
        'cursor-pointer rounded-sm text-left underline decoration-line-strong decoration-dotted underline-offset-4 transition-colors duration-(--dur-fast) hover:text-accent-ink hover:decoration-current',
        className
      )}
    >
      {children ?? command}
    </button>
  );
}

export function Ext({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel="noreferrer"
      className="underline decoration-line-strong underline-offset-4 transition-colors duration-(--dur-fast) hover:text-accent-ink hover:decoration-current"
    >
      {children}
    </a>
  );
}

/**
 * Aligned columns on wider screens; on phones each row wraps as a sentence,
 * because a three-column terminal table doesn't fit 360px.
 */
export function Rows({
  rows,
  className,
}: {
  rows: React.ReactNode[][];
  className?: string;
}) {
  const columns = Math.max(...rows.map(row => row.length), 1);
  return (
    <div
      className={cx('grid gap-y-1 sm:gap-x-6', className)}
      style={{
        gridTemplateColumns: `repeat(${columns - 1}, max-content) minmax(0, 1fr)`,
      }}
    >
      {rows.map((row, i) => (
        <div
          key={i}
          className="col-span-full flex flex-wrap gap-x-3 sm:contents"
        >
          {row.map((cell, j) => (
            <div
              key={j}
              className={cx(
                'min-w-0',
                j === row.length - 1 && 'sm:col-start-auto'
              )}
            >
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Measures a printout and starts it printing (see <Printout>). Inside a
 * `[data-print-scroller]`, the scroller follows the print down, as a terminal
 * scrolls while text arrives, and ends at the bottom.
 */
function startPrinting(element: HTMLElement, delay: number) {
  const lineHeight = parseFloat(getComputedStyle(element).lineHeight) || 24;
  const lines = Math.max(1, Math.round(element.offsetHeight / lineHeight));
  const chars = Math.max(1, (element.textContent ?? '').length);
  const oneLine = lines === 1;
  const duration = oneLine
    ? Math.min(60 + chars * 12, 420)
    : Math.min(80 + lines * 24, 700);

  const style = element.style;
  style.setProperty('--print-delay', `${delay}ms`);
  style.setProperty('--print', `${duration}ms`);
  style.setProperty('--steps', String(oneLine ? Math.min(chars, 48) : lines));
  element.classList.add(oneLine ? 'printing-line' : 'printing');

  const scroller = element.closest<HTMLElement>('[data-print-scroller]');
  if (!scroller) return;
  const begin = performance.now() + delay;
  const end = begin + (prefersReducedMotion() ? 0 : duration);
  const follow = (now: number) => {
    const progress = Math.min(
      1,
      Math.max(0, (now - begin) / (end - begin || 1))
    );
    const top =
      element.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top +
      scroller.scrollTop;
    // The printed part, and a line below it for the prompt.
    const printed = top + element.offsetHeight * progress + lineHeight * 2;
    const target =
      now >= end ? scroller.scrollHeight : printed - scroller.clientHeight;
    if (target > scroller.scrollTop) scroller.scrollTop = target;
    if (now < end) requestAnimationFrame(follow);
  };
  requestAnimationFrame(follow);
}

/**
 * Prints its children in as an old terminal would: line by line behind a
 * scan bar, or a letter at a time behind a block cursor when it's one line,
 * the new text glowing as it lands. Animates once, when mounted; the styles
 * are `.printout` in globals.css.
 */
export function Printout({
  delay = 0,
  className,
  children,
}: {
  /** Milliseconds to wait, hidden, before printing. */
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Before paint, so nothing shows unprinted first. Inside a dialog that is
  // only about to open there is nothing to measure yet: try again on the
  // next frame, still before it paints.
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (element.offsetHeight > 0) {
      startPrinting(element, delay);
      return;
    }
    const frame = requestAnimationFrame(() => {
      if (element.offsetHeight > 0) startPrinting(element, delay);
    });
    return () => cancelAnimationFrame(frame);
  }, [delay]);

  return (
    <div ref={ref} className={cx('printout', className)}>
      {children}
    </div>
  );
}
