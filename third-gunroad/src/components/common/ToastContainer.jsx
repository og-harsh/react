import React from 'react';
import { X, Check, Heart } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-[90] flex flex-col gap-3 pointer-events-none max-w-sm w-[calc(100vw-3rem)]"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        const isTomato = toast.tone === 'accent';
        const isHeart = toast.tone === 'wishlist';
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3.5 shadow-lg border transition-all ${
              isTomato
                ? 'bg-tomato text-white border-tomato-dark'
                : 'bg-espresso text-cream border-espresso/20'
            }`}
          >
            <div className="flex items-center gap-2.5 text-xs font-medium tracking-wide">
              {isHeart ? (
                <Heart className="w-3.5 h-3.5 fill-blush text-blush shrink-0" />
              ) : (
                <Check className={`w-3.5 h-3.5 shrink-0 ${isTomato ? 'text-white' : 'text-pistachio'}`} />
              )}
              <span>{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="opacity-70 hover:opacity-100 transition-opacity p-0.5"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
