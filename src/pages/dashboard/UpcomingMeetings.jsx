import { CalendarDays, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import CardTitle from '../../components/ui/CardTitle';
import ViewAll from '../../components/ui/ViewAll';
import { useT } from '../../i18n/useT';
import { formatDay, formatMonth, formatTime } from '../../lib/format';

const Row = ({ meeting }) => {
  const { pick, lang } = useT();
  return (
    <Link to={`/meetings/${meeting._id}`} className="group flex items-center gap-4 py-3">
      <time dateTime={meeting.startsAt} className="grid w-14 shrink-0 place-items-center rounded-lg bg-gold-soft py-1.5 text-navy">
        <span className="text-xl font-extrabold leading-tight">{formatDay(meeting.startsAt, lang)}</span><span className="text-xs font-bold">{formatMonth(meeting.startsAt, lang)}</span>
      </time>
      <span className="min-w-0 flex-1"><span className="block text-sm font-bold leading-snug group-hover:underline">{pick(meeting.committee.name)}</span><span className="text-[13px] text-muted">{formatTime(meeting.startsAt, lang)}, {pick(meeting.venue)}</span></span>
      <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden />
    </Link>
  );
};

export default function UpcomingMeetings({ meetings }) {
  const { t } = useT();
  return (
    <Card className="p-5">
      <CardTitle icon={CalendarDays} title={t('dash.upcoming')}><ViewAll to="/meetings?view=upcoming" /></CardTitle>
      {!meetings.length && <p className="mt-4 text-sm text-muted">{t('dash.noMeetings')}</p>}
      <div className="mt-2 divide-y divide-line">{meetings.map((m) => <Row key={m._id} meeting={m} />)}</div>
    </Card>
  );
}
