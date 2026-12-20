import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, AlertTriangle, X } from 'lucide-react';
import { useStore } from '../../store/StoreContext';

export const ToastViewport: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-[calc(80px+env(safe-area-inset-bottom))] lg:bottom-6 inset-x-4 lg:inset-x-auto lg:start-auto lg:end-6 z-[80] flex flex-col gap-2 pointer-events-none max-w-md mx-auto lg:mx-0"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const dotColor =
            toast.type === 'success'
              ? 'bg-[#88C2AF] text-[#1F1129]'
              : toast.type === 'warning'
              ? 'bg-[#E5C178] text-[#1F1129]'
              : toast.type === 'error'
              ? 'bg-[#E39AAA] text-[#1F1129]'
              : 'bg-[#CFC3D6] text-[#1F1129]';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto bg-[#1F1129]/95 backdrop-blur-md text-[#F8F4F0] rounded-xl px-4 py-3 shadow-xl border border-white/10 flex items-center gap-3"
            >
              <span className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center ${dotColor}`}>
                {toast.type === 'success' && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                {toast.type === 'info' && <Info className="w-3.5 h-3.5" strokeWidth={2.2} />}
                {(toast.type === 'warning' || toast.type === 'error') && (
                  <AlertTriangle className="w-3.5 h-3.5" strokeWidth={2.2} />
                )}
              </span>

              <span className="text-[13px] leading-snug flex-1">{toast.message}</span>

              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onAction?.();
                    dismissToast(toast.id);
                  }}
                  className="text-[12.5px] font-medium text-[#E2C992] hover:text-white transition-colors whitespace-nowrap px-2 py-1"
                >
                  {toast.actionLabel}
                </button>
              )}

              <button
                type="button"
                aria-label="بستن پیام"
                onClick={() => dismissToast(toast.id)}
                className="text-white/60 hover:text-white p-1 -m-1 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
