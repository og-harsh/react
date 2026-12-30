import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

const ToastContext = createContext(null);

let toastSeq = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  const dismissToast = useCallback((id) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, options = {}) => {
      const {
        type = 'info', // 'success' | 'error' | 'warning' | 'info'
        title = null,
        code = null,
        duration = 3800,
      } = options;

      toastSeq += 1;
      const id = `toast-${toastSeq}-${Date.now()}`;

      const entry = {
        id,
        type,
        title,
        code,
        message,
        createdAt: Date.now(),
      };

      setToasts((prev) => [entry, ...prev].slice(0, 4));

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismissToast(id);
        }, duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismissToast]
  );

  const value = useMemo(
    () => ({
      toasts,
      showToast,
      dismissToast,
      success: (message, opts = {}) => showToast(message, { ...opts, type: 'success' }),
      error: (message, opts = {}) => showToast(message, { ...opts, type: 'error' }),
      warning: (message, opts = {}) => showToast(message, { ...opts, type: 'warning' }),
      info: (message, opts = {}) => showToast(message, { ...opts, type: 'info' }),
    }),
    [toasts, showToast, dismissToast]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
