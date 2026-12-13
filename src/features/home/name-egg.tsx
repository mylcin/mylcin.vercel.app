'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, scramble } from '@/lib/scramble';

/** Hits on the lit letter it takes to bring the name down. */
const HITS = 5;
/** Longest the pieces may tumble before they're made to rest. */
const FALL_MS = 3200;
/** How long they lie on the floor before the name reboots. */
const REST_MS = 1300;

/** The crush before the burst, and the spring back to shape after it. */
const SQUASH_MS = 110;
const RECOVER_MS = 260;

/** Pixels per second squared, and the floor's give. */
const GRAVITY = 2600;
const BOUNCE = 0.38;
/** Kept clear of the viewport's edges. */
const MARGIN = 10;

type Phase = 'idle' | 'down' | 'rebooting';

interface Piece {
  element: HTMLElement;
  /** Where its centre starts, and its size, in the viewport. */
  cx: number;
  cy: number;
  w: number;
  h: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  /** Its squash: wider and flatter while crushed, springing back after. */
  sx: number;
  sy: number;
  /** The kick it gets when the crush lets go. */
  kick: { vx: number; vy: number; spin: number };
  launched: boolean;
  resting: boolean;
}

const random = (min: number, max: number) => min + Math.random() * (max - min);

const easeIn = (t: number) => t * t;
const easeOut = (t: number) => 1 - (1 - t) ** 3;
/** Overshoots 1 a little before it settles there. */
const easeOutBack = (t: number) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;

const pickOne = <T,>(items: T[]): T | null =>
  items[Math.floor(Math.random() * items.length)] ?? null;

/**
 * Cancels the animations this file started on `element`, leaving its CSS
 * ones alone (the cursor's blink would not come back otherwise).
 */
function stopEffects(element: HTMLElement) {
  element
    .getAnimations()
    .filter(animation => !(animation instanceof CSSAnimation))
    .forEach(animation => animation.cancel());
}

/** Half the height and width of a w×h box turned by `angle` degrees. */
function extents(w: number, h: number, angle: number) {
  const a = (angle * Math.PI) / 180;
  const cos = Math.abs(Math.cos(a));
  const sin = Math.abs(Math.sin(a));
  return { half: (h * cos + w * sin) / 2, side: (w * cos + h * sin) / 2 };
}

/** Squashed from its bottom edge, as if stamped on, then moved and turned. */
const transformOf = (piece: Piece) =>
  `translate(${piece.x}px, ${piece.y + ((1 - piece.sy) * piece.h) / 2}px) rotate(${piece.angle}deg) scale(${piece.sx}, ${piece.sy})`;

/**
 * Crushes `pieces` flat, kicks them up and steps them under gravity, bouncing
 * off the bottom of the viewport and its sides, until they all rest on the
 * floor (or time runs out), then calls `onSettled`. One loop from the first
 * frame to the last, so nothing jumps between the crush and the fall. Each
 * frame's id goes to `onFrame`, so it can be cancelled.
 */
