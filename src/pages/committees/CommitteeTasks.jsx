import { api } from '../../app/api';
import Result from '../../components/ui/Result';
import ViewAll from '../../components/ui/ViewAll';
import { useT } from '../../i18n/useT';
import TaskTable from '../decisions/TaskTable';

export default function CommitteeTasks({ committee }) {
  const { t } = useT();
  const query = api.useTasksQuery({ committee: committee._id, limit: 5 });
  return (
    <section>
      <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-bold">{t('nav.decisions')}</h2><ViewAll to={`/decisions?committee=${committee._id}`} /></div>
      <Result query={query} empty={t('task.empty')}>{(data) => <TaskTable tasks={data.items} />}</Result>
    </section>
  );
}
