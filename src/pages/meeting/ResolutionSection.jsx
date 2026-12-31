import Card from '../../components/ui/Card';
import { useT } from '../../i18n/useT';
import NotOpenYet from './NotOpenYet';
import ResolutionForm from './ResolutionForm';
import ResolutionItem from './ResolutionItem';

export default function ResolutionSection({ meeting, canRecord, isCollector }) {
  const { t } = useT();
  const { resolutions } = meeting;
  if (!canRecord && meeting.status !== 'completed') return <NotOpenYet meeting={meeting} />;
  return (
    <div className="space-y-5">
      {canRecord && <ResolutionForm meeting={meeting} />}
      {!resolutions.length && <Card className="p-6 text-sm text-muted">{t('resolution.empty')}</Card>}
      {resolutions.length > 0 && (
        <Card as="ol" className="divide-y divide-line">
          {resolutions.map((r, i) => <ResolutionItem key={r._id} number={i + 1} resolution={r} meeting={meeting} canRecord={canRecord} isCollector={isCollector} />)}
        </Card>
      )}
    </div>
  );
}
