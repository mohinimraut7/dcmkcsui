import { Plus } from 'lucide-react';
import { useState } from 'react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import FileWithSummary from '../../components/viewer/FileWithSummary';
import { useT } from '../../i18n/useT';
import TaskForm from '../decisions/TaskForm';
import TaskTable from '../decisions/TaskTable';

export default function AgendaSection({ meeting, isCollector }) {
  const { t } = useT();
  const [adding, setAdding] = useState(false);
  const { tasks } = meeting;
  return (
    <div className="space-y-6">
      <Card className="p-5"><h2 className="mb-3 font-bold">{t(meeting.status === 'published' || meeting.status === 'completed' ? 'meeting.finalAgenda' : 'meeting.agendaPdf')}</h2><FileWithSummary file={meeting.agenda} /></Card>
      <section>
        <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-lg font-bold">{t('task.forMeeting')}</h2>{isCollector && <Button icon={Plus} onClick={() => setAdding(true)}>{t('task.add')}</Button>}</div>
        {tasks.length ? <TaskTable tasks={tasks} /> : <Card className="p-6 text-sm text-muted">{t(isCollector ? 'task.noneYet' : 'task.empty')}</Card>}
      </section>
      {adding && <TaskForm meeting={meeting} onClose={() => setAdding(false)} />}
    </div>
  );
}
