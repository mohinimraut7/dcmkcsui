import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import { useT } from '../../i18n/useT';
import { formatDate } from '../../lib/format';
import TaskTable from '../decisions/TaskTable';

// Work given in the last meeting, so everyone can see what is done before this one.
export default function PreviousSection({ meeting }) {
  const { t, pick, lang } = useT();
  const { previous, previousTasks: tasks } = meeting;
  if (!previous) return <Card className="p-6 text-sm text-muted">{t('previous.none')}</Card>;
  const done = tasks.filter((task) => task.badge === 'completed').length;
  return (
    <div className="space-y-4">
      <p className="text-sm">
        {t('previous.from')} <Link to={`/meetings/${previous._id}`} className="font-bold text-navy underline underline-offset-4">{pick(previous.title)}, {formatDate(previous.startsAt, lang)}</Link>
        {tasks.length > 0 && <strong className="block pt-1">{t('previous.done', { done, total: tasks.length })}</strong>}
      </p>
      {tasks.length ? <TaskTable tasks={tasks} /> : <Card className="p-6 text-sm text-muted">{t('previous.noTasks')}</Card>}
    </div>
  );
}
