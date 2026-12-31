import { Link } from 'react-router-dom';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Table from '../../components/ui/Table';
import { useT } from '../../i18n/useT';
import { formatDate } from '../../lib/format';

const Title = ({ task, title }) => (
  <Link to={`/decisions/${task._id}`} className="group block md:max-w-72"><span className="block text-xs text-muted">{task.code}</span><span className="font-bold leading-snug group-hover:underline">{title}</span></Link>
);

export default function TaskTable({ tasks }) {
  const { t, pick, dept, lang } = useT();
  const columns = [
    { key: 'title', label: t('task.idTitle'), render: (x) => <Title task={x} title={pick(x.title)} /> },
    { key: 'committee', label: t('committee.one'), render: (x) => pick(x.committee?.name) },
    { key: 'department', label: t('common.department'), render: (x) => <>{dept(x.department)}<span className="block text-[13px] text-muted">{pick(x.assignee?.name)}</span></> },
    { key: 'deadline', label: t('task.deadline'), render: (x) => <span className="whitespace-nowrap font-semibold">{formatDate(x.deadline, lang)}</span> },
    { key: 'status', label: t('task.status'), render: (x) => <Badge status={x.badge}>{t(`taskStatus.${x.badge}`)}</Badge> },
    { key: 'note', label: t('task.actionNote'), render: (x) => <span className="line-clamp-2 md:max-w-60">{pick(x.updates.at(-1)?.text) || t('task.noUpdate')}</span> },
    { key: 'open', label: '', render: (x) => <Button look="light" size="sm" to={`/decisions/${x._id}`}>{t('task.open')}</Button> },
  ];
  return <Table columns={columns} rows={tasks} />;
}
