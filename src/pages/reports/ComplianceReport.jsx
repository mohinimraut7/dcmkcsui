import { api } from '../../app/api';
import Result from '../../components/ui/Result';
import Table from '../../components/ui/Table';
import { CATEGORIES } from '../../config/options';
import { useT } from '../../i18n/useT';
import ExportButton from './ExportButton';

const sum = (rows, key) => rows.reduce((total, row) => total + row[key], 0);
const byCategory = (rows) => CATEGORIES.map((category) => {
  const own = rows.filter((r) => r.category === category);
  const total = sum(own, 'total');
  return { id: category, committees: own.length, total, done: sum(own, 'done'), overdue: sum(own, 'overdue'), rate: total ? `${Math.round((sum(own, 'done') / total) * 100)}%` : '0%' };
}).filter((row) => row.committees);

export default function ComplianceReport() {
  const { t } = useT();
  const query = api.useReportQuery('performance');
  const columns = [
    { key: 'id', label: t('committee.category'), render: (r) => <strong>{t(`category.${r.id}`)}</strong> },
    { key: 'committees', label: t('nav.committees') }, { key: 'rate', label: t('reports.rate') }, { key: 'done', label: t('taskStatus.completed') }, { key: 'total', label: t('reports.total') }, { key: 'overdue', label: t('taskStatus.delayed') },
  ];
  const csv = (rows) => [columns.map((c) => c.label), ...rows.map((r) => [t(`category.${r.id}`), r.committees, r.rate, r.done, r.total, r.overdue])];
  return (
    <Result query={query} empty={t('committee.empty')}>
      {(data) => { const rows = byCategory(data); return <div className="space-y-4"><div className="flex justify-end"><ExportButton name="statutory-compliance" rows={csv(rows)} /></div><Table columns={columns} rows={rows} /></div>; }}
    </Result>
  );
}
