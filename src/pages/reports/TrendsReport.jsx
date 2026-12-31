import { api } from '../../app/api';
import Card from '../../components/ui/Card';
import Result from '../../components/ui/Result';
import { useT } from '../../i18n/useT';
import { formatMonth } from '../../lib/format';
import ExportButton from './ExportButton';

const Column = ({ month, count, max }) => {
  const { lang } = useT();
  const name = `${formatMonth(`${month}-15`, lang)} ${month.slice(0, 4)}`;
  return (
    <li title={`${name}: ${count}`} className="group flex min-w-12 flex-1 flex-col items-center gap-1.5">
      <div className="flex h-56 w-full flex-col items-center justify-end gap-1 border-b border-[#b9c4d4]"><strong className="text-sm">{count}</strong><div className="w-7 rounded-t bg-navy group-hover:bg-[#1b5595]" style={{ height: `${(count / max) * 85}%` }} /></div>
      <span className="text-center text-xs text-muted">{name}</span>
    </li>
  );
};

export default function TrendsReport() {
  const { t } = useT();
  const query = api.useReportQuery('trends');
  const csv = (rows) => [[t('reports.month'), t('reports.held')], ...rows.map((r) => [r.month, r.count])];
  return (
    <Result query={query}>
      {(rows) => <div className="space-y-4"><div className="flex justify-end"><ExportButton name="meeting-trends" rows={csv(rows)} /></div><Card className="p-6"><h2 className="mb-5 font-bold">{t('reports.held')}</h2><ol className="flex gap-2 overflow-x-auto pb-1">{rows.map((r) => <Column key={r.month} {...r} max={Math.max(1, ...rows.map((x) => x.count))} />)}</ol></Card></div>}
    </Result>
  );
}
