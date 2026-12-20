import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface SheetShellProps {
  open: boolean;
  onClose: () => void;
  variant: 'drawer-end' | 'drawer-start' | 'bottom-or-modal' | 'top-spotlight';
  maxWidthClass?: string;
  zIndexClass?: string;
  ariaLabel: string;
  children: React.ReactNode;
}

export const SheetShell: React.FC<SheetShellProps> = ({
  open,
  onClose,
  variant,
  maxWidthClass = 'max-w-md',
  zIndexClass = 'z-50',
  ariaLabel,
  children,
}) => {
  const ease = [0.22, 1, 0.36, 1] as const;

  const panelMotion =
    variant === 'drawer-end'
      ? {
          initial: { x: '-100%' },
          animate: { x: 0 },
          exit: { x: '-100%' },
          className: `fixed top-0 bottom-0 end-0 w-[94vw] ${maxWidthClass} bg-surface shadow-2xl flex flex-col`,
        }
      : variant === 'drawer-start'
      ? {
          initial: { x: '100%' },
          animate: { x: 0 },
          exit: { x: '100%' },
          className: `fixed top-0 bottom-0 start-0 w-[90vw] ${maxWidthClass} bg-surface shadow-2xl flex flex-col`,
        }
      : variant === 'top-spotlight'
      ? {
          initial: { y: '-100%', opacity: 0.6 },
          animate: { y: 0, opacity: 1 },
          exit: { y: '-100%', opacity: 0.6 },
          className:
            'fixed top-0 inset-x-0 bg-surface shadow-2xl max-h-[92dvh] flex flex-col rounded-b-2xl md:rounded-b-3xl',
        }
      : {
          initial: { y: '100%', opacity: 0.8 },
          animate: { y: 0, opacity: 1 },
          exit: { y: '100%', opacity: 0.8 },
          className: `fixed bottom-0 inset-x-0 md:inset-auto md:top-1/2 md:start-1/2 md:-translate-x-1/2 md:translate-x-[50%] md:-translate-y-1/2 w-full ${maxWidthClass} bg-surface rounded-t-3xl md:rounded-2xl max-h-[92dvh] md:max-h-[88vh] shadow-2xl flex flex-col overflow-hidden`,
        };

  return (
    <AnimatePresence>
      {open && (
        <div
          className={`fixed inset-0 ${zIndexClass}`}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#140A1C]/50 backdrop-blur-[3px]"
          />

          {variant === 'bottom-or-modal' ? (
            <div className="fixed inset-0 flex items-end md:items-center justify-center md:p-6 pointer-events-none">
              <motion.div
                initial={{ y: 40, opacity: 0, scale: 0.98 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 36, opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.34, ease }}
                className={`pointer-events-auto w-full ${maxWidthClass} bg-surface rounded-t-3xl md:rounded-2xl max-h-[92dvh] md:max-h-[88vh] shadow-2xl flex flex-col overflow-hidden`}
              >
                <div className="md:hidden pt-3 pb-1 flex justify-center shrink-0">
                  <span className="w-10 h-1 rounded-full bg-[#DFD3EA]" />
                </div>
                {children}
              </motion.div>
            </div>
          ) : (
            <motion.div
              initial={panelMotion.initial}
              animate={panelMotion.animate}
              exit={panelMotion.exit}
              transition={{ duration: 0.36, ease }}
              className={panelMotion.className}
            >
              {children}
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
};
