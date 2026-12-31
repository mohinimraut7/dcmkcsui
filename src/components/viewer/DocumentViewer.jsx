import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useDocumentBlob } from '../../hooks/useDocumentBlob';
import { useT } from '../../i18n/useT';
import PdfFrame from './PdfFrame';
import SummaryPanel from './SummaryPanel';
import ViewerToolbar from './ViewerToolbar';

export default function DocumentViewer({ file, onClose }) {
  const ref = useRef(null);
  const { t } = useT();
  const [showSummary, setShowSummary] = useState(true);
  const { blob, failed } = useDocumentBlob(file);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} aria-label={file.name} onClose={onClose} className="m-auto h-[94dvh] max-h-none w-[min(82rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-xl bg-white text-ink shadow-2xl backdrop:bg-navy/50">
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
          <h2 className="truncate text-lg font-bold">{file.name}</h2>
          <button type="button" onClick={onClose} aria-label={t('common.close')} className="rounded-md p-1.5 hover:bg-cream"><X size={20} /></button>
        </header>
        <ViewerToolbar file={file} showSummary={showSummary} onToggle={() => setShowSummary((shown) => !shown)} />
        <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
          <PdfFrame blob={blob} failed={failed} />
          {showSummary && <SummaryPanel file={file} blob={blob} failed={failed} />}
        </div>
      </div>
    </dialog>
  );
}
