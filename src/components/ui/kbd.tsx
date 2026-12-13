import { cx } from '@/lib/cx';

export function Kbd({ className, ...props }: React.ComponentProps<'kbd'>) {
  return (
    <kbd
      className={cx(
        'inline-flex h-5 min-w-5 items-center justify-center rounded-sm border border-line-strong bg-raised px-1 font-mono text-[0.6875rem] leading-none text-muted shadow-[0_1px_0_var(--line-strong)]',
        className
      )}
      {...props}
    />
  );
}
