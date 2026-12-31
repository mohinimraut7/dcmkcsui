import { useState } from 'react';
import { api } from '../../app/api';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { useAction } from '../../hooks/useAction';
import { useT } from '../../i18n/useT';
import TaskForm from '../decisions/TaskForm';

export default function ResolutionItem({ number, resolution, meeting, canRecord, isCollector }) {
  const { t, pick } = useT();
  const [assigning, setAssigning] = useState(false);
  const [remove, removing] = useAction(api.useRemoveResolutionMutation, 'resolution.removed');
  const tasks = meeting.tasks.filter((task) => task.resolution === resolution._id).length;
  return (
    <li className="flex flex-wrap items-start gap-4 p-5">
      <span className="font-serif text-xl font-bold text-amber-ink">{number}.</span>
      <div className="min-w-0 flex-1 basis-60">
        <p className="font-semibold leading-snug">{pick(resolution.title)}</p>
        {resolution.detail && <p className="mt-1 whitespace-pre-line text-sm text-muted">{pick(resolution.detail)}</p>}
        {tasks > 0 && <p className="mt-1 text-[13px] font-semibold text-navy">{t('resolution.tasks', { n: tasks })}</p>}
      </div>
      <Badge status={resolution.decision}>{t(`resolution.${resolution.decision}`)}</Badge>
      {isCollector && resolution.decision === 'approved' && <Button size="sm" look="light" onClick={() => setAssigning(true)}>{t('task.add')}</Button>}
      {canRecord && !tasks && <Button size="sm" look="danger" disabled={removing} onClick={() => remove({ id: meeting._id, sub: resolution._id })}>{t('resolution.remove')}</Button>}
      {assigning && <TaskForm meeting={meeting} resolution={resolution} onClose={() => setAssigning(false)} />}
    </li>
  );
}
