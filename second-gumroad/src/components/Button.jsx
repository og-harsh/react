import { ArrowUpRight } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  icon = true,
  className = '',
  cursorLabel = 'OPEN',
  type = 'button',
  ...props
}) {
  const base =
    'group relative inline-flex items-center justify-center gap-2.5 rounded-full text-[13px] font-medium tracking-[0.04em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden whitespace-nowrap select-none';

  const variants = {
    primary:
      'bg-[#F5F3F0] text-[#09090B] px-7 py-3.5 hover:bg-[#A78BFA] hover:text-[#09090B] hover:shadow-[0_0_38px_rgba(167,139,250,0.34)]',
    secondary:
      'border border-white/15 text-[#F5F3F0] px-7 py-3.5 hover:border-[#A78BFA]/70 hover:bg-white/[0.04] hover:text-[#F5F3F0]',
    ghost:
      'text-[#F5F3F0]/90 px-2 py-2 hover:text-[#A78BFA]',
    nav:
      'border border-white/15 bg-white/[0.03] text-[#F5F3F0] px-5 py-2.5 text-[12px] tracking-[0.08em] uppercase hover:border-[#A78BFA]/80 hover:bg-[#A78BFA] hover:text-[#09090B] hover:shadow-[0_0_28px_rgba(167,139,250,0.28)]',
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <ArrowUpRight
          className="relative z-10 h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
    </>
  );

  const combined = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={combined}
        data-cursor={cursorLabel}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combined}
      data-cursor={cursorLabel}
      {...props}
    >
      {content}
    </button>
  );
}
