import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import MeetingDate from '../../components/ui/MeetingDate';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import MeetingActions from './MeetingActions';
import MeetingSteps from './MeetingSteps';

export default function MeetingHeader({ meeting }) {
  const { t, pick } = useT();
  const { isCollector } = useAuth();
  return (
    <Card className="mb-6 p-6">
      <Link to={`/committees/${meeting.committee._id}`} className="text-sm font-semibold text-muted hover:underline">{pick(meeting.committee.name)}</Link>
      <h1 className="text-2xl font-bold leading-snug">{pick(meeting.title)}</h1>
      <p className="mb-4 text-sm text-muted">{t('meeting.number')}: <strong className="text-ink">{meeting.number}</strong></p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <MeetingDate value={meeting.startsAt} large />
        {meeting.venue && <p className="flex items-center gap-2"><MapPin size={18} className="text-gold" aria-hidden />{pick(meeting.venue)}</p>}
      </div>
      <MeetingSteps status={meeting.status} />
      {isCollector && <MeetingActions meeting={meeting} />}
    </Card>
  );
}
