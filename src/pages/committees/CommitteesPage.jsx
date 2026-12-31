import { Plus } from 'lucide-react';
import { useState } from 'react';
import { api } from '../../app/api';
import Button from '../../components/ui/Button';
import PageHeader from '../../components/ui/PageHeader';
import Pager from '../../components/ui/Pager';
import Result from '../../components/ui/Result';
import { useAuth } from '../../context/AuthContext';
import { useFilters } from '../../hooks/useFilters';
import { useT } from '../../i18n/useT';
import CommitteeCard from './CommitteeCard';
import CommitteeFilters from './CommitteeFilters';
import CommitteeForm from './CommitteeForm';

export default function CommitteesPage() {
  const { t } = useT();
  const { isCollector } = useAuth();
  const [filters, setFilter] = useFilters();
  const [adding, setAdding] = useState(false);
  const query = api.useCommitteesQuery({ ...filters, limit: 12 });
  return (
    <>
      <PageHeader title={t('committee.title')} note={t('committee.note')}>{isCollector && <Button icon={Plus} onClick={() => setAdding(true)}>{t('committee.add')}</Button>}</PageHeader>
      <CommitteeFilters filters={filters} setFilter={setFilter} />
      <Result query={query} empty={t('committee.empty')}>
        {(data) => <><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{data.items.map((c) => <CommitteeCard key={c._id} committee={c} />)}</div><Pager data={data} onPage={(p) => setFilter('page', p)} /></>}
      </Result>
      {adding && <CommitteeForm onClose={() => setAdding(false)} />}
    </>
  );
}
