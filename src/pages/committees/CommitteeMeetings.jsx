import { api } from '../../app/api';
import Result from '../../components/ui/Result';
import ViewAll from '../../components/ui/ViewAll';
import { useT } from '../../i18n/useT';
import MeetingCard from '../meetings/MeetingCard';

export default function CommitteeMeetings({ committee }) {
  const { t } = useT();
  const query = api.useMeetingsQuery({ committee: committee._id, limit: 3 });
  return (
    <section>
      <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-bold">{t('nav.meetings')}</h2><ViewAll to={`/meetings?view=all&committee=${committee._id}`} /></div>
      <Result query={query} empty={t('meeting.empty')}>
        {(data) => <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{data.items.map((m) => <MeetingCard key={m._id} meeting={m} />)}</div>}
      </Result>
    </section>
  );
}
