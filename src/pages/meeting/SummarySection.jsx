import { api } from '../../app/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useAuth } from '../../context/AuthContext';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';

export default function SummarySection({ meeting, isCollector }) {
  const { t, pick } = useT();
  const { features } = useAuth();
  const [create, busy] = useAction(api.useCreateSummaryMutation, 'summary.ready');
  const text = pick(meeting.summary);
  return (
    <Card className="space-y-4 p-6">
      <h2 className="font-bold">{t('section.summary')}</h2>
      {text ? <p className="max-w-[75ch] whitespace-pre-line leading-relaxed">{text}</p> : <p className="text-sm text-muted">{t(features.ai ? 'summary.empty' : 'error.AI_NOT_CONFIGURED')}</p>}
      {text && <p className="text-[13px] text-muted">{t('summary.check')}</p>}
      {isCollector && features.ai && <Button disabled={busy} onClick={() => create({ id: meeting._id })}>{t(busy ? 'summary.working' : text ? 'summary.again' : 'summary.create')}</Button>}
    </Card>
  );
}
