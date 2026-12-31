import { useEffect, useRef, useState } from 'react';

// A button with a panel under it. Closes on Escape, on an outside click, and after a choice.
export default function Dropdown({ button, label, className, panelClass, onOpen, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => { if (e.key === 'Escape' || (e.type === 'pointerdown' && !ref.current?.contains(e.target))) setOpen(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', close); };
  }, []);
  const toggle = () => { if (!open) onOpen?.(); setOpen(!open); };
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-label={label} title={label} onClick={toggle} className={className}>{button}</button>
      {open && <div onClick={(e) => e.target.closest('a') && setOpen(false)} className={`absolute right-0 top-full z-30 mt-2 rounded-xl border border-line bg-white shadow-xl ${panelClass}`}>{children}</div>}
    </div>
  );
}
