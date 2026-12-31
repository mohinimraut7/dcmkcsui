import { api } from '../../app/api';
import Meter from '../../components/ui/Meter';
import Result from '../../components/ui/Result';
import Table from '../../components/ui/Table';
import { useT } from '../../i18n/useT';
import ExportButton from './ExportButton';

const Rate = ({ row, label }) => (row.rate === null ? '0' : <div className="flex items-center gap-3"><div className="w-28 lg:w-48"><Meter value={row.rate} label={label} /></div><strong>{row.rate}%</strong></div>);

export default function PerformanceReport() {
  const { t, pick } = useT();
  const query = api.useReportQuery('performance');
  const columns = [
    { key: 'name', label: t('committee.one'), render: (r) => <strong>{pick(r.name)}</strong> },
    { key: 'rate', label: t('reports.rate'), render: (r) => <Rate row={r} label={pick(r.name)} /> },
    { key: 'done', label: t('taskStatus.completed') },
    { key: 'total', label: t('reports.total') },
    { key: 'overdue', label: t('taskStatus.delayed') },
  ];
  const csv = (rows) => [columns.map((c) => c.label), ...rows.map((r) => [pick(r.name), r.rate ?? '', r.done, r.total, r.overdue])];
  return (
    <Result query={query} empty={t('committee.empty')}>
      {(rows) => <div className="space-y-4"><div className="flex justify-end"><ExportButton name="committee-performance" rows={csv(rows)} /></div><Table columns={columns} rows={rows} /></div>}
    </Result>
  );
}
