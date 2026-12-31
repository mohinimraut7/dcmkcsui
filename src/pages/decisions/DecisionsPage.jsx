import { api } from '../../app/api';
import PageHeader from '../../components/ui/PageHeader';
import Pager from '../../components/ui/Pager';
import Result from '../../components/ui/Result';
import { useFilters } from '../../hooks/useFilters';
import { useT } from '../../i18n/useT';
import TaskFilters from './TaskFilters';
import TaskTable from './TaskTable';

export default function DecisionsPage() {
  const { t } = useT();
  const [filters, setFilter] = useFilters();
  const query = api.useTasksQuery({ ...filters, limit: 15 });
  return (
    <>
      <PageHeader title={t('task.title')} note={t('task.note')} />
      <TaskFilters filters={filters} setFilter={setFilter} />
      <Result query={query} empty={t('task.empty')}>
        {(data) => <><TaskTable tasks={data.items} /><Pager data={data} onPage={(p) => setFilter('page', p)} /></>}
      </Result>
    </>
  );
}
