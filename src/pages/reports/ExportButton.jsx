import { Download } from 'lucide-react';
import Button from '../../components/ui/Button';
import { useT } from '../../i18n/useT';
import { downloadCsv } from '../../lib/csv';

export default function ExportButton({ name, rows }) {
  const { t } = useT();
  return <Button look="light" icon={Download} onClick={() => downloadCsv(name, rows)}>{t('reports.export')}</Button>;
}
