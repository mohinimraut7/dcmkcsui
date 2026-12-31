import { Download, Eye, FileText } from 'lucide-react';
import { useT } from '../../i18n/useT';
import { fileUrl, formatDate, formatSize } from '../../lib/format';

export default function DocumentRow({ doc }) {
  const { t, pick, lang } = useT();
  const { file } = doc;
  const icon = 'rounded-lg p-2.5 text-navy hover:bg-cream';
  return (
    <li className="flex items-center gap-4 px-4 py-4 sm:px-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-red-100 text-red-700"><FileText size={22} aria-hidden /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-bold">{file.name}</p>
        <p className="text-[13px] text-muted">{pick(doc.committee?.name)}</p>
        <p className="text-[13px] text-muted">{t(`docType.${doc.type}`)}, {formatSize(file.size)}, {formatDate(doc.createdAt, lang)}</p>
      </div>
      <a href={fileUrl(file)} target="_blank" rel="noreferrer" aria-label={`${t('doc.preview')}: ${file.name}`} title={t('doc.preview')} className={icon}><Eye size={20} /></a>
      <a href={fileUrl(file, true)} aria-label={`${t('doc.download')}: ${file.name}`} title={t('doc.download')} className={icon}><Download size={20} /></a>
    </li>
  );
}
