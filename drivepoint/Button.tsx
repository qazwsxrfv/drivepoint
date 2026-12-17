interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  type = 'button',
  variant = 'primary',
  className = '',
  onClick,
  ariaLabel,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-900';
  const styles = {
    primary:
      'bg-brand-500 text-white shadow-lg shadow-brand-600/30 hover:bg-brand-600 hover:shadow-brand-600/50 hover:-translate-y-0.5 active:translate-y-0',
    outline:
      'border-2 border-zinc-600 text-white hover:border-brand-500 hover:text-brand-400 hover:bg-brand-500/10',
    ghost: 'text-zinc-300 hover:text-brand-400',
  } as const;

  if (href) {
    return (
      <a href={href} aria-label={ariaLabel} className={`${base} ${styles[variant]} ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
