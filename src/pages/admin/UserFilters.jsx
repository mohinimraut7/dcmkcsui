import FilterSelect from '../../components/ui/FilterSelect';
import SearchBox from '../../components/ui/SearchBox';
import { ROLES } from '../../config/options';
import { useT } from '../../i18n/useT';

export default function UserFilters({ filters, setFilter }) {
  const { t } = useT();
  return (
    <div className="mb-5 flex flex-wrap gap-3">
      <SearchBox value={filters.q} onChange={(v) => setFilter('q', v)} placeholder={t('admin.search')} />
      <FilterSelect label={t('admin.allRoles')} value={filters.role} onChange={(v) => setFilter('role', v)} options={ROLES.map((r) => [r, t(`role.${r}`)])} />
    </div>
  );
}
