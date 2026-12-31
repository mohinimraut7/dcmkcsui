import FilterSelect from '../../components/ui/FilterSelect';
import SearchBox from '../../components/ui/SearchBox';
import { DEPARTMENTS, TASK_BADGES } from '../../config/options';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../i18n/useT';
import CommitteeSelect from '../meetings/CommitteeSelect';

export default function TaskFilters({ filters, setFilter }) {
  const { t, dept } = useT();
  const { user } = useAuth();
  return (
    <div className="mb-5 flex flex-wrap gap-3">
      <SearchBox value={filters.q} onChange={(v) => setFilter('q', v)} placeholder={t('task.search')} />
      <FilterSelect label={t('task.allStatus')} value={filters.status} onChange={(v) => setFilter('status', v)} options={['open', ...TASK_BADGES].map((s) => [s, t(`taskStatus.${s}`)])} />
      <CommitteeSelect value={filters.committee} onChange={(v) => setFilter('committee', v)} />
      {user.role !== 'member' && <FilterSelect label={t('task.allDepartments')} value={filters.department} onChange={(v) => setFilter('department', v)} options={DEPARTMENTS.map((d) => [d, dept(d)])} />}
    </div>
  );
}
