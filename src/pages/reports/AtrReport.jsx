import { Link } from 'react-router-dom';
import { api } from '../../app/api';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import Result from '../../components/ui/Result';
import { useT } from '../../i18n/useT';
import ExportButton from './ExportButton';

const FILL = { completed: 'bg-emerald-600', in_progress: 'bg-blue-600', awaiting_approval: 'bg-violet-600', delayed: 'bg-red-600' };

const Bar = ({ item, max }) => {
  const { t } = useT();
  const label = t(`taskStatus.${item.key}`);
  return (
    <Link to={`/decisions?status=${item.key}`} title={`${label}: ${item.count}`} className="group grid items-center gap-x-4 gap-y-1 sm:grid-cols-[10rem_1fr]">
      <span><Badge status={item.key}>{label}</Badge></span>
      <span className="flex items-center gap-3"><span className={`h-6 min-w-1 rounded-r ${FILL[item.key]} group-hover:opacity-85`} style={{ width: `${(item.count / max) * 85}%` }} /><strong>{item.count}</strong></span>
    </Link>
  );
};

export default function AtrReport() {
  const { t } = useT();
  const query = api.useReportQuery('atr');
  const csv = (rows) => [[t('task.status'), t('reports.total')], ...rows.map((r) => [t(`taskStatus.${r.key}`), r.count])];
  return (
    <Result query={query}>
      {(rows) => <div className="space-y-4"><div className="flex justify-end"><ExportButton name="atr-analysis" rows={csv(rows)} /></div><Card className="space-y-6 p-6">{rows.map((r) => <Bar key={r.key} item={r} max={Math.max(1, ...rows.map((x) => x.count))} />)}</Card></div>}
    </Result>
  );
}