function simulate(
  pieces: Piece[],
  onFrame: (id: number) => void,
  onSettled: () => void
) {
  const start = performance.now();
  let last = start;

  const step = (now: number) => {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    const elapsed = now - start;
    const floorY = window.innerHeight - MARGIN;
    const rightX = window.innerWidth - MARGIN;

    for (const piece of pieces) {
      if (elapsed < SQUASH_MS) {
        const k = easeIn(elapsed / SQUASH_MS);
        piece.sx = 1 + 0.3 * k;
        piece.sy = 1 - 0.8 * k;
        continue;
      }
      if (!piece.launched) {
        piece.launched = true;
        piece.vx = piece.kick.vx;
        piece.vy = piece.kick.vy;
        piece.spin = piece.kick.spin;
      }
      const back = Math.min(1, (elapsed - SQUASH_MS) / RECOVER_MS);
      piece.sx = 1.3 - 0.3 * easeOut(back);
      piece.sy = 0.2 + 0.8 * easeOutBack(back);

      if (!piece.resting) {
        piece.vy += GRAVITY * dt;
        piece.x += piece.vx * dt;
        piece.y += piece.vy * dt;
        piece.angle += piece.spin * dt;
      }

      const { half, side } = extents(piece.w, piece.h, piece.angle);
      const floor = floorY - piece.cy - half;
      const left = MARGIN - piece.cx + side;
      const right = rightX - piece.cx - side;

      if (piece.x < left || piece.x > right) {
        piece.x = Math.min(right, Math.max(left, piece.x));
        piece.vx *= -0.5;
      }

      if (!piece.resting && piece.y >= floor) {
        piece.y = floor;
        if (Math.abs(piece.vy) > 90) {
          piece.vy *= -BOUNCE;
          piece.vx *= 0.7;
          piece.spin *= 0.6;
        } else {
          // On the floor: slide to a stop and tip onto the nearest side.
          piece.vy = 0;
          piece.vx *= 0.86;
          piece.spin *= 0.8;
          const flat = Math.round(piece.angle / 90) * 90;
          piece.angle += (flat - piece.angle) * 0.18;
          if (Math.abs(piece.vx) < 4 && Math.abs(piece.angle - flat) < 0.5) {
            piece.resting = true;
            piece.angle = flat;
            piece.y = floorY - piece.cy - extents(piece.w, piece.h, flat).half;
          }
        }
      }
    }

    // Pieces on the floor push each other apart, so they lie side by side
    // instead of in a heap.
    for (let i = 0; i < pieces.length; i++) {
      for (let j = i + 1; j < pieces.length; j++) {
        const a = pieces[i]!;
        const b = pieces[j]!;
        const floorA = floorY - a.cy - extents(a.w, a.h, a.angle).half;
        const floorB = floorY - b.cy - extents(b.w, b.h, b.angle).half;
        if (a.y < floorA - 2 || b.y < floorB - 2) continue;
        const gap = b.cx + b.x - (a.cx + a.x);
        const reach =
          extents(a.w, a.h, a.angle).side + extents(b.w, b.h, b.angle).side;
        const overlap = reach - Math.abs(gap);
        if (overlap <= 0) continue;
        const push = (overlap / 2) * (gap < 0 ? -1 : 1);
        a.x -= push;
        b.x += push;
      }
    }

    for (const piece of pieces) {
      const { side } = extents(piece.w, piece.h, piece.angle);
      piece.x = Math.min(
        rightX - piece.cx - side,
        Math.max(MARGIN - piece.cx + side, piece.x)
      );
      piece.element.style.transform = transformOf(piece);
    }

    const settled = pieces.every(piece => piece.resting);
    if (!settled && elapsed < FALL_MS) onFrame(requestAnimationFrame(step));
    else onSettled();
  };

  onFrame(requestAnimationFrame(step));
}

/**
 * The home page's name, with an easter egg. One letter, picked at random, lights
 * up while the name is hovered; it stays the same letter until it's been dealt
 * with. Each hit squashes it and heats it from green to amber to red. The
 * fifth crushes the name flat and knocks it down: the letters and the cursor
 * pop up, fall through the page to the bottom of the screen, bounce and come to
 * rest on their sides. A moment later they fly home, and another letter waits.
 *
 * Screen readers get the name as plain text; the letters are decoration.
 */
