import Link from 'next/link';

/**
 * The home link: a badge with the initials. Hovered or focused, the full name
 * slides out beside it while the breadcrumbs slide away under it — CSS
 * transitions only (`.logo` in globals.css), so it reverses smoothly from
 * wherever it is.
 */
export function Logo({
  name,
  href,
  label,
}: {
  name: string;
  href: string;
  label: string;
}) {
  const initials = name
    .split(' ')
    .map(word => word[0])
    .join('');
  const handle = name.toLocaleLowerCase('tr').replace(/ /g, '.');

  return (
    <Link
      href={href}
      aria-label={label}
      className="logo relative flex shrink-0 items-center"
    >
      <span aria-hidden="true" className="logo-badge">
        {initials}
      </span>
      <span aria-hidden="true" className="logo-name">
        {handle}
        <span className="logo-caret" />
      </span>
    </Link>
  );
}
