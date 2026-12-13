import type { SVGProps } from 'react';

/**
 * The whole icon set. 16px grid, 1.5 stroke, round caps, but for the pixel
 * moon. Arrows are text glyphs (→ ↗ ←) set in the type, not icons.
 */
type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/** A crescent drawn on an 8×8 pixel grid, for the theme switch. */
export function PixelMoonIcon(props: IconProps) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="-1 0 8 8"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 0h3v1h-3zM1 1h3v1h-3zM0 2h3v1h-3zM0 3h3v1h-3zM0 4h3v1h-3zM0 5h3v1h-3zM1 6h3v1h-3zM2 7h3v1h-3z" />
    </svg>
  );
}

/** A sun on a 7×7 pixel grid, the pixel moon's pair. */
export function PixelSunIcon(props: IconProps) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 7 7"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 0h1v1h-1zM1 1h1v1h-1zM5 1h1v1h-1zM2 2h3v1h-3zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM2 4h3v1h-3zM1 5h1v1h-1zM5 5h1v1h-1zM3 6h1v1h-1z" />
    </svg>
  );
}

export function PromptIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m3 4.5 3.25 3.5L3 11.5M8.5 11.5h4.5" />
    </Icon>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="5.25" y="5.25" width="8.25" height="8.25" rx="1.5" />
      <path d="M10.75 5.25V3.75a1.25 1.25 0 0 0-1.25-1.25H3.75A1.25 1.25 0 0 0 2.5 3.75V9.5a1.25 1.25 0 0 0 1.25 1.25h1.5" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m3 8.5 3 3 7-7" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m4 4 8 8M12 4l-8 8" />
    </Icon>
  );
}
