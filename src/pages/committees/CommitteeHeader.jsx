import { CalendarPlus, Pencil } from 'lucide-react';
import { useState } from 'react';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import MeetingForm from '../meetings/MeetingForm';
import CommitteeForm from './CommitteeForm';

export default function CommitteeHeader({ committee }) {
  const { t, pick } = useT();
  const { isCollector } = useAuth();
  const [open, setOpen] = useState('');
  const { rate, total, done } = committee.stats;
  return (
    <Card className="p-6">
      <div className="flex flex-wrap gap-2"><Badge tone="blue">{t(`category.${committee.category}`)}</Badge><Badge>{t(`cadence.${committee.cadence}`)}</Badge></div>
      <h1 className="mt-3 text-2xl font-bold leading-snug">{pick(committee.name)}</h1>
      <p className="mt-1 text-muted">{pick(committee.purpose)}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm">{rate === null ? t('committee.noTasks') : <><strong className="text-xl">{rate}%</strong> {t('committee.closed', { done, total })}</>}</p>
        {isCollector && <div className="flex flex-wrap gap-2"><Button look="light" icon={Pencil} onClick={() => setOpen('edit')}>{t('committee.edit')}</Button><Button icon={CalendarPlus} onClick={() => setOpen('meeting')}>{t('meeting.add')}</Button></div>}
      </div>
      {open === 'edit' && <CommitteeForm committee={committee} onClose={() => setOpen('')} />}
      {open === 'meeting' && <MeetingForm committeeId={committee._id} onClose={() => setOpen('')} />}
    </Card>
  );
}
