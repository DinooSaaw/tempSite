import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { CloseIcon } from './icons';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

interface ModalProps {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ title, open, onClose, children }: ModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) {
      return;
    }

    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-5 pt-28 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button className="absolute inset-0 h-full w-full cursor-default" aria-label="Close modal" onClick={onClose} />
      <div className="relative w-full max-w-xl border border-white/10 bg-panel p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="modal-title" className="font-display text-3xl font-bold">
            {title}
          </h2>
          <button ref={closeButtonRef} type="button" onClick={onClose} className="watch-focus-ring text-white transition hover:text-gold-300" aria-label="Close">
            <CloseIcon className="h-8 w-8" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
