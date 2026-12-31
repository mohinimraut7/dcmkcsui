import { MapPin } from 'lucide-react';
import { useT } from '../../i18n/useT';
import Button from '../ui/Button';
import MeetingDate from '../ui/MeetingDate';
import FileWithSummary from '../viewer/FileWithSummary';

export default function TodayMeeting({ meeting, onOpen }) {
  const { t, pick } = useT();
  return (
    <article className="rounded-xl border border-gold/60 bg-cream p-4">
      <p className="text-sm text-muted">{pick(meeting.committee.name)}</p>
      <h3 className="mb-3 text-lg font-bold">{pick(meeting.title)}</h3>
      <MeetingDate value={meeting.startsAt} large />
      {meeting.venue && <p className="mt-3 flex items-center gap-2 text-sm"><MapPin size={16} aria-hidden />{pick(meeting.venue)}</p>}
      <div className="mt-3"><FileWithSummary file={meeting.agenda} /></div>
      <Button to={`/meetings/${meeting._id}`} onClick={onOpen} className="mt-4">{t('popup.open')}</Button>
    </article>
  );
}
