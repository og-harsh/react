export default function SectionLabel({ children, className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#A1A1AA] ${className}`}
      data-reveal="label"
    >
      <span className="inline-block h-px w-6 bg-[#A78BFA]/70" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