export function NameEgg({
  name,
  rebooting,
}: {
  name: string;
  rebooting: string;
}) {
  const [target, setTarget] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [hits, setHits] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const rootRef = useRef<HTMLSpanElement>(null);
  const noteRef = useRef<HTMLSpanElement>(null);
  const lastTarget = useRef<number | null>(null);
  // Read when the name reboots, long after the render that set it.
  const pointerIn = useRef(false);
  const frame = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      timers.current.forEach(clearTimeout);
    },
    []
  );

  // Indices into `name` of the letters that can light up (not the space).
  const letters = [...name]
    .map((char, i) => (char === ' ' ? -1 : i))
    .filter(i => i >= 0);

  /** A new letter to light, never the one just knocked down. */
  function pickTarget() {
    const choices = letters.filter(i => i !== lastTarget.current);
    const pick = pickOne(choices);
    lastTarget.current = pick;
    return pick;
  }

  function enter() {
    pointerIn.current = true;
    setHovered(true);
    if (target === null && phase === 'idle') setTarget(pickTarget());
  }

  function hit(element: HTMLElement) {
    const next = hits + 1;
    setHits(next);
    if (next >= HITS) {
      knockDown();
      return;
    }
    if (!prefersReducedMotion()) {
      const strength = 1 + next * 0.08;
      element.animate(
        [
          { transform: 'none' },
          {
            transform: `translate(-2px, 2px) scale(${strength * 1.2}, ${0.7 / strength})`,
          },
          {
            transform: `translate(2px, -2px) scale(${0.9 / strength}, ${strength * 1.12})`,
          },
          { transform: 'none' },
        ],
        { duration: 280, easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)' }
      );
    }
  }

  function pieceElements() {
    return [
      ...(rootRef.current?.querySelectorAll<HTMLElement>('[data-piece]') ?? []),
    ];
  }

  function knockDown() {
    setPhase('down');
    const elements = pieceElements();
    if (noteRef.current) scramble(noteRef.current, rebooting, { stagger: 28 });

    if (prefersReducedMotion()) {
      elements.forEach(element => (element.style.opacity = '0'));
      timers.current.push(setTimeout(() => reboot([]), REST_MS));
      return;
    }

    // Read every box first, then write: no layout between the two.
    const boxes = elements.map(element => element.getBoundingClientRect());
    const pieces: Piece[] = elements.map((element, i) => {
      const box = boxes[i]!;
      return {
        element,
        cx: box.left + box.width / 2,
        cy: box.top + box.height / 2,
        w: box.width,
        h: box.height,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        angle: 0,
        spin: 0,
        sx: 1,
        sy: 1,
        kick: {
          vx: random(-280, 280),
          vy: random(-760, -420),
          spin: random(-620, 620),
        },
        launched: false,
        resting: false,
      };
    });
    elements.forEach(element => {
      stopEffects(element);
      element.classList.add('name-egg-falling');
      // The cursor lies still while it's down; it blinks again once home.
      element.style.animation = 'none';
    });
    fall(pieces);
  }

  function fall(pieces: Piece[]) {
    simulate(
      pieces,
      id => (frame.current = id),
      () => timers.current.push(setTimeout(() => reboot(pieces), REST_MS))
    );
  }

  function reboot(pieces: Piece[]) {
    setPhase('rebooting');
    if (noteRef.current) noteRef.current.textContent = '';
    const elements = pieceElements();

    const done = () => {
      elements.forEach(element => {
        stopEffects(element);
        element.classList.remove('name-egg-falling');
        element.style.transform = '';
        element.style.opacity = '';
        element.style.animation = '';
      });
      setHits(0);
      // Still pointed at? The next letter is lit at once.
      setTarget(pointerIn.current ? pickTarget() : null);
      setPhase('idle');
    };

    if (pieces.length === 0) {
      done();
      return;
    }

    // Lifted off the floor in an arc, each piece flies home, overshooting a
    // little, one after another.
    const flights = pieces.map((piece, i) =>
      piece.element.animate(
        [
          { transform: transformOf(piece) },
          {
            transform: `translate(${piece.x * 0.4}px, ${Math.min(piece.y * 0.3, piece.y - 140)}px) rotate(${piece.angle * 0.3}deg)`,
            offset: 0.45,
          },
          { transform: 'none' },
        ],
        {
          duration: 720,
          delay: i * 45,
          easing: 'cubic-bezier(0.25, 1.2, 0.45, 1)',
          fill: 'forwards',
        }
      )
    );
    Promise.all(flights.map(animation => animation.finished)).then(done);
  }

  // Each word with the index of its first letter in `name`.
  const words = name.split(' ').map((word, w, all) => ({
    word,
    start: all
      .slice(0, w)
      .reduce((sum, earlier) => sum + earlier.length + 1, 0),
  }));
  const showLit = phase === 'idle' && (hovered || hits > 0);

  return (
    <span
      ref={rootRef}
      className="name-egg"
      onPointerEnter={enter}
      onPointerLeave={event => {
        // A touch "leaves" as soon as the finger lifts; keep the letter lit.
        if (event.pointerType === 'touch') return;
        pointerIn.current = false;
        setHovered(false);
      }}
    >
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">
        {words.map(({ word, start }, w) => (
          <span key={start}>
            {w > 0 && ' '}
            <span className="whitespace-nowrap">
              {[...word].map((char, c) => {
                const i = start + c;
                const lit = showLit && target === i;
                return (
                  <span
                    key={i}
                    data-piece
                    data-lit={lit || undefined}
                    data-hits={lit ? hits : undefined}
                    onClick={event => lit && hit(event.currentTarget)}
                    className="name-egg-letter"
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
      <span aria-hidden="true" data-piece className="cursor" />
      <span
        ref={noteRef}
        aria-hidden="true"
        className="name-egg-note"
        data-phase={phase}
      />
    </span>
  );
}
