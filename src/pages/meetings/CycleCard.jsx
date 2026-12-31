import { CalendarClock, MapPin } from 'lucide-react';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import MeetingDate from '../../components/ui/MeetingDate';
import { useT } from '../../i18n/useT';
import { formatDate } from '../../lib/format';
import CycleAction from './CycleAction';

export default function CycleCard({ committee, onPlan }) {
  const { t, pick, lang } = useT();
  const { nextMeeting: next, lastMeeting: last } = committee;
  return (
    <Card as="article" className="flex flex-col p-5">
      <div><Badge tone="blue">{t(`cadence.${committee.cadence}`)}</Badge></div>
      <h2 className="mt-3 text-lg font-bold leading-snug">{pick(committee.name)}</h2>
      <dl className="mb-5 mt-4 space-y-2.5 text-sm">
        <div className="flex flex-wrap items-center gap-2"><dt>{t('meeting.next')}</dt><dd>{next ? <MeetingDate value={next.startsAt} /> : <span className="text-muted">{t('meeting.notFixed')}</span>}</dd></div>
        <div className="flex items-center gap-2 text-muted"><CalendarClock size={16} aria-hidden /><dt>{t('meeting.last')}</dt><dd className="font-medium text-ink">{last ? formatDate(last.startsAt, lang) : t('meeting.none')}</dd></div>
        {next?.venue && <div className="flex items-center gap-2 text-muted"><MapPin size={16} aria-hidden /><dt>{t('meeting.venue')}</dt><dd className="font-medium text-ink">{pick(next.venue)}</dd></div>}
      </dl>
      <CycleAction committee={committee} onPlan={onPlan} />
    </Card>
  );
}
