import { Download, ExternalLink, Sparkles } from 'lucide-react';
import { useT } from '../../i18n/useT';
import { fileUrl } from '../../lib/format';
import Button from '../ui/Button';

export default function ViewerToolbar({ file, showSummary, onToggle }) {
  const { t } = useT();
  return (
    <div className="flex flex-wrap justify-end gap-2 border-b border-line bg-cream px-4 py-2.5">
      <Button look="light" size="sm" icon={ExternalLink} href={fileUrl(file)}>{t('ai.openTab')}</Button>
      <Button look="light" size="sm" icon={Download} href={fileUrl(file, true)}>{t('doc.download')}</Button>
      <Button look={showSummary ? 'primary' : 'gold'} size="sm" icon={Sparkles} onClick={onToggle} aria-pressed={showSummary}>{t('ai.button')}</Button>
    </div>
  );
}
