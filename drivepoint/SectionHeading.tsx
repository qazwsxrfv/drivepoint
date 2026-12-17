interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-brand-500 mb-4">
        <span className="h-px w-8 bg-brand-500" aria-hidden />
        {eyebrow}
        {align === 'center' && <span className="h-px w-8 bg-brand-500" aria-hidden />}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.15] text-white uppercase tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-400">{description}</p>
      )}
    </div>
  );
}
