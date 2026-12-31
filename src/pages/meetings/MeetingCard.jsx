import { MapPin } from 'lucide-react';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import MeetingDate from '../../components/ui/MeetingDate';
import { useT } from '../../i18n/useT';

export default function MeetingCard({ meeting }) {
  const { t, pick } = useT();
  return (
    <Card as="article" className="flex flex-col items-start p-5">
      <div className="flex w-full items-center justify-between gap-2"><Badge status={meeting.status}>{t(`meetingStatus.${meeting.status}`)}</Badge><span className="text-[13px] text-muted">{t('meeting.number')} {meeting.number}</span></div>
      <h3 className="mt-3 text-lg font-bold leading-snug">{pick(meeting.title)}</h3>
      <p className="mb-4 text-sm text-muted">{pick(meeting.committee.name)}</p>
      <MeetingDate value={meeting.startsAt} />
      {meeting.venue && <p className="mt-3 flex items-center gap-2 text-sm text-muted"><MapPin size={16} aria-hidden />{pick(meeting.venue)}</p>}
      <div className="mt-auto w-full pt-5"><Button look="light" className="w-full" to={`/meetings/${meeting._id}`}>{t('meeting.open')}</Button></div>
    </Card>
  );
}
