import { api } from '../../app/api';
import Pager from '../../components/ui/Pager';
import Result from '../../components/ui/Result';
import SearchBox from '../../components/ui/SearchBox';
import { useT } from '../../i18n/useT';
import CycleCard from './CycleCard';

// One card for each committee: its next meeting and its last one.
export default function CycleGrid({ filters, setFilter, onPlan }) {
  const { t } = useT();
  const query = api.useCommitteesQuery({ q: filters.q, page: filters.page, limit: 12 });
  return (
    <>
      <div className="mb-5 flex"><SearchBox value={filters.q} onChange={(v) => setFilter('q', v)} placeholder={t('committee.search')} /></div>
      <Result query={query} empty={t('committee.empty')}>
        {(data) => <><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{data.items.map((c) => <CycleCard key={c._id} committee={c} onPlan={onPlan} />)}</div><Pager data={data} onPage={(p) => setFilter('page', p)} /></>}
      </Result>
    </>
  );
}
