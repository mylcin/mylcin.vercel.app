import Image from 'next/image';
import type { ProjectView } from '@/lib/content/site';
import { cx } from '@/lib/cx';

/**
 * A project's screenshot in a frame with cut corners, its caption on a bar
 * above it like a window's title. A picture without a caption brings its
 * own frame (a terminal window, say) and is shown as it is.
 */
export function ProjectCover({
  cover,
  sizes,
  priority = false,
  className,
}: {
  cover: NonNullable<ProjectView['cover']>;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={cx(cover.caption && 'project-cover', className)}>
      {cover.caption && (
        <figcaption className="project-cover-bar">
          <span aria-hidden="true" className="text-accent-ink">
            {'//'}
          </span>{' '}
          {cover.caption}
        </figcaption>
      )}
      <Image
        src={cover.src}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </figure>
  );
}
