import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Meter from '../../components/ui/Meter';
import { useT } from '../../i18n/useT';

const Count = ({ label, value, alert }) => <div><dd className={`font-serif text-2xl font-bold ${alert && value ? 'text-red-700' : 'text-navy'}`}>{value}</dd><dt className="text-[13px] text-muted">{label}</dt></div>;

export default function DepartmentCard({ department }) {
  const { t, dept } = useT();
  const { name, open, overdue, officers, rate } = department;
  return (
    <Link to={`/decisions?department=${encodeURIComponent(name)}`} className="group">
      <Card className="h-full p-5 group-hover:border-gold">
        <h2 className="font-bold leading-snug">{dept(name)}</h2>
        <dl className="my-4 grid grid-cols-3 gap-2">
          <Count label={t('departments.open')} value={open} /><Count label={t('taskStatus.delayed')} value={overdue} alert /><Count label={t('departments.officers')} value={officers} />
        </dl>
        {rate === null ? <p className="text-[13px] text-muted">{t('committee.noTasks')}</p> : <><Meter value={rate} label={dept(name)} /><p className="mt-2 text-[13px] font-semibold">{t('departments.rate', { rate })}</p></>}
      </Card>
    </Link>
  );
}
