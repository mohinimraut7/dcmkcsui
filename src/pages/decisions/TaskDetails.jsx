import { Link } from 'react-router-dom';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import { useT } from '../../i18n/useT';
import { formatDate } from '../../lib/format';

const Line = ({ label, children }) => <div className="grid gap-x-4 py-2.5 sm:grid-cols-[9rem_1fr]"><dt className="text-sm text-muted">{label}</dt><dd className="font-medium">{children}</dd></div>;

export default function TaskDetails({ task }) {
  const { t, pick, dept, lang } = useT();
  const link = 'text-navy underline underline-offset-4';
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between gap-3"><span className="text-sm text-muted">{task.code}</span><Badge status={task.badge}>{t(`taskStatus.${task.badge}`)}</Badge></div>
      <h1 className="mb-4 mt-1 text-xl font-bold leading-snug">{pick(task.title)}</h1>
      <dl className="divide-y divide-line border-t border-line">
        <Line label={t('committee.one')}><Link className={link} to={`/committees/${task.committee._id}`}>{pick(task.committee.name)}</Link></Line>
        <Line label={t('meeting.one')}><Link className={link} to={`/meetings/${task.meeting._id}`}>{pick(task.meeting.title)}</Link></Line>
        <Line label={t('task.to')}>{pick(task.assignee?.name)}, {pick(task.assignee?.position)}</Line>
        <Line label={t('common.department')}>{dept(task.department) || t('common.notSet')}</Line>
        <Line label={t('task.deadline')}><strong>{formatDate(task.deadline, lang)}</strong></Line>
        {task.returnNote && <Line label={t('review.returned')}><span className="text-red-800">{pick(task.returnNote)}</span></Line>}
      </dl>
    </Card>
  );
}
