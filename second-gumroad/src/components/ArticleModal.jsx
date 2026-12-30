import { useEffect } from 'react';
import { Clock, X } from 'lucide-react';
import Button from './Button';

export default function ArticleModal({ article, onClose, onInquire }) {
  useEffect(() => {
    if (!article) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div
        className="animate-modal-backdrop fixed inset-0 bg-[#050507]/85 backdrop-blur-xl"
        onClick={onClose}
      />

      <article className="animate-modal-panel relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-[0_32px_120px_rgba(0,0,0,0.85)]">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#111114]/92 px-6 py-4 backdrop-blur-xl sm:px-10">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA]">
            <span className="text-[#A78BFA]">{article.category}</span>
            <span>·</span>
            <span>{article.date}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-[#F5F3F0] transition-colors hover:border-[#A78BFA] hover:text-[#A78BFA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#09090B]">
          <img
            src={article.image}
            alt={article.alt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-7 px-6 py-8 sm:px-12 sm:py-12">
          <header className="space-y-4">
            <h2
              id="article-modal-title"
              className="font-display text-[clamp(1.85rem,4vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#F5F3F0]"
            >
              {article.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#A1A1AA]">
              <span>{article.author}</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#A78BFA]" />
                {article.readTime}
              </span>
            </div>
          </header>

          <p className="font-serif-editorial italic text-[clamp(1.3rem,2.3vw,1.65rem)] leading-[1.45] text-[#F5F3F0]/90 border-l border-[#A78BFA]/60 pl-5">
            {article.excerpt}
          </p>

          <div className="space-y-5 pt-2 text-[16px] leading-[1.82] text-[#A1A1AA]">
            {article.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[12px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              AURORA® Journal · Essay {article.number}
            </span>
            <Button
              variant="secondary"
              onClick={() => {
                onClose();
                onInquire(`Conversation inspired by "${article.title}"`);
              }}
            >
              Talk With Us
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}
