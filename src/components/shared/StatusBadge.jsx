import { cn } from '@/lib/utils';

export function StatusBadge({ 
  children, 
  pulse = false,
  className = ''
}) {
  return (
    <div className={cn(
      "inline-flex items-center justify-center gap-2 px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap",
      "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-primary)] shadow-sm",
      className
    )}>
      <span className={cn(
        "w-2 h-2 rounded-full flex-shrink-0 bg-[var(--color-accent)]",
        pulse && "animate-pulse"
      )} />
      {children}
    </div>
  );
}
