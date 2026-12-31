import { useEffect, useRef, useState } from 'react';
import { useT } from '../../i18n/useT';

// The browser writes "Choose file" in its own language, so the words are drawn here and the real input lies on top.
export default function FileBox({ className, onChange, ...rest }) {
  const { t } = useT();
  const input = useRef(null);
  const [name, setName] = useState('');
  useEffect(() => {
    const { form } = input.current;
    const clear = () => setName('');
    form?.addEventListener('reset', clear);
    return () => form?.removeEventListener('reset', clear);
  }, []);
  const change = (event) => { setName(event.target.files[0]?.name ?? ''); onChange?.(event); };
  return (
    <div className="relative">
      <input ref={input} type="file" onChange={change} className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0" {...rest} />
      <div className={`${className} flex items-center gap-3 peer-focus-visible:border-gold peer-focus-visible:ring-2 peer-focus-visible:ring-gold/30`} aria-hidden>
        <span className="flex-none rounded-md bg-[#eef2f8] px-2.5 py-0.5 text-sm font-semibold text-navy">{t('common.chooseFile')}</span>
        <span className="truncate text-sm text-muted">{name || t('common.noFile')}</span>
      </div>
    </div>
  );
}
