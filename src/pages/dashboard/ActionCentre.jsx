import { Bell, CalendarDays, CircleCheck, TriangleAlert } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import CardTitle from '../../components/ui/CardTitle';
import ViewAll from '../../components/ui/ViewAll';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';

const ROWS = [
  ['overdue', TriangleAlert, 'bg-red-100 text-red-700', 'primary'], ['review', CircleCheck, 'bg-gold-soft text-amber-ink', 'gold'], ['drafts', CalendarDays, 'bg-blue-100 text-navy', 'gold'],
];

export default function ActionCentre({ actions }) {
  const { t, pick } = useT();
  const { user } = useAuth();
  const rows = ROWS.filter(([key]) => user.role !== 'member' || key !== 'drafts');
  return (
    <Card className="p-5">
      <CardTitle icon={Bell} title={t('action.title')}><ViewAll to="/decisions" /></CardTitle>
      <ul className="mt-3 divide-y divide-line">
        {rows.map(([key, Icon, tone, look]) => (
          <li key={key} className="flex items-center gap-3 py-3">
            <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${tone}`}><Icon size={19} aria-hidden /></span>
            <div className="min-w-0 flex-1"><p className="text-sm font-bold">{t(`action.${key}`, { n: String(actions[key].count).padStart(2, '0') })}</p><p className="truncate text-[13px] text-muted">{actions[key].committees.map(pick).join(', ')}</p></div>
            <Button to={actions[key].target} look={look} size="sm" className="shrink-0">{t(`action.${key}Button`)}</Button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
