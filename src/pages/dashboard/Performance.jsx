import { Trophy } from 'lucide-react';
import Card from '../../components/ui/Card';
import CardTitle from '../../components/ui/CardTitle';
import Meter from '../../components/ui/Meter';
import { useT } from '../../i18n/useT';

export default function Performance({ rows }) {
  const { t, pick } = useT();
  return (
    <Card className="p-5">
      <CardTitle icon={Trophy} title={t('dash.performance')} note={t('dash.performanceNote')} />
      {!rows.length && <p className="mt-4 text-sm text-muted">{t('dash.noPerformance')}</p>}
      <ul className="mt-4 space-y-3.5">
        {rows.map((row) => (
          <li key={row.id} className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_2.75rem] items-center gap-3 text-[13px] font-semibold">
            <span className="leading-snug">{pick(row.name)}</span>
            <Meter value={row.rate} label={pick(row.name)} />
            <span className="text-right">{row.rate}%</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
