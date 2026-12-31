import { useEffect, useRef, useState } from 'react';
import { useT } from '../../i18n/useT';
import { drawPdf } from '../../lib/ai/pdfjs';

// The pages are drawn with pdf.js, so they look the same on phones and computers.
export default function PdfFrame({ blob, failed }) {
  const { t } = useT();
  const box = useRef(null);
  const [state, setState] = useState('loading');
  useEffect(() => {
    if (!blob) return undefined;
    const pages = box.current;
    const job = drawPdf(pages, blob);
    job.ready.then(() => setState('ready'), () => setState('failed'));
    return () => { job.stop(); pages.replaceChildren(); };
  }, [blob]);
  const broken = failed || state === 'failed';
  return (
    <div className="relative min-h-0 flex-1 overflow-y-auto bg-[#eef1f6] py-5">
      <div ref={box} />
      {(broken || state === 'loading') && <p role="status" className={`absolute inset-x-0 top-20 px-6 text-center text-sm ${broken ? 'text-red-700' : 'text-muted'}`}>{t(broken ? 'ai.failed' : 'ai.preparing')}</p>}
    </div>
  );
}
