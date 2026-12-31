import { X } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';
import { useT } from '../../i18n/useT';

export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);
  const id = useId();
  const { t } = useT();
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} aria-labelledby={id} onClose={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[92dvh] w-[min(40rem,calc(100vw-1.5rem))] rounded-xl bg-white text-ink shadow-2xl backdrop:bg-navy/50">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white px-5 py-4">
        <h2 id={id} className="text-lg font-bold">{title}</h2>
        <button type="button" onClick={onClose} aria-label={t('common.close')} className="rounded-md p-1.5 hover:bg-cream"><X size={20} /></button>
      </header>
      <div className="p-5">{children}</div>
    </dialog>
  );
}
