import { cn } from '@/lib/utils';

export function Badge({ 
  children, 
  variant = 'default',
  className = ''
}) {
  // Consistent padding and perfect centering
  const baseStyles = "inline-flex items-center justify-center px-3 py-1 text-xs font-semibold rounded-full whitespace-nowrap";
  
  const variants = {
    default: "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-tertiary)]",
    secondary: "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)]",
    primary: "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-primary)] shadow-sm",
    accent: "bg-[var(--color-accent-muted)] text-[var(--color-accent)]",
    'accent-solid': "bg-[var(--color-accent)]/20 text-[var(--color-accent)]",
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)}>
      {children}
    </span>
  );
}
