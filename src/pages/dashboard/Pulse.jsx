import { BarChart3, CalendarDays, ClipboardList, Clock3, Users } from 'lucide-react';
import Card from '../../components/ui/Card';
import { useT } from '../../i18n/useT';
import Stat from './Stat';

export default function Pulse({ stats }) {
  const { t } = useT();
  const items = [
    { icon: Users, value: stats.committees, label: t('dash.committees'), note: stats.newCommittees > 0 && t('dash.newThisQuarter', { n: stats.newCommittees }), to: '/committees' },
    { icon: ClipboardList, tone: 'text-gold', value: stats.pending, label: t('dash.pending'), to: '/decisions?status=open' },
    { icon: Clock3, tone: 'text-red-700', value: stats.overdue, label: t('dash.overdue'), to: '/decisions?status=delayed' },
    { icon: CalendarDays, value: stats.meetings, label: t('dash.upcoming'), note: t('dash.next7'), to: '/meetings?view=upcoming' },
  ];
  return (
    <Card className="grid grid-cols-2 gap-y-2 py-3 xl:grid-cols-5 xl:divide-x xl:divide-line">
      <div className="col-span-2 flex items-center gap-4 px-5 py-3 xl:col-span-1">
        <BarChart3 size={32} className="shrink-0 text-gold" aria-hidden />
        <div><h2 className="font-bold">{t('dash.pulse')}</h2><p className="text-[13px] text-muted">{t('dash.overview')}</p></div>
      </div>
      {items.map((item) => <Stat key={item.to} {...item} />)}
    </Card>
  );
}
