import PageHeader from '../../components/ui/PageHeader';
import { useT } from '../../i18n/useT';
import HandoverForm from './HandoverForm';
import HandoverHistory from './HandoverHistory';

export default function HandoverPage() {
  const { t } = useT();
  return (
    <>
      <PageHeader title={t('nav.handover')} note={t('handover.note')} />
      <div className="space-y-6"><HandoverForm /><HandoverHistory /></div>
    </>
  );
}
