import { useParams } from 'react-router-dom';
import { api } from '../../app/api';
import Result from '../../components/ui/Result';
import { useAuth } from '../../context/AuthContext';
import ReviewPanel from './ReviewPanel';
import TaskDetails from './TaskDetails';
import UpdateForm from './UpdateForm';
import UpdateList from './UpdateList';

export default function DecisionPage() {
  const { id } = useParams();
  const { user, isCollector } = useAuth();
  const query = api.useTaskQuery(id);
  return (
    <Result query={query}>
      {(task) => {
        const canUpdate = task.assignee?._id === user._id && task.badge !== 'completed';
        return (
          <div className="grid items-start gap-6 xl:grid-cols-[1.2fr_1fr]">
            <div className="space-y-6"><TaskDetails task={task} />{isCollector && <ReviewPanel task={task} />}{canUpdate && <UpdateForm task={task} />}</div>
            <UpdateList updates={task.updates} />
          </div>
        );
      }}
    </Result>
  );
}
