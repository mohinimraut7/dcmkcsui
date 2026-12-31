import FilterSelect from '../../components/ui/FilterSelect';
import SearchBox from '../../components/ui/SearchBox';
import { DOC_TYPES } from '../../config/options';
import { useT } from '../../i18n/useT';
import CommitteeSelect from '../meetings/CommitteeSelect';

export default function DocumentFilters({ filters, setFilter }) {
  const { t } = useT();
  return (
    <div className="mb-5 flex flex-wrap gap-3">
      <SearchBox value={filters.q} onChange={(v) => setFilter('q', v)} placeholder={t('doc.search')} />
      <FilterSelect label={t('doc.allTypes')} value={filters.type} onChange={(v) => setFilter('type', v)} options={DOC_TYPES.map((d) => [d, t(`docType.${d}`)])} />
      <CommitteeSelect value={filters.committee} onChange={(v) => setFilter('committee', v)} />
    </div>
  );
}
