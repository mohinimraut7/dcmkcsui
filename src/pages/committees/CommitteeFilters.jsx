import FilterSelect from '../../components/ui/FilterSelect';
import SearchBox from '../../components/ui/SearchBox';
import { CATEGORIES } from '../../config/options';
import { useT } from '../../i18n/useT';

export default function CommitteeFilters({ filters, setFilter }) {
  const { t } = useT();
  return (
    <div className="mb-5 flex flex-wrap gap-3">
      <SearchBox value={filters.q} onChange={(v) => setFilter('q', v)} placeholder={t('committee.search')} />
      <FilterSelect label={t('committee.allCategories')} value={filters.category} onChange={(v) => setFilter('category', v)} options={CATEGORIES.map((c) => [c, t(`category.${c}`)])} />
    </div>
  );
}
