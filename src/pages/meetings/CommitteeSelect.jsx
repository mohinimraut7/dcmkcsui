import { api } from '../../app/api';
import FilterSelect from '../../components/ui/FilterSelect';
import { useT } from '../../i18n/useT';

export default function CommitteeSelect({ value, onChange }) {
  const { t, pick } = useT();
  const { data = [] } = api.useCommitteeOptionsQuery();
  return <div className="w-full sm:w-auto sm:max-w-72"><FilterSelect label={t('committee.all')} value={value} onChange={onChange} options={data.map((c) => [c._id, pick(c.name)])} /></div>;
}
