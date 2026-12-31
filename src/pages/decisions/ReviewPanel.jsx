import { api } from '../../app/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import ReturnForm from './ReturnForm';

export default function ReviewPanel({ task }) {
  const { t } = useT();
  const [review, busy] = useAction(api.useReviewTaskMutation, 'review.saved');
  const act = (action, note) => review({ id: task._id, body: { action, note } });
  if (!['awaiting_approval', 'verified'].includes(task.status)) return null;
  const waiting = task.status === 'awaiting_approval';
  return (
    <Card className="space-y-4 p-6">
      <h2 className="font-bold">{t(waiting ? 'review.title' : 'review.closeTitle')}</h2>
      {waiting ? (
        <><Button disabled={busy} onClick={() => act('verify')}>{t('review.verify')}</Button><ReturnForm busy={busy} onReturn={(note) => act('return', note)} /></>
      ) : <Button disabled={busy} onClick={() => act('close')}>{t('review.close')}</Button>}
    </Card>
  );
}
