import Card from '../../components/ui/Card';
import FileWithSummary from '../../components/viewer/FileWithSummary';
import { useT } from '../../i18n/useT';
import MomForm from './MomForm';
import NotOpenYet from './NotOpenYet';
import ReportCard from './ReportCard';

export default function MomSection({ meeting, canRecord, isCollector }) {
  const { t, pick } = useT();
  if (canRecord) return <MomForm meeting={meeting} />;
  if (meeting.status !== 'completed') return <NotOpenYet meeting={meeting} />;
  return (
    <div className="space-y-5">
      <Card className="space-y-4 p-6">
        <h2 className="font-bold">{t('section.mom')}</h2>
        {meeting.mom.text && <p className="max-w-[75ch] whitespace-pre-line leading-relaxed">{pick(meeting.mom.text)}</p>}
        <FileWithSummary file={meeting.mom.file} />
      </Card>
      <ReportCard meeting={meeting} isCollector={isCollector} />
    </div>
  );
}
