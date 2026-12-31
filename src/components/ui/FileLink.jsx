import { FileText } from 'lucide-react';
import { fileUrl, formatSize } from '../../lib/format';

export default function FileLink({ file }) {
  if (!file?.key) return null;
  return (
    <a href={fileUrl(file)} target="_blank" rel="noreferrer" className="inline-flex max-w-full items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline">
      <FileText size={18} className="shrink-0 text-red-600" aria-hidden />
      <span className="truncate">{file.name}</span>
      <span className="shrink-0 font-normal text-muted">({formatSize(file.size)})</span>
    </a>
  );
}
