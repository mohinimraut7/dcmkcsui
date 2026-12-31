import { api } from '../../app/api';
import Pager from '../../components/ui/Pager';
import Result from '../../components/ui/Result';
import SearchBox from '../../components/ui/SearchBox';
import { useT } from '../../i18n/useT';
import CommitteeSelect from './CommitteeSelect';
import MeetingCard from './MeetingCard';

export default function MeetingGrid({ filters, setFilter }) {
  const { t } = useT();
  const query = api.useMeetingsQuery({ ...filters, limit: 12 });
  return (
    <>
      <div className="mb-5 flex flex-wrap gap-3">
        <SearchBox value={filters.q} onChange={(v) => setFilter('q', v)} placeholder={t('meeting.search')} />
        <CommitteeSelect value={filters.committee} onChange={(v) => setFilter('committee', v)} />
      </div>
      <Result query={query} empty={t('meeting.empty')}>
        {(data) => <><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{data.items.map((m) => <MeetingCard key={m._id} meeting={m} />)}</div><Pager data={data} onPage={(p) => setFilter('page', p)} /></>}
      </Result>
    </>
  );
}
