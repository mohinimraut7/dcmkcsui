import { Sparkles } from 'lucide-react';
import { useDocViewer } from '../../context/DocViewerContext';
import { useT } from '../../i18n/useT';
import Button from '../ui/Button';
import FileLink from '../ui/FileLink';

// An agenda or MOM file with the AI Summary button right beside it.
export default function FileWithSummary({ file }) {
  const { t } = useT();
  const openSummary = useDocViewer();
  if (!file?.key) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <FileLink file={file} />
      <Button look="gold" size="sm" icon={Sparkles} onClick={() => openSummary(file)}>{t('ai.button')}</Button>
    </div>
  );
}
