export default function SectionHeading({ number, label, title, children, inverted = false }) {
  return (
    <div className={`mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between ${inverted ? 'text-white' : ''}`}>
      <div className="max-w-3xl">
        <p className={`section-label ${inverted ? 'text-white/55' : ''}`}><span>{number}</span> / {label}</p>
        <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-4xl lg:text-5xl">{title}</h2>
      </div>
      {children && <div className={`max-w-md leading-7 ${inverted ? 'text-white/65' : 'text-muted'}`}>{children}</div>}
    </div>
  );
}
